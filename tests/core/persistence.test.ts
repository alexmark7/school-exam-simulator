import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AnswerValue, Attempt, JsonValue } from '../../src/domain/types';
import type { SubmittedAttempt } from '../../src/core/attempts/attempt-service';
import {
  ATTEMPT_STORAGE_VERSION,
  attemptStorageKey,
  createBrowserAttemptStore,
  createMemoryAttemptStore,
  type AttemptStore,
} from '../../src/core/attempts/storage';
import {
  createAttemptRepository,
  type AttemptRepository,
} from '../../src/core/attempts/attempt-repository';

/* ------------------------------------------------------------------ *
 * Attempt fixtures for one or two courses.
 * ------------------------------------------------------------------ */

const COURSE_A = 'persistence-course-a';
const COURSE_B = 'persistence-course-b';

const examSnapshot = (courseId: string, examId = `${courseId}.exam`): Attempt['examSnapshot'] => ({
  id: examId,
  courseId,
  blueprintId: `${courseId}.blueprint`,
  title: `${courseId} exam`,
  version: 2,
  pages: [{ id: `${examId}.page-1`, title: 'Page one', questionIds: [`${courseId}.q1`] }],
});

const fakeResult = (): JsonValue => ({
  examId: `${COURSE_A}.exam`,
  points: 1,
  maxPoints: 2,
  correctCount: 1,
  incorrectCount: 0,
  unansweredCount: 1,
  questionCount: 2,
  questionResults: [],
  topicTotals: [],
  ignoredAnswerIds: [],
});

const currentAttempt = (courseId: string, id = `${courseId}-current`): Attempt => ({
  id,
  courseId,
  examId: `${courseId}.exam`,
  examVersion: 2,
  examSnapshot: examSnapshot(courseId),
  answers: { [`${courseId}.q1`]: 'opt-a' },
  elapsedSeconds: 42,
  flaggedQuestionIds: [`${courseId}.q1`],
  status: 'in-progress',
});

const submittedAttempt = (courseId: string, id = `${courseId}-submitted`): SubmittedAttempt => ({
  ...currentAttempt(courseId, id),
  status: 'submitted',
  result: fakeResult(),
  submittedAt: 1000,
});

const memoryStore = (): AttemptStore & { records: Map<string, string> } => {
  const records = new Map<string, string>();
  return {
    records,
    read: (courseId) => records.get(attemptStorageKey(courseId)) ?? null,
    write: (courseId, value) => {
      records.set(attemptStorageKey(courseId), value);
    },
  };
};

const withStore = (store: AttemptStore): AttemptRepository => createAttemptRepository(store);

/* ------------------------------------------------------------------ *
 * Versioned, per-course keys
 * ------------------------------------------------------------------ */

