import { describe, expect, it } from 'vitest';
import type {
  Attempt,
  AnswerValue,
  CourseRegistration,
  ImportBundle,
  Question,
} from '../../src/domain/types';
import { validateImport } from '../../src/domain/validate-import';
import { getCourse } from '../../src/domain/course-registry';
import { createAttemptService, type AttemptService } from '../../src/core/attempts/attempt-service';
import { attemptStorageKey, type AttemptStore } from '../../src/core/attempts/storage';
import { resolveExamQuestions } from '../../src/core/exams/exam-selection';
import { selectTopicPractice } from '../../src/core/exams/topic-practice';
import { web1CourseBundle } from '../../src/data/web1/course';
import { web1ReconstructedBank } from '../../src/data/web1/reconstructed-exam';
import { generateWeb1Mock } from '../../src/data/generate-web1-mock';
import { WEB1_GENERATED_MOCK_SEED } from '../../src/data/web1/generated-mock-exam';
import originalWeb1 from '../data/fixtures/web1-reconstructed-exam.json';
import { buildCorrectAnswer } from '../data/helpers/reference-grader';
import { registerDemoCourses } from '../helpers/demo-courses';

registerDemoCourses();

/* ------------------------------------------------------------------ *
 * Service fixtures: the registered demo and WEB1 courses, an injectable
 * clock and ID generator, and a shared in-memory store per test.
 * ------------------------------------------------------------------ */

const JAVA_COURSE = 'synthetic-java';
const TEXT_COURSE = 'synthetic-text';
const WEB1_COURSE = 'web1';

/** An in-memory store whose raw keys are visible to the tests. */
type KeyedAttemptStore = AttemptStore & {
  keys(): string[];
  rawWrite(courseId: string, value: string): void;
};

function keyedStore(): KeyedAttemptStore {
  const records = new Map<string, string>();
  return {
    read: (courseId) => records.get(attemptStorageKey(courseId)) ?? null,
    write: (courseId, value) => {
      records.set(attemptStorageKey(courseId), value);
    },
    keys: () => [...records.keys()],
    rawWrite: (courseId, value) => {
      records.set(attemptStorageKey(courseId), value);
    },
  };
}

interface ServiceHarness {
  service: AttemptService;
  store: KeyedAttemptStore;
}

let idCounter = 0;
let clock = 0;

function createHarness(): ServiceHarness {
  const store = keyedStore();
  const service = createAttemptService({
    getRegistration: (courseId) => getCourse(courseId),
    store,
    now: () => {
      clock += 1000;
      return clock;
    },
    newAttemptId: () => {
      idCounter += 1;
      return `attempt-${idCounter}`;
    },
  });
  return { service, store };
}

const javaExam = (): NonNullable<ReturnType<typeof getCourse>>['exams'][number] => {
  const exam = getCourse(JAVA_COURSE)?.exams[0];
  if (!exam) throw new Error('synthetic-java exam missing');
  return exam;
};

const textExam = () => {
  const exam = getCourse(TEXT_COURSE)?.exams[0];
  if (!exam) throw new Error('synthetic-text exam missing');
  return exam;
};

const web1ReconstructedExam = () => {
  const exam = web1CourseBundle.exams.find((entry) => entry.id === 'web1.reconstructed.exam');
  if (!exam) throw new Error('web1 reconstructed exam missing');
  return exam;
};

/** Full-credit answers for the synthetic-java quick check (stable question IDs). */
const javaAnswers = (): Record<string, AnswerValue> => ({
  'synthetic-java.q1': 'integer',
  'synthetic-java.q2': { 'prints-two-values': 'true', 'starts-at-one': 'false' },
});

