/**
 * Versioned, per-course local persistence for attempts.
 *
 * Storage layout: one versioned key per course ID,
 * `ses:attempts:v<ATTEMPT_STORAGE_VERSION>:<courseId>`, holding that course's
 * current exam and practice drafts and its submitted history. Records are never
 * combined across course IDs - the key carries the course, and the repository
 * rejects any record whose contents name a different course.
 *
 * `AttemptStore` keeps the module testable and environment-agnostic: the
 * browser store wraps `localStorage` and falls back to session memory when
 * storage access throws (private mode, disabled storage); tests and any
 * non-browser host use the memory store or their own fake.
 */

/** Bump when the stored record shape changes; older records are discarded with a warning. */
export const ATTEMPT_STORAGE_VERSION = 1;

/** The versioned local storage key for one course's attempts. */
export function attemptStorageKey(courseId: string): string {
  return `ses:attempts:v${ATTEMPT_STORAGE_VERSION}:${courseId}`;
}

/** Raw string storage the repository persists through. */
export interface AttemptStore {
  read(courseId: string): string | null;
  write(courseId: string, value: string): void;
  /** Returns a retry for an in-memory write that has not reached persistent storage. */
  pendingSave?(courseId: string): PendingSave | undefined;
}

export interface PendingSave {
  retry(): void;
  conflict: boolean;
}

/** In-memory store: the localStorage fallback and a seam for tests and hosts without storage. */
export function createMemoryAttemptStore(): AttemptStore {
  const records = new Map<string, string>();
  return {
    read: (courseId) => records.get(attemptStorageKey(courseId)) ?? null,
    write: (courseId, value) => {
      records.set(attemptStorageKey(courseId), value);
    },
  };
}

interface StorageScope {
  localStorage?: Storage;
}

/** Browser store over `localStorage`, falling back to session memory when access fails. */
export function createBrowserAttemptStore(scope: StorageScope = globalThis): AttemptStore {
  const resolve = (): Storage | null => {
    try {
      return scope.localStorage ?? null;
    } catch {
      return null;
    }
  };
  const pendingWrites = new Map<string, { value: string; previous?: string | null; conflict: boolean }>();
  const write = (courseId: string, value: string): void => {
    const storage = resolve();
    const key = attemptStorageKey(courseId);
    const pending = pendingWrites.get(courseId);
    let previous = pending?.previous;
    try {
      if (storage) {
        if (pending) {
          const persisted = storage.getItem(key);
          if (persisted !== null && persisted !== previous) {
            pendingWrites.set(courseId, { ...pending, value, conflict: true });
            return;
          }
        }
        storage.setItem(key, value);
        pendingWrites.delete(courseId);
        return;
      }
    } catch {
      if (!pending) {
        try {
          previous = storage?.getItem(key);
        } catch {
          // If it could not be read, retry must not overwrite an existing record.
        }
      }
    }
    pendingWrites.set(courseId, { value, previous, conflict: pending?.conflict ?? false });
  };
  return {
    read: (courseId) => {
      // A rejected write can leave an older record readable in localStorage.
      const pending = pendingWrites.get(courseId);
      if (pending !== undefined) return pending.value;
      const storage = resolve();
      try {
        if (storage) return storage.getItem(attemptStorageKey(courseId));
      } catch {
        // The browser record is unavailable.
      }
      return null;
    },
    write,
    pendingSave: (courseId) => {
      const pending = pendingWrites.get(courseId);
      if (!pending) return undefined;
      return {
        conflict: pending.conflict,
        retry: () => {
          const latest = pendingWrites.get(courseId);
          if (latest) write(courseId, latest.value);
        },
      };
    },
  };
}
