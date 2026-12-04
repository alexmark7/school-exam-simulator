import { attemptSchema } from '../../domain/schema';
import type { Attempt, JsonValue } from '../../domain/types';
import { isTopicPractice } from '../exams/topic-practice';
import { ATTEMPT_STORAGE_VERSION, attemptStorageKey, type AttemptStore } from './storage';

/**
 * Per-course attempt persistence over an `AttemptStore`.
 *
 * The stored record is the service's own format and is validated strictly on
 * the way in and on the way out: one versioned record per course, a single
 * in-progress `current` exam, an optional `practice` draft, and a `submitted`
 * history whose entries carry an exam result. Any violation - unreadable
 * JSON, a future version, a course ID that does not match the key, a record
 * that fails the domain attempt schema, a submitted attempt without a
 * usable result, or duplicated attempt IDs - discards that course's whole
 * record and reports a recoverable warning, never touching other courses.
 */

export interface StoredCourseAttempts {
  current: Attempt | null;
  practice?: Attempt;
  submitted: Attempt[];
}

export interface LoadedCourseAttempts extends StoredCourseAttempts {
  /** Set when the stored record was malformed and had to be discarded. */
  warning?: string;
}

export interface AttemptRepository {
  load(courseId: string): LoadedCourseAttempts;
  save(courseId: string, state: StoredCourseAttempts): void;
  pendingSave?: AttemptStore['pendingSave'];
}

class StoredRecordError extends Error {}

/** Minimal shape check for the exam result a submitted attempt must carry. */
function isExamResultLike(value: JsonValue | undefined): boolean {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.points === 'number' &&
    Number.isFinite(record.points) &&
    typeof record.maxPoints === 'number' &&
    Number.isFinite(record.maxPoints) &&
    Array.isArray(record.questionResults)
  );
}

function resultRecord(attempt: Attempt): Record<string, JsonValue> | undefined {
  const { result } = attempt;
  return result && typeof result === 'object' && !Array.isArray(result) ? result : undefined;
}

function scoreQuestionIds(attempt: Attempt, rowCount: number): string[] | undefined {
  const ids = attempt.examSnapshot?.pages.flatMap(({ questionIds }) => questionIds);
  return ids?.length === rowCount && new Set(ids).size === rowCount ? ids : undefined;
}

/** Scores follow snapshot order. Keep older or extended row objects as-is. */
function packScores(attempt: Attempt): Attempt {
  const result = resultRecord(attempt);
  const rows = result?.questionResults;
  if (!Array.isArray(rows) || rows.length === 0) return attempt;
  const ids = scoreQuestionIds(attempt, rows.length);
  if (!ids) return attempt;
  const packed: number[][] = [];
  for (const [index, row] of rows.entries()) {
    if (!row || typeof row !== 'object' || Array.isArray(row) || Object.keys(row).length !== 5
      || row.questionId !== ids[index] || typeof row.answered !== 'boolean' || typeof row.correct !== 'boolean'
      || typeof row.points !== 'number' || typeof row.maxPoints !== 'number') return attempt;
    packed.push([Number(row.answered) + 2 * Number(row.correct), row.points, row.maxPoints]);
  }
  return { ...attempt, result: { ...result, questionResults: packed } };
}

function unpackScores(attempt: Attempt): Attempt {
  const result = resultRecord(attempt);
  const rows = result?.questionResults;
  if (!Array.isArray(rows) || rows.length === 0 || !rows.every(Array.isArray)) return attempt;
  const ids = scoreQuestionIds(attempt, rows.length);
  if (!ids) return attempt;
  const scores: JsonValue[] = [];
  for (const [index, row] of rows.entries()) {
    if (row.length !== 3) return attempt;
    const [flags, points, maxPoints] = row;
    if (typeof flags !== 'number' || !Number.isInteger(flags) || flags < 0 || flags > 3
      || typeof points !== 'number' || typeof maxPoints !== 'number') {
      return attempt;
    }
    scores.push({ questionId: ids[index], answered: Boolean(flags & 1), correct: Boolean(flags & 2), points, maxPoints });
  }
  return { ...attempt, result: { ...result, questionResults: scores } };
}

function parseAttempt(value: unknown, courseId: string): Attempt {
  const parsed = attemptSchema.safeParse(value);
  if (!parsed.success) {
    throw new StoredRecordError(parsed.error.issues[0]?.message ?? 'schema mismatch');
  }
  const attempt = parsed.data as Attempt;
  if (attempt.courseId !== courseId) {
    throw new StoredRecordError(`attempt course ID ${attempt.courseId} does not match ${courseId}`);
  }
  return attempt;
}