it('resumes and grades the saved WEB1 matching question using its original snapshot', () => {
  const { service, store } = createHarness();
  const attempt = service.createAttempt(web1ReconstructedExam());
  store.rawWrite(WEB1_COURSE, JSON.stringify({
    version: 1,
    courseId: WEB1_COURSE,
    current: {
      ...attempt,
      examVersion: originalWeb1.exam.version,
      examSnapshot: originalWeb1.exam,
      answers: {
        'web1.p09.q03': {
          'frag-calculate-name': 'target-function-name',
          'frag-return-x': 'target-return-statement',
          'frag-parameter-value': 'target-parameter',
          'frag-function-call': 'target-function-call',
          'frag-argument-5': 'target-argument',
        },
      },
    },
    submitted: [],
  }));
  const restored = service.restoreAttempt(WEB1_COURSE).attempt;
  expect(restored?.examSnapshot?.pages[8].questionIds[2]).toBe('web1.p09.q03');
  if (!restored) throw new Error('Saved WEB1 draft did not reopen');
  const submitted = service.submitAttempt(restored, true);
  expect(submitted.result).toMatchObject({ points: 1, maxPoints: 60 });
  expect(service.getSubmittedAttempt(WEB1_COURSE, submitted.id)?.result).toEqual(submitted.result);
  expect(service.retryAttempt(submitted).examSnapshot?.pages[8].questionIds[2]).toBe('web1.p09.q03');
});

describe('attempt service: createAttempt', () => {
  it('creates an in-progress attempt with an immutable exam snapshot and version', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    expect(attempt).toMatchObject({
      courseId: JAVA_COURSE,
      examId: 'synthetic-java.quick-check.exam',
      examVersion: 1,
      status: 'in-progress',
      elapsedSeconds: 0,
    });
    expect(attempt.answers).toEqual({});
    expect(attempt.flaggedQuestionIds).toEqual([]);
    expect(attempt.examSnapshot).toEqual(javaExam());
    expect(attempt.examVersion).toBe(javaExam().version);
  });

  it('freezes the snapshot deeply', () => {
    const { service } = createHarness();
    const snapshot = service.createAttempt(javaExam()).examSnapshot;
    expect(Object.isFrozen(snapshot)).toBe(true);
    expect(Object.isFrozen(snapshot?.pages[0])).toBe(true);
    expect(() => {
      (snapshot as unknown as { title: string }).title = 'tampered';
    }).toThrow();
  });

  it('snapshots a clone: later edits to the source exam never reach the attempt', () => {
    const { service } = createHarness();
    const source = structuredClone(javaExam());
    const attempt = service.createAttempt(source);
    source.title = 'changed after the fact';
    source.pages[0].questionIds.push('bogus');
    expect(attempt.examSnapshot?.title).toBe(javaExam().title);
    expect(attempt.examSnapshot?.pages[0].questionIds).toEqual(javaExam().pages[0].questionIds);
  });

  it('refuses exams from unknown courses', () => {
    const { service } = createHarness();
    const stray = { ...javaExam(), courseId: 'no-such-course' };
    expect(() => service.createAttempt(stray)).toThrow('unknown course');
  });
});

describe('attempt service: save and restore', () => {
  it('preserves stable answers, flags, and elapsed time across a round trip', () => {
    const { service, store } = createHarness();
    const attempt = service.createAttempt(javaExam());
    const filled: Attempt = {
      ...attempt,
      answers: javaAnswers(),
      flaggedQuestionIds: ['synthetic-java.q2'],
      elapsedSeconds: 317,
    };
    service.saveAttempt(filled);

    const restored = createAttemptService({
      getRegistration: (courseId) => getCourse(courseId),
      store,
    }).restoreAttempt(JAVA_COURSE);
    expect(restored.warning).toBeUndefined();
    expect(restored.attempt).toBeDefined();
    expect(restored.attempt?.answers).toEqual(javaAnswers());
    expect(restored.attempt?.flaggedQuestionIds).toEqual(['synthetic-java.q2']);
    expect(restored.attempt?.elapsedSeconds).toBe(317);
    expect(restored.attempt?.examVersion).toBe(1);
    expect(restored.attempt?.examSnapshot).toEqual(attempt.examSnapshot);
    expect(Object.isFrozen(restored.attempt?.examSnapshot)).toBe(true);
    expect(restored.attempt?.status).toBe('in-progress');
  });

  it('returns undefined when no attempt was saved', () => {
    const { service } = createHarness();
    expect(service.restoreAttempt(JAVA_COURSE)).toEqual({});
  });

  it('rejects invalid saves', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());

    const strayAnswer = { ...attempt, answers: { 'not-a-question': 'integer' } };
    expect(() => service.saveAttempt(strayAnswer)).toThrow('outside the exam snapshot');

    const strayFlag = { ...attempt, flaggedQuestionIds: ['not-a-question'] };
    expect(() => service.saveAttempt(strayFlag)).toThrow('outside the exam snapshot');

    const noSnapshot: Attempt = { ...attempt, examSnapshot: undefined };
    expect(() => service.saveAttempt(noSnapshot)).toThrow('no exam snapshot');

    const mismatched = {
      ...attempt,
      examSnapshot: {
        ...(attempt.examSnapshot as NonNullable<Attempt['examSnapshot']>),
        id: 'other.exam',
      },
    };
    expect(() => service.saveAttempt(mismatched)).toThrow('snapshot must match');

    expect(() => service.saveAttempt({ ...attempt, courseId: 'no-such-course' })).toThrow(
      'unknown course',
    );
  });

  it('rejects saving a submitted attempt', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    const submitted = service.submitAttempt({ ...attempt, answers: javaAnswers() });
    expect(() => service.saveAttempt(submitted)).toThrow('already submitted');
  });
});