describe('persistence: keys and versions', () => {
  it('derives one versioned key per course', () => {
    expect(attemptStorageKey(COURSE_A)).toBe(
      `ses:attempts:v${ATTEMPT_STORAGE_VERSION}:${COURSE_A}`,
    );
    expect(attemptStorageKey(COURSE_B)).toBe(
      `ses:attempts:v${ATTEMPT_STORAGE_VERSION}:${COURSE_B}`,
    );
    expect(attemptStorageKey(COURSE_A)).not.toBe(attemptStorageKey(COURSE_B));
  });

  it('stores current and submitted attempts under the same per-course key', () => {
    const store = memoryStore();
    const repository = withStore(store);
    repository.save(COURSE_A, {
      current: currentAttempt(COURSE_A),
      submitted: [submittedAttempt(COURSE_A)],
    });
    expect(store.records.size).toBe(1);
    expect(store.records.has(attemptStorageKey(COURSE_A))).toBe(true);
    const raw = JSON.parse(store.records.get(attemptStorageKey(COURSE_A)) ?? '{}');
    expect(raw).toMatchObject({ version: ATTEMPT_STORAGE_VERSION, courseId: COURSE_A });
    expect(raw.current.id).toBe(`${COURSE_A}-current`);
    expect(raw.submitted).toHaveLength(1);
  });

  it('round-trips current and submitted attempts through the store', () => {
    const store = memoryStore();
    const repository = withStore(store);
    const current = currentAttempt(COURSE_A);
    const submitted = submittedAttempt(COURSE_A, `${COURSE_A}-history-1`);
    repository.save(COURSE_A, { current, submitted: [submitted] });

    const loaded = createAttemptRepository(store).load(COURSE_A);
    expect(loaded.warning).toBeUndefined();
    expect(loaded.current).toEqual(current);
    expect(loaded.submitted).toEqual([submitted]);
  });

  it('stores ordered scores without repeating snapshot IDs and reads the older object format', () => {
    const store = memoryStore();
    const repository = withStore(store);
    const attempt = {
      ...submittedAttempt(COURSE_A),
      result: {
        ...fakeResult() as Record<string, JsonValue>,
        questionResults: [{ questionId: `${COURSE_A}.q1`, answered: true, correct: false, points: 0.5, maxPoints: 1 }],
      },
    };
    repository.save(COURSE_A, { current: null, submitted: [attempt] });
    const raw = JSON.parse(store.read(COURSE_A)!);
    expect(raw.submitted[0].result.questionResults).toEqual([[1, 0.5, 1]]);
    expect(repository.load(COURSE_A).submitted).toEqual([attempt]);

    store.write(COURSE_A, JSON.stringify({ ...raw, submitted: [attempt] }));
    expect(repository.load(COURSE_A).submitted).toEqual([attempt]);
  });

  it('keeps older rows that cannot be packed without changing their shape', () => {
    const store = memoryStore();
    const repository = withStore(store);
    const attempt = {
      ...submittedAttempt(COURSE_A),
      examSnapshot: {
        ...examSnapshot(COURSE_A)!,
        pages: [{
          id: 'legacy',
          title: 'Legacy',
          questionIds: [`${COURSE_A}.q1`, `${COURSE_A}.q1`],
        }],
      },
      result: {
        ...fakeResult() as Record<string, JsonValue>,
        questionResults: [{ questionId: `${COURSE_A}.q1`, answered: true, correct: true, points: 1, maxPoints: 1 }],
      },
    };
    repository.save(COURSE_A, { current: null, submitted: [attempt] });
    expect(repository.load(COURSE_A).submitted).toEqual([attempt]);
  });

  it('does not discard the course history when an older result contains mixed rows', () => {
    const repository = withStore(memoryStore());
    const attempt = {
      ...submittedAttempt(COURSE_A),
      result: { ...fakeResult() as Record<string, JsonValue>, questionResults: [[1, 0.5, 1], { questionId: 'legacy' }] },
    };
    repository.save(COURSE_A, { current: null, submitted: [attempt] });
    expect(repository.load(COURSE_A).submitted).toEqual([attempt]);
  });
});

/* ------------------------------------------------------------------ *
 * Course isolation
 * ------------------------------------------------------------------ */

describe('persistence: course isolation', () => {
  it('never combines records across course IDs', () => {
    const store = memoryStore();
    const repository = withStore(store);
    repository.save(COURSE_A, {
      current: currentAttempt(COURSE_A),
      submitted: [submittedAttempt(COURSE_A)],
    });
    repository.save(COURSE_B, {
      current: currentAttempt(COURSE_B),
      submitted: [submittedAttempt(COURSE_B)],
    });

    const loadedA = repository.load(COURSE_A);
    const loadedB = repository.load(COURSE_B);
    expect(loadedA.current?.courseId).toBe(COURSE_A);
    expect(loadedA.current?.examSnapshot?.courseId).toBe(COURSE_A);
    expect(loadedA.submitted.every((attempt) => attempt.courseId === COURSE_A)).toBe(true);
    expect(loadedB.current?.courseId).toBe(COURSE_B);
    expect(loadedB.submitted.every((attempt) => attempt.courseId === COURSE_B)).toBe(true);
    expect(store.records.size).toBe(2);
  });

  it('rejects a record whose contents name a different course', () => {
    const store = memoryStore();
    store.write(
      COURSE_A,
      JSON.stringify({ version: 1, courseId: COURSE_B, current: null, submitted: [] }),
    );
    const loaded = withStore(store).load(COURSE_A);
    expect(loaded.current).toBeNull();
    expect(loaded.submitted).toEqual([]);
    expect(loaded.warning).toContain('discarded');
  });

  it('corrupting one course leaves the other intact', () => {
    const store = memoryStore();
    const repository = withStore(store);
    repository.save(COURSE_A, { current: currentAttempt(COURSE_A), submitted: [] });
    repository.save(COURSE_B, { current: currentAttempt(COURSE_B), submitted: [] });
    store.write(COURSE_A, '{not json');

    const loadedA = repository.load(COURSE_A);
    const loadedB = repository.load(COURSE_B);
    expect(loadedA.current).toBeNull();
    expect(loadedA.warning).toContain(COURSE_A);
    expect(loadedB.warning).toBeUndefined();
    expect(loadedB.current?.id).toBe(`${COURSE_B}-current`);
  });
});

