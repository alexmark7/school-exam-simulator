import type { Attempt, CourseRegistration, Exam, JsonValue } from '../../domain/types';
import { compactExamResult, gradeExam } from '../grading/grader';
import { resolveExamQuestions } from '../exams/exam-selection';
import { createDrill, drawExam, drawPagesFor } from '../exams/draw';
import { parseLegacyPracticeTopics } from '../exams/topic-practice';
import { newSeed as defaultNewSeed } from '../random';
import { createExamSnapshot, deepFreeze } from './attempt-snapshot';
import {
  createAttemptRepository,
  type AttemptRepository,
  type LoadedCourseAttempts,
} from './attempt-repository';
import { createBrowserAttemptStore, type AttemptStore } from './storage';

/**
 * The attempt lifecycle service.
 *
 * An attempt always carries an immutable exam snapshot (`createExamSnapshot`)
 * and the exam's version, so it grades against exactly the exam the learner
 * saw. `saveAttempt` persists the single in-progress attempt per course;
 * `submitAttempt` grades once against the snapshot, stores the result on the
 * attempt, moves it to the submitted history, and throws on any second
 * submission of the same attempt ID; `retryAttempt` starts a clean retry with
 * empty answers, no flags, and zero elapsed time: by default over the same
 * snapshot, or with `fresh` over a newly drawn one. Drawn definitions
 * (`exam.draw` without a seed) are drawn when an attempt starts, avoiding the
 * questions of the course's two newest submissions. Old submissions are
 * always retained. All storage is per-course and versioned;
 * malformed stored state is discarded with a recoverable warning surfaced
 * through `restoreAttempt`; callers should restore before listing history.
 *
 * The service never imports React and never branches on a specific course ID;
 * it resolves questions through the course registration the caller provides.
 */

/** A submitted attempt, plus the wall-clock time it was submitted at (schema-passthrough field). */
export interface SubmittedAttempt extends Attempt {
  submittedAt: number;
}

/**
 * A submitted attempt as persisted history can honestly describe it. The
 * repository guarantees stored history records are submitted, but
 * `submittedAt` is a schema-passthrough field, so restored or imported
 * records may not carry it. `submitAttempt` still returns the stricter
 * `SubmittedAttempt`, whose timestamp is always concrete.
 */
export interface StoredSubmittedAttempt extends Attempt {
  status: 'submitted';
  submittedAt?: number;
}

export interface RestoredAttempt {
  /** The course's single in-progress attempt, when one was saved. */
  attempt?: Attempt;
  /** Set when malformed stored state had to be discarded; the state is empty but usable. */
  warning?: string;
}

export interface AttemptSummary {
  attemptId: string;
  examId: string;
  examTitle: string;
  examVersion?: number;
  points: number;
  maxPoints: number;
  submittedAt?: number;
  elapsedSeconds?: number;
}

export interface AttemptService {
  pendingSave?: AttemptRepository['pendingSave'];
  /** Creates a fresh in-progress attempt with an immutable snapshot of `exam`. Not persisted until saved. */
  createAttempt(exam: Exam): Attempt;
  /** Persists `attempt` as the course's current in-progress attempt, preserving the submitted history. */
  saveAttempt(attempt: Attempt): Attempt;
  /** Removes only the current in-progress attempt, preserving submitted history. */
  clearCurrentAttempt(courseId: string): boolean;
  /** Reads the course's current in-progress attempt, reporting any storage-recovery warning. */
  restoreAttempt(courseId: string): RestoredAttempt;
  /** Grades the attempt against its snapshot, stores the result, and moves it to the submitted history. */
  submitAttempt(attempt: Attempt): SubmittedAttempt;
  /**
   * Starts a clean attempt over the same snapshot, or with `fresh` over newly
   * drawn questions when the snapshot is drawn or an old topic practice.
   */
  retryAttempt(attempt: Attempt, options?: { fresh?: boolean }): Attempt;
  /** Question and generator IDs from the course's two newest submitted attempts. */
  recentQuestionIds(courseId: string): Set<string>;
  /** Lists the course's submitted attempts, newest first. */
  listAttemptSummaries(courseId: string): AttemptSummary[];
  /** Reads one submitted attempt for a course, preserving its stored result. */
  getSubmittedAttempt(courseId: string, attemptId: string): StoredSubmittedAttempt | undefined;
}