describe('attempt service: submitAttempt', () => {
  it('grades against the snapshot, stores the result, and never mutates the input', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    const input = { ...attempt, answers: javaAnswers(), elapsedSeconds: 120 };
    const submitted = service.submitAttempt(input);

    expect(input.status).toBe('in-progress');
    expect(input.result).toBeUndefined();
    expect(submitted.status).toBe('submitted');
    expect(submitted.submittedAt).toBeTypeOf('number');
    expect(submitted.answers).toEqual(javaAnswers());
    expect(submitted.elapsedSeconds).toBe(120);
    const result = submitted.result as Record<string, unknown>;
    expect(result.points).toBe(3);
    expect(result.maxPoints).toBe(3);
    expect(result.correctCount).toBe(2);
    expect(result.unansweredCount).toBe(0);
    expect(Object.keys(result)).not.toContain('courseId');
  });

  it('stores only per-question scores; review detail is rebuilt by regrading', () => {
    const { service } = createHarness();
    const submitted = service.submitAttempt({ ...service.createAttempt(javaExam()), answers: javaAnswers() });
    const result = submitted.result as { questionResults: Array<Record<string, unknown>> };
    expect(result.questionResults).toEqual([
      { questionId: 'synthetic-java.q1', answered: true, correct: true, points: 1, maxPoints: 1 },
      { questionId: 'synthetic-java.q2', answered: true, correct: true, points: 2, maxPoints: 2 },
    ]);
  });

  it('stores a result that survives a JSON round trip unchanged', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    const submitted = service.submitAttempt({ ...attempt, answers: javaAnswers() });
    expect(JSON.parse(JSON.stringify(submitted.result))).toEqual(submitted.result);
  });

  it('clears the current slot and keeps the attempt in the submitted history', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    service.saveAttempt({ ...attempt, answers: javaAnswers() });
    service.submitAttempt({ ...attempt, answers: javaAnswers() });

    expect(service.restoreAttempt(JAVA_COURSE).attempt).toBeUndefined();
    const summaries = service.listAttemptSummaries(JAVA_COURSE);
    expect(summaries).toHaveLength(1);
    expect(summaries[0]).toMatchObject({
      attemptId: attempt.id,
      examId: 'synthetic-java.quick-check.exam',
      examTitle: 'Java quick check',
      examVersion: 1,
      points: 3,
      maxPoints: 3,
      elapsedSeconds: 0,
    });
    expect(summaries[0].submittedAt).toBeTypeOf('number');
  });

  it('opens a submitted attempt by course and attempt ID after a restart', () => {
    const { service, store } = createHarness();
    const submitted = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: javaAnswers(),
    });
    const restarted = createAttemptService({
      getRegistration: (courseId) => getCourse(courseId),
      store,
    });

    expect(restarted.getSubmittedAttempt(JAVA_COURSE, submitted.id)).toEqual(submitted);
    expect(restarted.getSubmittedAttempt(JAVA_COURSE, 'missing-attempt')).toBeUndefined();
    expect(restarted.getSubmittedAttempt(TEXT_COURSE, submitted.id)).toBeUndefined();
  });

  it('resolves submitted history records even when the passthrough timestamp is absent', () => {
    const { service, store } = createHarness();
    const submitted = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: javaAnswers(),
    });

    // Simulate a legacy or imported record that predates the timestamp field.
    const raw = JSON.parse(store.read(JAVA_COURSE) ?? '{}') as {
      submitted?: Array<Record<string, unknown>>;
    };
    delete raw.submitted?.[0]?.submittedAt;
    store.rawWrite(JAVA_COURSE, JSON.stringify(raw));

    const restarted = createAttemptService({
      getRegistration: (courseId) => getCourse(courseId),
      store,
    });
    const restored = restarted.getSubmittedAttempt(JAVA_COURSE, submitted.id);

    expect(restored).toBeDefined();
    expect(restored?.id).toBe(submitted.id);
    expect(restored?.status).toBe('submitted');
    expect(restored?.result).toEqual(submitted.result);
    expect(restored?.submittedAt).toBeUndefined();
    expect(restarted.listAttemptSummaries(JAVA_COURSE)[0].submittedAt).toBeUndefined();
  });

  it('submits exactly once', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    const submitted = service.submitAttempt({ ...attempt, answers: javaAnswers() });

    expect(() => service.submitAttempt(submitted)).toThrow('already submitted');
    // Even a hand-reset copy cannot resubmit an attempt already in history.
    const reset: Attempt = { ...submitted, status: 'in-progress' };
    expect(() => service.submitAttempt(reset)).toThrow('already submitted');
    expect(service.listAttemptSummaries(JAVA_COURSE)).toHaveLength(1);
  });

  it('counts unanswered questions without penalising the maximum', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    const submitted = service.submitAttempt({
      ...attempt,
      answers: { 'synthetic-java.q1': 'integer' },
    });
    const result = submitted.result as Record<string, unknown>;
    expect(result.points).toBe(1);
    expect(result.maxPoints).toBe(3);
    expect(result.unansweredCount).toBe(1);
  });

  it('retains old submitted attempts as newer ones arrive', () => {
    const { service } = createHarness();
    const first = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: javaAnswers(),
    });
    const second = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: { 'synthetic-java.q1': 'text' },
    });

    const summaries = service.listAttemptSummaries(JAVA_COURSE);
    expect(summaries.map((summary) => summary.attemptId)).toEqual([second.id, first.id]);
    expect(summaries[1].points).toBe(3);
    expect(summaries[0].points).toBe(0);
    expect(summaries[0].maxPoints).toBe(3);
    expect((summaries[0].submittedAt ?? 0) > (summaries[1].submittedAt ?? 0)).toBe(true);
  });

  it('retains the submitted history across a full restart (fresh service and store read)', () => {
    const { service, store } = createHarness();
    const first = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: javaAnswers(),
    });
    const second = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: { 'synthetic-java.q1': 'text' },
    });

    const restarted = createAttemptService({
      getRegistration: (courseId) => getCourse(courseId),
      store,
    });
    const summaries = restarted.listAttemptSummaries(JAVA_COURSE);
    expect(summaries.map((summary) => summary.attemptId)).toEqual([second.id, first.id]);
    expect(summaries.map((summary) => summary.points)).toEqual([0, 3]);
    expect(restarted.restoreAttempt(JAVA_COURSE).attempt).toBeUndefined();
  });

  it('throws when the snapshot references questions missing from the course banks', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    const snapshot = structuredClone(attempt.examSnapshot) as NonNullable<Attempt['examSnapshot']>;
    snapshot.pages[0].questionIds.push('synthetic-java.does-not-exist');
    const drifted: Attempt = { ...attempt, examSnapshot: snapshot };
    expect(() => service.submitAttempt(drifted)).toThrow('unknown questions');
  });

  it('clears an unusable current attempt while preserving submitted history', () => {
    const { service } = createHarness();
    const submitted = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: javaAnswers(),
    });
    const current = service.saveAttempt(service.createAttempt(javaExam()));

    expect(service.clearCurrentAttempt(JAVA_COURSE)).toBe(true);
    expect(service.restoreAttempt(JAVA_COURSE).attempt).toBeUndefined();
    expect(service.getSubmittedAttempt(JAVA_COURSE, submitted.id)?.id).toBe(submitted.id);
    expect(service.clearCurrentAttempt(JAVA_COURSE)).toBe(false);
    expect(current.status).toBe('in-progress');
  });

  it('keeps attempts of different courses in separate storage records', () => {
    const { service, store } = createHarness();
    service.saveAttempt({ ...service.createAttempt(javaExam()), answers: javaAnswers() });
    service.saveAttempt({
      ...service.createAttempt(textExam()),
      answers: { 'synthetic-text.q1': { 'has-evidence': 'true' } },
    });

    const restoredJava = service.restoreAttempt(JAVA_COURSE);
    const restoredText = service.restoreAttempt(TEXT_COURSE);
    expect(restoredJava.attempt?.examId).toBe('synthetic-java.quick-check.exam');
    expect(restoredText.attempt?.examId).toBe('synthetic-text.quick-check.exam');
    expect(store.keys()).toEqual([attemptStorageKey(JAVA_COURSE), attemptStorageKey(TEXT_COURSE)]);
  });

  it('recovers from malformed stored state with a warning', () => {
    const { service, store } = createHarness();
    service.saveAttempt({ ...service.createAttempt(javaExam()), answers: javaAnswers() });
    store.rawWrite(JAVA_COURSE, '}{');

    const restored = service.restoreAttempt(JAVA_COURSE);
    expect(restored.attempt).toBeUndefined();
    expect(restored.warning).toContain('discarded');

    // Storage is usable again immediately after the recovery.
    const fresh = service.createAttempt(javaExam());
    const saved = service.saveAttempt({ ...fresh, answers: javaAnswers() });
    expect(service.restoreAttempt(JAVA_COURSE).attempt?.id).toBe(saved.id);
    expect(service.restoreAttempt(JAVA_COURSE).warning).toBeUndefined();
  });
});