/* ------------------------------------------------------------------ *
 * Malformed local storage
 * ------------------------------------------------------------------ */

describe('persistence: malformed local storage', () => {
  const writeRaw = (store: AttemptStore, value: unknown): void =>
    store.write(COURSE_A, typeof value === 'string' ? value : JSON.stringify(value));

  const healthyState = {
    current: currentAttempt(COURSE_A),
    submitted: [submittedAttempt(COURSE_A)],
  };

  const malformedRecords: Array<[string, unknown]> = [
    ['malformed JSON', '{not json'],
    ['an array instead of a record', [1, 2, 3]],
    [
      'a future storage version',
      { version: ATTEMPT_STORAGE_VERSION + 1, courseId: COURSE_A, current: null, submitted: [] },
    ],
    ['a missing version', { courseId: COURSE_A, current: null, submitted: [] }],
    ['a course ID mismatch', { version: 1, courseId: COURSE_B, current: null, submitted: [] }],
    [
      'a current attempt without an ID',
      { version: 1, courseId: COURSE_A, current: { courseId: COURSE_A }, submitted: [] },
    ],
    [
      'a current attempt with a bogus answer value',
      {
        version: 1,
        courseId: COURSE_A,
        current: { ...currentAttempt(COURSE_A), answers: { [`${COURSE_A}.q1`]: 42 } },
        submitted: [],
      },
    ],
    [
      'a current attempt without an exam snapshot',
      {
        version: 1,
        courseId: COURSE_A,
        current: { ...currentAttempt(COURSE_A), examSnapshot: undefined },
        submitted: [],
      },
    ],
    [
      'a submitted attempt in the current slot',
      {
        version: 1,
        courseId: COURSE_A,
        current: submittedAttempt(COURSE_A),
        submitted: [],
      },
    ],
    [
      'a submitted attempt without a result',
      {
        version: 1,
        courseId: COURSE_A,
        current: null,
        submitted: [{ ...submittedAttempt(COURSE_A), result: undefined }],
      },
    ],
    [
      'a submitted attempt with a malformed result',
      {
        version: 1,
        courseId: COURSE_A,
        current: null,
        submitted: [{ ...submittedAttempt(COURSE_A), result: { points: 'lots' } }],
      },
    ],
    [
      'an in-progress attempt in the history',
      {
        version: 1,
        courseId: COURSE_A,
        current: null,
        submitted: [currentAttempt(COURSE_A)],
      },
    ],
    [
      'duplicated attempt IDs in the history',
      {
        version: 1,
        courseId: COURSE_A,
        current: null,
        submitted: [submittedAttempt(COURSE_A, 'dup'), submittedAttempt(COURSE_A, 'dup')],
      },
    ],
    ['an attempt without a submitted history', { version: 1, courseId: COURSE_A, current: null }],
    [
      'a malformed exam snapshot',
      {
        version: 1,
        courseId: COURSE_A,
        current: {
          ...currentAttempt(COURSE_A),
          examSnapshot: { ...examSnapshot(COURSE_A), pages: [] },
        },
        submitted: [],
      },
    ],
  ];

  malformedRecords.forEach(([description, record]) => {
    it(`discards ${description} and reports a recoverable warning`, () => {
      const store = memoryStore();
      const repository = withStore(store);
      writeRaw(store, record);

      const loaded = repository.load(COURSE_A);
      expect(loaded.current).toBeNull();
      expect(loaded.submitted).toEqual([]);
      expect(loaded.warning).toMatch(
        new RegExp(`Stored attempts for course ${COURSE_A} were discarded`),
      );
    });
  });

  it('recovers after discarding: the next save and load are healthy', () => {
    const store = memoryStore();
    const repository = withStore(store);
    repository.save(COURSE_A, healthyState);
    store.write(COURSE_A, '###');

    const discarded = repository.load(COURSE_A);
    expect(discarded.warning).toBeDefined();

    repository.save(COURSE_A, healthyState);
    const recovered = repository.load(COURSE_A);
    expect(recovered.warning).toBeUndefined();
    expect(recovered.current?.id).toBe(`${COURSE_A}-current`);
    expect(recovered.submitted).toHaveLength(1);
  });

  it('refuses to write a state that would be unreadable', () => {
    const store = memoryStore();
    const repository = withStore(store);
    expect(() =>
      repository.save(COURSE_A, { current: null, submitted: [currentAttempt(COURSE_A)] }),
    ).toThrow();
    expect(() =>
      repository.save(COURSE_A, {
        current: {
          ...currentAttempt(COURSE_A),
          answers: { bogus: 7 } as unknown as Record<string, AnswerValue>,
        },
        submitted: [],
      }),
    ).toThrow();
    expect(store.records.size).toBe(0);
  });
});