export interface AttemptServiceOptions {
  /** Resolves the course registration that owns an exam's question banks. */
  getRegistration: (courseId: string) => CourseRegistration | undefined;
  /** Persistence; `store` is used when no repository is given. */
  repository?: AttemptRepository;
  store?: AttemptStore;
  now?: () => number;
  newAttemptId?: () => string;
  /** Seeds for drawing exams. */
  newSeed?: () => string;
}

const RECENT_ATTEMPTS = 2;

const defaultNow = (): number => Date.now();
const defaultNewAttemptId = (): string =>
  `attempt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

function examQuestionIds(snapshot: Exam): Set<string> {
  const ids = new Set<string>();
  snapshot.pages.forEach((page) => page.questionIds.forEach((id) => ids.add(id)));
  return ids;
}

function snapshotOf(attempt: Attempt, operation: string): Exam {
  if (!attempt.examSnapshot) {
    throw new Error(`Cannot ${operation} attempt ${attempt.id}: it has no exam snapshot.`);
  }
  return attempt.examSnapshot;
}

/** Reads the schema-passthrough `submittedAt` field defensively. */
function readSubmittedAt(attempt: Attempt): number | undefined {
  const value = (attempt as Attempt & { submittedAt?: unknown }).submittedAt;
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

/** Reads `points`/`maxPoints` from a stored result the repository has already shape-checked. */
function resultPoints(attempt: Attempt): { points: number; maxPoints: number } {
  const result = attempt.result;
  if (result === null || typeof result !== 'object' || Array.isArray(result)) {
    return { points: 0, maxPoints: 0 };
  }
  const record = result as Record<string, unknown>;
  const points =
    typeof record.points === 'number' && Number.isFinite(record.points) ? record.points : 0;
  const maxPoints =
    typeof record.maxPoints === 'number' && Number.isFinite(record.maxPoints)
      ? record.maxPoints
      : 0;
  return { points, maxPoints };
}

/** Creates an attempt service. */
export function createAttemptService(options: AttemptServiceOptions): AttemptService {
  const getRegistration = options.getRegistration;
  const repository: AttemptRepository =
    options.repository ?? createAttemptRepository(options.store ?? createBrowserAttemptStore());
  const now = options.now ?? defaultNow;
  const newAttemptId = options.newAttemptId ?? defaultNewAttemptId;
  const newSeed = options.newSeed ?? defaultNewSeed;

  const requireRegistration = (courseId: string, operation: string): CourseRegistration => {
    const registration = getRegistration(courseId);
    if (!registration) {
      throw new Error(`Cannot ${operation}: unknown course ${courseId}.`);
    }
    return registration;
  };

  const loadState = (courseId: string): LoadedCourseAttempts => repository.load(courseId);

  const recentQuestionIds = (courseId: string): Set<string> => {
    const submitted = loadState(courseId).submitted
      .map((attempt, index) => ({ attempt, index, at: readSubmittedAt(attempt) ?? -Infinity }))
      .sort((a, b) => b.at - a.at || b.index - a.index)
      .slice(0, RECENT_ATTEMPTS);
    const ids = new Set<string>();
    submitted.forEach(({ attempt }) => {
      const snapshot = attempt.examSnapshot;
      if (!snapshot) return;
      examQuestionIds(snapshot).forEach((id) => ids.add(id));
      snapshot.generated?.forEach((ref) => ids.add(ref.generatorId));
    });
    return ids;
  };

  /** Draws `exam` when it is a drawn definition without a seed; otherwise returns it unchanged. */
  const materialise = (course: CourseRegistration, exam: Exam): Exam => {
    if (!exam.draw || exam.seed !== undefined) return exam;
    return drawExam({
      exam,
      pages: drawPagesFor(course, exam),
      questions: course.questionBanks.flatMap((bank) => bank.questions),
      generators: course.generators ?? new Map(),
      seed: newSeed(),
      recentIds: recentQuestionIds(course.id),
    });
  };

  /** The definition a fresh retry draws from, or undefined when the snapshot cannot be redrawn. */
  const freshDefinition = (course: CourseRegistration, snapshot: Exam): Exam | undefined => {
    if (snapshot.draw) {
      const registered = course.exams.find((exam) => exam.id === snapshot.id && exam.draw);
      if (registered) return registered;
      const definition: Exam = { ...snapshot };
      delete definition.seed;
      return definition;
    }
    const topics = parseLegacyPracticeTopics(snapshot.id);
    const known = topics?.filter((id) => course.topics.some((topic) => topic.id === id));
    return known?.length ? createDrill(course, known, undefined, 10) : undefined;
  };

  return {
    pendingSave: (courseId) => repository.pendingSave?.(courseId),
    createAttempt(exam: Exam): Attempt {
      const course = requireRegistration(exam.courseId, 'create an attempt');
      const drawn = materialise(course, exam);
      return {
        id: newAttemptId(),
        courseId: drawn.courseId,
        examId: drawn.id,
        examVersion: drawn.version,
        examSnapshot: createExamSnapshot(drawn),
        answers: {},
        flaggedQuestionIds: [],
        elapsedSeconds: 0,
        status: 'in-progress',
      };
    },

    saveAttempt(attempt: Attempt): Attempt {
      requireRegistration(attempt.courseId, 'save an attempt');
      if (attempt.status !== 'in-progress') {
        throw new Error(
          `Cannot save attempt ${attempt.id}: it is already submitted. Use retryAttempt to start a clean retry.`,
        );
      }
      const snapshot = snapshotOf(attempt, 'save');
      if (snapshot.id !== attempt.examId || snapshot.courseId !== attempt.courseId) {
        throw new Error(
          `Cannot save attempt ${attempt.id}: the snapshot must match its exam ${attempt.examId} and course ${attempt.courseId}.`,
        );
      }
      const questionIds = examQuestionIds(snapshot);
      const strayAnswers = Object.keys(attempt.answers).filter((id) => !questionIds.has(id));
      if (strayAnswers.length > 0) {
        throw new Error(
          `Cannot save attempt ${attempt.id}: answers reference questions outside the exam snapshot (${strayAnswers.join(', ')}).`,
        );
      }
      const strayFlags = (attempt.flaggedQuestionIds ?? []).filter((id) => !questionIds.has(id));
      if (strayFlags.length > 0) {
        throw new Error(
          `Cannot save attempt ${attempt.id}: flags reference questions outside the exam snapshot (${strayFlags.join(', ')}).`,
        );
      }
      const saved: Attempt = {
        ...attempt,
        examSnapshot: deepFreeze(snapshot),
      };
      if (saved.examVersion === undefined) {
        saved.examVersion = snapshot.version;
      }
      const state = loadState(attempt.courseId);
      repository.save(attempt.courseId, { current: saved, submitted: state.submitted });
      return saved;
    },

    clearCurrentAttempt(courseId: string): boolean {
      const state = loadState(courseId);
      if (state.current === null) return false;
      repository.save(courseId, { current: null, submitted: state.submitted });
      return true;
    },

    restoreAttempt(courseId: string): RestoredAttempt {
      const state = loadState(courseId);
      if (state.current === null) {
        return state.warning === undefined ? {} : { warning: state.warning };
      }
      const attempt: Attempt = {
        ...state.current,
        ...(state.current.examSnapshot === undefined
          ? {}
          : { examSnapshot: deepFreeze(state.current.examSnapshot) }),
      };
      return state.warning === undefined ? { attempt } : { attempt, warning: state.warning };
    },

    submitAttempt(attempt: Attempt): SubmittedAttempt {
      if (attempt.status === 'submitted') {
        throw new Error(`Attempt ${attempt.id} was already submitted.`);
      }
      const registration = requireRegistration(attempt.courseId, 'submit an attempt');
      const snapshot = snapshotOf(attempt, 'submit');
      const questions = resolveExamQuestions(snapshot, registration.questionBanks, registration.generators);
      const result = compactExamResult(gradeExam(snapshot, attempt.answers, questions));

      const state = loadState(attempt.courseId);
      if (state.submitted.some((submitted) => submitted.id === attempt.id)) {
        throw new Error(`Attempt ${attempt.id} was already submitted.`);
      }
      const submittedAttempt: SubmittedAttempt = {
        ...attempt,
        examSnapshot: deepFreeze(snapshot),
        status: 'submitted',
        // The grade result is JSON-shaped by contract; the cast bridges the
        // domain's interface-typed provenance to the JsonValue field.
        result: result as unknown as JsonValue,
        submittedAt: now(),
      };
      if (submittedAttempt.examVersion === undefined) {
        submittedAttempt.examVersion = snapshot.version;
      }
      repository.save(attempt.courseId, {
        current: state.current !== null && state.current.id === attempt.id ? null : state.current,
        submitted: [...state.submitted, submittedAttempt],
      });
      return submittedAttempt;
    },

    retryAttempt(attempt: Attempt, retryOptions: { fresh?: boolean } = {}): Attempt {
      const snapshot = snapshotOf(attempt, 'retry');
      const course = retryOptions.fresh ? getRegistration(attempt.courseId) : undefined;
      const definition = course && freshDefinition(course, snapshot);
      const next = course && definition ? materialise(course, definition) : undefined;
      return {
        id: newAttemptId(),
        courseId: attempt.courseId,
        examId: next?.id ?? attempt.examId,
        examVersion: next?.version ?? attempt.examVersion ?? snapshot.version,
        examSnapshot: next ? createExamSnapshot(next) : snapshot,
        answers: {},
        flaggedQuestionIds: [],
        elapsedSeconds: 0,
        status: 'in-progress',
      };
    },

    recentQuestionIds,

    listAttemptSummaries(courseId: string): AttemptSummary[] {
      const state = loadState(courseId);
      const summaries: AttemptSummary[] = state.submitted.map((attempt) => {
        const { points, maxPoints } = resultPoints(attempt);
        const submittedAt = readSubmittedAt(attempt);
        const examVersion = attempt.examVersion ?? attempt.examSnapshot?.version;
        return {
          attemptId: attempt.id,
          examId: attempt.examId,
          examTitle: attempt.examSnapshot?.title ?? '',
          ...(examVersion === undefined ? {} : { examVersion }),
          points,
          maxPoints,
          ...(submittedAt === undefined ? {} : { submittedAt }),
          ...(attempt.elapsedSeconds === undefined
            ? {}
            : { elapsedSeconds: attempt.elapsedSeconds }),
        };
      });
      return summaries.sort((a, b) => (b.submittedAt ?? -Infinity) - (a.submittedAt ?? -Infinity));
    },

    getSubmittedAttempt(courseId: string, attemptId: string): StoredSubmittedAttempt | undefined {
      const submitted = loadState(courseId).submitted.find((candidate) => candidate.id === attemptId);
      if (!submitted || submitted.status !== 'submitted') return undefined;
      const submittedAt = readSubmittedAt(submitted);
      return {
        ...submitted,
        // The guard above proved the record is submitted; restating it keeps
        // the honest narrowed type without a cast.
        status: 'submitted' as const,
        ...(submittedAt === undefined ? {} : { submittedAt }),
      };
    },
  };
}