describe('attempt service: retryAttempt', () => {
  it('starts a clean retry from a submitted attempt', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    const submitted = service.submitAttempt({
      ...attempt,
      answers: javaAnswers(),
      flaggedQuestionIds: ['synthetic-java.q2'],
      elapsedSeconds: 240,
    });

    const retry = service.retryAttempt(submitted);
    expect(retry.id).not.toBe(submitted.id);
    expect(retry).toMatchObject({
      courseId: JAVA_COURSE,
      examId: attempt.examId,
      examVersion: attempt.examVersion,
      status: 'in-progress',
      elapsedSeconds: 0,
    });
    expect(retry.answers).toEqual({});
    expect(retry.flaggedQuestionIds).toEqual([]);
    expect(retry.examSnapshot).toEqual(attempt.examSnapshot);
  });

  it('leaves the submitted attempt and its history untouched', () => {
    const { service } = createHarness();
    const submitted = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: javaAnswers(),
    });
    const historyBefore = service.listAttemptSummaries(JAVA_COURSE);
    service.retryAttempt(submitted);

    expect(submitted.status).toBe('submitted');
    expect(service.listAttemptSummaries(JAVA_COURSE)).toEqual(historyBefore);
    expect(service.restoreAttempt(JAVA_COURSE).attempt).toBeUndefined();
  });

  it('supports the full retry loop: retry, answer differently, resubmit', () => {
    const { service } = createHarness();
    const first = service.submitAttempt({
      ...service.createAttempt(javaExam()),
      answers: { 'synthetic-java.q1': 'text' },
    });
    expect((first.result as Record<string, unknown>).points).toBe(0);

    const retry = service.retryAttempt(first);
    const second = service.submitAttempt({ ...retry, answers: javaAnswers() });
    expect((second.result as Record<string, unknown>).points).toBe(3);

    const summaries = service.listAttemptSummaries(JAVA_COURSE);
    expect(summaries.map((summary) => summary.points)).toEqual([3, 0]);
    expect(summaries.map((summary) => summary.attemptId)).toEqual([second.id, first.id]);
  });

  it('requires an exam snapshot to retry', () => {
    const { service } = createHarness();
    const attempt = service.createAttempt(javaExam());
    expect(() => service.retryAttempt({ ...attempt, examSnapshot: undefined })).toThrow(
      'no exam snapshot',
    );
  });
});