/** Semantic checks on already-parsed attempts. Throws StoredRecordError on violation. */
function validateState(state: StoredCourseAttempts, courseId: string): void {
  const seenIds = new Set<string>();
  for (const draft of [state.current, state.practice]) {
    if (!draft) continue;
    if (draft.status !== 'in-progress') {
      throw new StoredRecordError('current attempt is not in progress');
    }
    if (!draft.examSnapshot) {
      throw new StoredRecordError('current attempt has no exam snapshot');
    }
    if (seenIds.has(draft.id)) throw new StoredRecordError(`duplicate attempt ID ${draft.id}`);
    seenIds.add(draft.id);
  }
  if (isTopicPractice(state.current?.examSnapshot) ||
      (state.practice !== undefined && !isTopicPractice(state.practice.examSnapshot))) {
    throw new StoredRecordError('attempt is stored in the wrong draft slot');
  }
  state.submitted.forEach((attempt) => {
    if (seenIds.has(attempt.id)) {
      if (state.current?.id === attempt.id || state.practice?.id === attempt.id) {
        throw new StoredRecordError(`attempt ${attempt.id} is both current and submitted`);
      }
      throw new StoredRecordError(`duplicate attempt ID ${attempt.id}`);
    }
    seenIds.add(attempt.id);
    if (attempt.status !== 'submitted') {
      throw new StoredRecordError(`attempt ${attempt.id} is not submitted`);
    }
    if (!isExamResultLike(attempt.result)) {
      throw new StoredRecordError(`attempt ${attempt.id} has no exam result`);
    }
  });
  if (courseId.trim().length === 0) throw new StoredRecordError('empty course ID');
}

function parseStoredRecord(raw: string, courseId: string): StoredCourseAttempts {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new StoredRecordError('malformed JSON');
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new StoredRecordError('not a record');
  }
  const record = parsed as Record<string, unknown>;
  if (record.version !== ATTEMPT_STORAGE_VERSION)
    throw new StoredRecordError('unsupported version');
  if (record.courseId !== courseId) throw new StoredRecordError('course ID mismatch');
  const currentCandidate = record.current ?? null;
  const submittedCandidate = record.submitted;
  if (submittedCandidate === undefined || !Array.isArray(submittedCandidate)) {
    throw new StoredRecordError('missing submitted history');
  }
  const state: StoredCourseAttempts = {
    current: currentCandidate === null ? null : parseAttempt(currentCandidate, courseId),
    ...(record.practice == null ? {} : { practice: parseAttempt(record.practice, courseId) }),
    submitted: submittedCandidate.map((value) => unpackScores(parseAttempt(value, courseId))),
  };
  // Before practice had its own slot, a drill lived in `current`.
  if (state.current && !state.practice && isTopicPractice(state.current.examSnapshot)) {
    state.practice = state.current;
    state.current = null;
  }
  validateState(state, courseId);
  return state;
}

/** Creates a repository over a store. */
export function createAttemptRepository(store: AttemptStore): AttemptRepository {
  return {
    pendingSave: (courseId) => store.pendingSave?.(courseId),
    load(courseId: string): LoadedCourseAttempts {
      const raw = store.read(courseId);
      if (raw === null) return { current: null, submitted: [] };
      try {
        return parseStoredRecord(raw, courseId);
      } catch (error) {
        const reason = error instanceof StoredRecordError ? error.message : 'unreadable record';
        return {
          current: null,
          submitted: [],
          warning: `Stored attempts for course ${courseId} were discarded: ${reason}.`,
        };
      }
    },
    save(courseId: string, state: StoredCourseAttempts): void {
      // Parse before writing so only schema-valid attempts ever reach storage.
      const parsed: StoredCourseAttempts = {
        current: state.current === null ? null : parseAttempt(state.current, courseId),
        ...(state.practice ? { practice: parseAttempt(state.practice, courseId) } : {}),
        submitted: state.submitted.map((attempt) => parseAttempt(attempt, courseId)),
      };
      validateState(parsed, courseId);
      const record = {
        version: ATTEMPT_STORAGE_VERSION,
        courseId,
        current: parsed.current,
        ...(parsed.practice ? { practice: parsed.practice } : {}),
        submitted: parsed.submitted.map(packScores),
      };
      store.write(courseId, JSON.stringify(record));
    },
  };
}

export { attemptStorageKey };
