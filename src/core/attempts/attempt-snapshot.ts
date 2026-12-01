import type { Exam } from '../../domain/types';

/**
 * Immutable exam snapshots for attempts.
 *
 * An attempt grades against exactly the exam the learner saw: `createAttempt`
 * deep-clones the exam and recursively freezes the clone, so later edits to
 * the registered course can never change a stored attempt's content, and
 * accidental writes to the snapshot throw instead of corrupting it. The
 * snapshot is plain JSON data, so it survives the storage round trip;
 * `restoreAttempt` re-freezes what it reads back.
 */

/** Recursively freezes a plain-JSON value and returns it. */
export function deepFreeze<T>(value: T): T {
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) {
    value.forEach((item) => deepFreeze(item));
  } else {
    Object.values(value as Record<string, unknown>).forEach((item) => deepFreeze(item));
  }
  Object.freeze(value);
  return value;
}

/** The immutable exam snapshot stored on an attempt, with its recorded version. */
export function createExamSnapshot(exam: Exam): Exam {
  return deepFreeze(structuredClone(exam));
}