/* ------------------------------------------------------------------ *
 * Topic practice through the attempt lifecycle
 * ------------------------------------------------------------------ */

describe('attempt service: topic practice', () => {
  const PRACTICE_TOPICS = ['web1.html-fundamentals', 'web1.css-grid'];

  const practiceExam = () =>
    selectTopicPractice(web1ReconstructedExam(), PRACTICE_TOPICS, web1ReconstructedBank.questions);

  it('moves an old practice draft out of the exam slot without losing its answers', () => {
    const { service, store } = createHarness();
    const draft = { ...service.createAttempt(practiceExam()), answers: practiceAnswers() };
    store.rawWrite(WEB1_COURSE, JSON.stringify({
      version: 1,
      courseId: WEB1_COURSE,
      current: draft,
      submitted: [],
    }));

    expect(service.restoreAttempt(WEB1_COURSE)).toEqual({ practiceAttempt: draft });
    const exam = service.saveAttempt(service.createAttempt(web1ReconstructedExam()), 'start');
    expect(service.restoreAttempt(WEB1_COURSE)).toEqual({ attempt: exam, practiceAttempt: draft });
  });

  it('replaces only the practice draft and rejects writes from an older round', () => {
    const { service, store } = createHarness();
    const exam = service.saveAttempt(service.createAttempt(web1ReconstructedExam()), 'start');
    const first = service.saveAttempt(service.createAttempt(practiceExam()), 'start');
    const second = service.saveAttempt(service.createAttempt(practiceExam()), 'start');
    const otherTab = createAttemptService({ getRegistration: getCourse, store });

    expect(otherTab.restoreAttempt(WEB1_COURSE)).toEqual({ attempt: exam, practiceAttempt: second });
    expect(() => otherTab.saveAttempt(first, 'update')).toThrow(/no longer in progress/);
    expect(() => otherTab.submitAttempt(first, true)).toThrow(/no longer in progress/);
    expect(otherTab.clearCurrentAttempt(WEB1_COURSE, 'practice', first.id)).toBe(false);
    otherTab.submitAttempt(exam, true);
    expect(service.restoreAttempt(WEB1_COURSE)).toEqual({ practiceAttempt: second });
    otherTab.submitAttempt(second, true);
    expect(service.restoreAttempt(WEB1_COURSE)).toEqual({});
    expect(service.listAttemptSummaries(WEB1_COURSE)).toHaveLength(2);
  });

  const practiceAnswers = (): Record<string, AnswerValue> => {
    const answers: Record<string, AnswerValue> = {};
    web1ReconstructedBank.questions.forEach((question) => {
      if (question.topics.some((topicId) => PRACTICE_TOPICS.includes(topicId))) {
        answers[question.id] = buildCorrectAnswer(question);
      }
    });
    return answers;
  };

  it('uses only the requested course topics and that course blueprint and scoring', () => {
    const practice = practiceExam();
    expect(practice.blueprintId).toBe(web1ReconstructedExam().blueprintId);
    const includedIds = practice.pages.flatMap((page) => page.questionIds);
    expect(includedIds).toHaveLength(10);
    includedIds.forEach((questionId) => {
      const question = web1ReconstructedBank.questions.find((entry) => entry.id === questionId);
      expect(question?.topics.some((topicId) => PRACTICE_TOPICS.includes(topicId))).toBe(true);
    });
  });

  it('runs a practice attempt end to end and scores only the requested topics', () => {
    const { service } = createHarness();
    const practice = practiceExam();
    const attempt = service.createAttempt(practice);
    expect(attempt.examSnapshot).toEqual(practice);

    const submitted = service.submitAttempt({ ...attempt, answers: practiceAnswers() });
    const result = submitted.result as Record<string, unknown>;
    const expectedMax = web1ReconstructedBank.questions
      .filter((question) => question.topics.some((topicId) => PRACTICE_TOPICS.includes(topicId)))
      .reduce((total, question) => total + question.grading.maxPoints, 0);
    expect(result.points).toBe(expectedMax);
    expect(result.maxPoints).toBe(expectedMax);
    expect(result.questionCount).toBe(10);

    const topicTotals = result.topicTotals as Array<{ topicId: string }>;
    expect(topicTotals.map((total) => total.topicId).sort()).toEqual([...PRACTICE_TOPICS].sort());

    const summaries = service.listAttemptSummaries(WEB1_COURSE);
    expect(summaries).toHaveLength(1);
    expect(summaries[0].examTitle).toBe(`${web1ReconstructedExam().title} (topic practice)`);
    expect(summaries[0].points).toBe(expectedMax);
  });

  it('ignores answers left over from the full exam after topic filtering', () => {
    const { service } = createHarness();
    const practice = practiceExam();
    const allAnswers: Record<string, AnswerValue> = {};
    resolveExamQuestions(web1ReconstructedExam(), [web1ReconstructedBank]).forEach((question) => {
      allAnswers[question.id] = buildCorrectAnswer(question);
    });
    const submitted = service.submitAttempt({
      ...service.createAttempt(practice),
      answers: allAnswers,
    });
    const result = submitted.result as Record<string, unknown>;
    expect(result.points).toBe(result.maxPoints);
    // Answers for the 30 filtered-out questions are reported, not graded.
    expect(result.ignoredAnswerIds).toHaveLength(30);
  });
});