/* ------------------------------------------------------------------ *
 * Store implementations
 * ------------------------------------------------------------------ */

describe('persistence: store implementations', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('round-trips through the real jsdom localStorage', () => {
    const store = createBrowserAttemptStore();
    const repository = withStore(store);
    const state = { current: currentAttempt(COURSE_A), submitted: [submittedAttempt(COURSE_A)] };
    repository.save(COURSE_A, state);

    // A brand-new repository (fresh page load) reads the same state back.
    const reloaded = createAttemptRepository(createBrowserAttemptStore()).load(COURSE_A);
    expect(reloaded.current).toEqual(state.current);
    expect(reloaded.submitted).toEqual(state.submitted);
    expect(localStorage.getItem(attemptStorageKey(COURSE_A))).not.toBeNull();
    expect(localStorage.length).toBe(1);
  });

  it('falls back to session memory when localStorage access throws', () => {
    const throwingScope = {
      get localStorage(): Storage {
        throw new Error('SecurityError: storage disabled');
      },
    };
    const store = createBrowserAttemptStore(throwingScope);
    const repository = withStore(store);
    repository.save(COURSE_A, { current: currentAttempt(COURSE_A), submitted: [] });
    expect(repository.load(COURSE_A).current?.id).toBe(`${COURSE_A}-current`);
  });

  it('reads the latest saved attempt when localStorage accepts reads but rejects writes', () => {
    const repository = withStore(createBrowserAttemptStore());
    repository.save(COURSE_A, { current: currentAttempt(COURSE_A), submitted: [] });
    const updated = {
      ...currentAttempt(COURSE_A),
      answers: { [`${COURSE_A}.q1`]: 'opt-b' },
    };
    const blockedWrite = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage quota exceeded', 'QuotaExceededError');
    });
    try {
      repository.save(COURSE_A, { current: updated, submitted: [] });
    } finally {
      blockedWrite.mockRestore();
    }
    expect(repository.load(COURSE_A).current?.answers).toEqual({ [`${COURSE_A}.q1`]: 'opt-b' });

    repository.save(COURSE_A, { current: null, submitted: [] });
    expect(repository.load(COURSE_A).current).toBeNull();
    expect(withStore(createBrowserAttemptStore()).load(COURSE_A).current).toBeNull();
  });

  it('does not replace a newer saved record when retrying an in-memory write', () => {
    const repository = withStore(createBrowserAttemptStore());
    const original = currentAttempt(COURSE_A);
    repository.save(COURSE_A, { current: original, submitted: [] });
    const blockedWrite = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage quota exceeded', 'QuotaExceededError');
    });
    const pending = { ...original, elapsedSeconds: 60 };
    try {
      repository.save(COURSE_A, { current: pending, submitted: [] });
    } finally {
      blockedWrite.mockRestore();
    }

    const otherTab = withStore(createBrowserAttemptStore());
    const submitted = submittedAttempt(COURSE_A, original.id);
    otherTab.save(COURSE_A, { current: null, submitted: [submitted] });
    repository.pendingSave?.(COURSE_A)?.retry();

    expect(otherTab.load(COURSE_A)).toEqual({ current: null, submitted: [submitted] });
    expect(repository.load(COURSE_A).current).toEqual(pending);
    expect(repository.pendingSave?.(COURSE_A)?.conflict).toBe(true);
  });

  it('falls back to session memory when localStorage is absent', () => {
    const store = createBrowserAttemptStore({});
    const repository = withStore(store);
    repository.save(COURSE_A, { current: currentAttempt(COURSE_A), submitted: [] });
    expect(repository.load(COURSE_A).current?.id).toBe(`${COURSE_A}-current`);
  });

  it('isolates courses in the memory store', () => {
    const store = createMemoryAttemptStore();
    const repository = withStore(store);
    repository.save(COURSE_A, { current: currentAttempt(COURSE_A), submitted: [] });
    expect(repository.load(COURSE_B).current).toBeNull();
    expect(repository.load(COURSE_A).current?.id).toBe(`${COURSE_A}-current`);
  });
});
