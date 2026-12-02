import type { Attempt, CourseRegistration, Exam, JsonValue } from '../../domain/types';
import { gradeExam } from '../grading/grader';
import { resolveExamQuestions } from '../exams/exam-selection';
import { nextTopicPractice } from '../exams/topic-practice';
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
 * empty answers, no flags, and zero elapsed time. Topic drills with variants
 * switch sets; other retries retain the original snapshot. Old
 * submissions are always retained. All storage is per-course and versioned;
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
  /** Starts a clean attempt, rotating the question set when the practice source offers variants. */
  retryAttempt(attempt: Attempt): Attempt;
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
}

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

  const requireRegistration = (courseId: string, operation: string): CourseRegistration => {
    const registration = getRegistration(courseId);
    if (!registration) {
      throw new Error(`Cannot ${operation}: unknown course ${courseId}.`);
    }
    return registration;
  };

  const loadState = (courseId: string): LoadedCourseAttempts => repository.load(courseId);

  return {
    createAttempt(exam: Exam): Attempt {
      requireRegistration(exam.courseId, 'create an attempt');
      return {
        id: newAttemptId(),
        courseId: exam.courseId,
        examId: exam.id,
        examVersion: exam.version,
        examSnapshot: createExamSnapshot(exam),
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
      const result = gradeExam(snapshot, attempt.answers, questions);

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

    retryAttempt(attempt: Attempt): Attempt {
      const snapshot = snapshotOf(attempt, 'retry');
      const course = getRegistration(attempt.courseId);
      const next = course && nextTopicPractice(
        snapshot, course.exams, course.topics.map(({ id }) => id), course.questionBanks,
      );
      return {
        id: newAttemptId(),
        courseId: attempt.courseId,
        examId: attempt.examId,
        examVersion: next?.version ?? attempt.examVersion ?? snapshot.version,
        examSnapshot: next ? createExamSnapshot(next) : snapshot,
        answers: {},
        flaggedQuestionIds: [],
        elapsedSeconds: 0,
        status: 'in-progress',
      };
    },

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