/* ------------------------------------------------------------------ *
 * Seeded generated exams through the attempt lifecycle
 * ------------------------------------------------------------------ */

describe('attempt service: seeded generated exams', () => {
  it('reproduces the same item IDs and prompts for the same seed', () => {
    const first = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);
    const second = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);
    expect(second.bank).toEqual(first.bank);
    expect(second.exam).toEqual(first.exam);
    const registered = web1CourseBundle.questionBanks.find(
      (bank) => bank.id === 'web1-generated-mock-v1',
    );
    expect(registered).toBeDefined();
    // Registration adds draw metadata, translations, and display-only copy.
    const withoutDisplayMetadata = (questions: Question[] = []) => JSON.parse(JSON.stringify(questions),
      (key, value: unknown) => /Da$/.test(key) || ['retired', 'noteId', 'noteSection', 'explanation'].includes(key) ? undefined : value,
    );
    const withStaticPrompt = first.bank.questions.map((question) => question.id === 'web1.gen.p12.q05'
      ? { ...question, prompt: 'Inside an async function, which expression reads and parses the JSON body from the Fetch Response named `response`?' }
      : question);
    const shippedIds = new Set(first.bank.questions.map(({ id }) => id));
    expect(withoutDisplayMetadata(registered?.questions.filter(({ id }) => shippedIds.has(id))))
      .toEqual(withoutDisplayMetadata(withStaticPrompt));
    expect(registered?.questions.find(({ id }) => id === 'web1.gen.p12.q02')).toMatchObject({
      explanation: expect.stringContaining('response.ok'),
      explanationDa: expect.stringContaining('response.ok'),
    });
  });

  it('produces a changed but valid variation for a different seed', () => {
    const base = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);
    const variation = generateWeb1Mock('practice-attempt-seed');

    expect(variation.bank.questions.map((question) => question.id)).toEqual(
      base.bank.questions.map((question) => question.id),
    );
    const baseById = new Map(base.bank.questions.map((question) => [question.id, question]));
    const changed = variation.bank.questions.filter(
      (question) => JSON.stringify(question) !== JSON.stringify(baseById.get(question.id)),
    );
    expect(changed.length).toBeGreaterThan(0);

    const bundle: ImportBundle = {
      ...web1CourseBundle,
      blueprints: web1CourseBundle.blueprints.map((blueprint) =>
        blueprint.id === variation.blueprint.id ? variation.blueprint : blueprint,
      ),
      questionBanks: [
        web1CourseBundle.questionBanks[0],
        web1CourseBundle.questionBanks[1],
        variation.bank,
      ],
      exams: [web1CourseBundle.exams[0], variation.exam],
    };
    const report = validateImport(bundle);
    expect(
      report.valid,
      report.errors.map((error) => `${error.path} ${error.message}`).join('; '),
    ).toBe(true);
  });

  it('runs attempts on a differently seeded generated exam through its own registration', () => {
    // A different attempt seed is a distinct exam: it must be graded against
    // the bank generated for that seed, so the host registers that variation.
    const variation = generateWeb1Mock('practice-attempt-seed');
    const registration: CourseRegistration = {
      ...web1CourseBundle.course,
      blueprints: [variation.blueprint],
      questionBanks: [variation.bank],
      exams: [variation.exam],
    };
    const store = keyedStore();
    const service = createAttemptService({
      getRegistration: (courseId) =>
        courseId === WEB1_COURSE ? registration : getCourse(courseId),
      store,
      newAttemptId: () => {
        idCounter += 1;
        return `attempt-${idCounter}`;
      },
      now: () => {
        clock += 1000;
        return clock;
      },
    });

    const answers: Record<string, AnswerValue> = {};
    variation.bank.questions.forEach((question) => {
      answers[question.id] = buildCorrectAnswer(question);
    });
    const submitted = service.submitAttempt({
      ...service.createAttempt(variation.exam),
      answers,
    });
    const result = submitted.result as Record<string, unknown>;
    expect(result.points).toBe(result.maxPoints);
    expect(result.questionCount).toBe(variation.bank.questions.length);
    expect(service.listAttemptSummaries(WEB1_COURSE)).toHaveLength(1);
  });
});
