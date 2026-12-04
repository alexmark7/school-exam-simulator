import { useSyncExternalStore } from 'react';
import type { AnswerValue, Attempt, CourseRegistration, Exam } from '../../domain/types';
import type {
  AttemptKind,
  AttemptService,
  AttemptSummary,
  StoredSubmittedAttempt,
  SubmittedAttempt,
} from '../../core/attempts/attempt-service';
import type { PendingSave } from '../../core/attempts/storage';
import { isTopicPractice } from '../../core/exams/topic-practice';

/**
 * The application state store.
 *
 * The store owns the hash route and each course's session state, and it is the
 * single place the attempt service is called from the UI. It stays course-
 * isolated by construction: every session, exam view, and navigation is keyed
 * by course ID, and entering any course route first calls `restoreAttempt`
 * synchronously, so storage-recovery warnings exist before the first render
 * of that course's screens. Screens never read another course's state.
 *
 * The store is a plain external store (`subscribe`/`getState`) so React can
 * bind through `useSyncExternalStore` without a router or state-library
 * dependency. Mutations call the attempt service synchronously (its storage is
 * synchronous) and save immediately. Each course has one exam draft and one
 * practice draft. A new practice round replaces only the previous practice.
 */

/* ------------------------------------------------------------------ *
 * Hash routes
 *
 * Routes live in the fragment (`#/course/web1/exam`) so they work under any
 * base path - `/`, `/school-exam-simulator/`, or the dev server - and survive
 * static hosting without server rewrites.
 * ------------------------------------------------------------------ */

export type AppRoute =
  | { name: 'landing' }
  | { name: 'course'; courseId: string }
  | { name: 'exam'; courseId: string }
  | { name: 'practice'; courseId: string }
  | { name: 'history'; courseId: string }
  | { name: 'results'; courseId: string; attemptId: string }
  | { name: 'unknown'; hash: string };

/** Parses the raw fragment (with or without `#`) into a route. */
export function parseHash(raw: string): AppRoute {
  let segments: string[];
  try {
    segments = raw
      .replace(/^#/, '')
      .split('/')
      .map((segment) => decodeURIComponent(segment))
      .filter((segment) => segment.length > 0);
  } catch {
    return { name: 'unknown', hash: raw };
  }

  if (segments.length === 0) return { name: 'landing' };

  if (segments[0] === 'course' && segments.length >= 2) {
    const courseId = segments[1];
    if (segments.length === 2) return { name: 'course', courseId };
    if (segments.length === 3 && (segments[2] === 'exam' || segments[2] === 'practice')) {
      return { name: segments[2], courseId };
    }
    if (segments.length === 3 && segments[2] === 'history') return { name: 'history', courseId };
    if (segments.length === 4 && segments[2] === 'results') {
      return { name: 'results', courseId, attemptId: segments[3] };
    }
  }

  return { name: 'unknown', hash: raw };
}

/** The fragment for a route; unknown routes keep their raw hash. */
export function hashFor(route: AppRoute): string {
  switch (route.name) {
    case 'landing':
      return '#/';
    case 'course':
      return `#/course/${encodeURIComponent(route.courseId)}`;
    case 'exam':
    case 'practice':
      return `#/course/${encodeURIComponent(route.courseId)}/${route.name}`;
    case 'history':
      return `#/course/${encodeURIComponent(route.courseId)}/history`;
    case 'results':
      return `#/course/${encodeURIComponent(route.courseId)}/results/${encodeURIComponent(
        route.attemptId,
      )}`;
    case 'unknown':
      return route.hash;
  }
}

/** Structural route equality (used to ignore repeated hashchange events). */
export function routesEqual(a: AppRoute, b: AppRoute): boolean {
  if (a.name !== b.name) return false;
  if (a.name === 'unknown' && b.name === 'unknown') return a.hash === b.hash;
  if ('courseId' in a && 'courseId' in b && a.courseId !== b.courseId) return false;
  if ('attemptId' in a && 'attemptId' in b) return a.attemptId === b.attemptId;
  return true;
}

/* ------------------------------------------------------------------ *
 * State
 * ------------------------------------------------------------------ */

/** One course's exam and practice drafts and restore notices. */
export interface CourseSession {
  /** The course's in-progress exam, or null when none is saved. */
  attempt: Attempt | null;
  practiceAttempt: Attempt | null;
  /** Storage-recovery warning from `restoreAttempt`; null when healthy. */
  warning: string | null;
  /** The last lifecycle/save error; null when the last action succeeded. */
  error: string | null;
  /** Whether `restoreAttempt` has run for this course in this session. */
  restored: boolean;
}

/** Per-course exam view state (never shared across courses). */
export interface ExamUiState {
  overviewOpen: boolean;
  submissionOpen: boolean;
}

export interface AppState {
  route: AppRoute;
  courses: CourseRegistration[];
  sessions: Record<string, CourseSession>;
  examUi: Record<string, ExamUiState>;
}

export type StartExamResult =
  | { status: 'started'; attempt: Attempt }
  | { status: 'blocked'; message: string }
  | { status: 'error'; message: string };

export type SubmitResult =
  | { status: 'submitted'; attempt: SubmittedAttempt }
  | { status: 'missing'; message: string }
  | { status: 'error'; message: string };

export type RetryResult =
  | { status: 'started'; attempt: Attempt }
  | { status: 'blocked'; message: string }
  | { status: 'missing'; message: string }
  | { status: 'error'; message: string };

export interface AppStoreDeps {
  service: AttemptService;
  listCourses: () => CourseRegistration[];
  getCourse: (courseId: string) => CourseRegistration | undefined;
  /** Fragment writer; the default uses `window.location.hash`. */
  setHash?: (hash: string) => void;
  /** The fragment the app boots from; the default is the landing route. */
  initialHash?: string;
}

export interface AppStore {
  getState(): AppState;
  subscribe(listener: () => void): () => void;
  /** Applies an externally changed fragment (hashchange, back button). */
  syncRoute(rawHash: string): void;
  /** Navigates to a route: updates state and writes the fragment. */
  navigate(route: AppRoute): void;
  /** Submitted-attempt summaries for one course (newest first). */
  courseSummaries(courseId: string): AttemptSummary[];
  /** Reads one submitted attempt; undefined when it is not stored. */
  submittedAttempt(courseId: string, attemptId: string): StoredSubmittedAttempt | undefined;
  /** Starts an exam or replaces the course's practice round. */
  startExam(courseId: string, exam: Exam): StartExamResult;
  setAnswer(courseId: string, questionId: string, answer: AnswerValue, kind?: AttemptKind): void;
  toggleFlag(courseId: string, questionId: string, kind?: AttemptKind): void;
  goToPage(courseId: string, pageIndex: number, questionId?: string, kind?: AttemptKind): void;
  setOverviewOpen(courseId: string, open: boolean): void;
  setSubmissionOpen(courseId: string, open: boolean): void;
  addElapsed(courseId: string, seconds: number, attemptId?: string): void;
  /** Grades and stores the selected draft, then shows results. */
  submitCurrent(courseId: string, kind?: AttemptKind): SubmitResult;
  /** Clears an unusable current attempt while preserving submitted history. */
  clearCurrentAttempt(courseId: string, kind?: AttemptKind): boolean;
  /** Repeats a submitted attempt; `fresh` draws new questions. Exams need a free exam slot. */
  retrySubmitted(courseId: string, attemptId: string, fresh?: boolean): RetryResult;
  pendingSave(courseId: string): PendingSave | undefined;
  dismissWarning(courseId: string): void;
  clearError(courseId: string): void;
}

const defaultSetHash = (hash: string): void => {
  if (typeof window !== 'undefined' && window.location.hash !== hash) {
    window.location.hash = hash;
  }
};

const emptySession: CourseSession = {
  attempt: null,
  practiceAttempt: null,
  warning: null,
  error: null,
  restored: false,
};

const freshExamUi = (): ExamUiState => ({ overviewOpen: false, submissionOpen: false });

const draftField = (kind: AttemptKind) => kind === 'practice' ? 'practiceAttempt' : 'attempt';

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function attemptTitle(attempt: Attempt): string {
  return attempt.examSnapshot?.title ?? attempt.examId;
}

/** The one-current-attempt block message, naming the in-progress exam. */
function blockedMessage(attempt: Attempt): string {
  return `An exam is already in progress for this course: “${attemptTitle(
    attempt,
  )}”. Resume it and submit it before starting another one.`;
}

/** Creates the application store. */
export function createAppStore(deps: AppStoreDeps): AppStore {
  const service = deps.service;
  const setHash = deps.setHash ?? defaultSetHash;
  const listeners = new Set<() => void>();

  let state: AppState = {
    route: parseHash(deps.initialHash ?? '#/'),
    courses: deps.listCourses(),
    sessions: {},
    examUi: {},
  };

  const notify = (): void => listeners.forEach((listener) => listener());

  /** Applies a mutation to a shallow draft, commits it, and returns the value. */
  const commit = <T,>(mutate: (draft: AppState) => T): T => {
    const draft: AppState = {
      ...state,
      sessions: { ...state.sessions },
      examUi: { ...state.examUi },
    };
    const value = mutate(draft);
    state = draft;
    notify();
    return value;
  };

  const sessionOf = (draft: AppState, courseId: string): CourseSession =>
    draft.sessions[courseId] ?? emptySession;

  /** Restores the course's stored attempt synchronously, once per session. */
  const ensureRestored = (draft: AppState, courseId: string): CourseSession => {
    const existing = draft.sessions[courseId];
    if (existing?.restored) return existing;
    const restored = service.restoreAttempt(courseId);
    const session: CourseSession = {
      ...emptySession,
      attempt: restored.attempt ?? null,
      practiceAttempt: restored.practiceAttempt ?? null,
      warning: restored.warning ?? null,
      error: null,
      restored: true,
    };
    draft.sessions[courseId] = session;
    return session;
  };

  const courseOfRoute = (route: AppRoute): string | null =>
    route.name === 'course' || route.name === 'exam' || route.name === 'practice' || route.name === 'history' ||
      route.name === 'results'
      ? route.courseId
      : null;

  /** Sets the route on a draft: restores course sessions and resets exam views. */
  const applyRoute = (draft: AppState, route: AppRoute): void => {
    const courseId = courseOfRoute(route);
    const session = courseId === null ? undefined : ensureRestored(draft, courseId);
    // Older practice links used /exam. Keep those drafts reachable.
    if (route.name === 'exam' && session?.practiceAttempt && !session.attempt) {
      route = { ...route, name: 'practice' };
    }
    if (route.name === 'exam' || route.name === 'practice') {
      const previous = draft.route;
      const enteredExam = previous.name !== route.name || previous.courseId !== route.courseId;
      if (enteredExam) draft.examUi[route.courseId] = freshExamUi();
    }
    draft.route = route;
  };

  const patchSession = (draft: AppState, courseId: string, patch: Partial<CourseSession>): void => {
    draft.sessions[courseId] = { ...sessionOf(draft, courseId), ...patch };
  };

  /** Writes the fragment for the route a lifecycle action committed. */
  const syncHashToRoute = (): void => {
    setHash(hashFor(state.route));
  };

  /** Saves the attempt, keeping the previous one and surfacing errors. */
  const saveAttempt = (draft: AppState, courseId: string, attempt: Attempt, kind: AttemptKind): boolean => {
    try {
      const saved = service.saveAttempt(attempt, 'update');
      patchSession(draft, courseId, { [draftField(kind)]: saved, error: null });
      return true;
    } catch (error) {
      patchSession(draft, courseId, { error: `The change could not be saved: ${messageOf(error)}` });
      return false;
    }
  };

  const startAttempt = (draft: AppState, courseId: string, attempt: Attempt, kind: AttemptKind): Attempt => {
    const saved = service.saveAttempt(attempt, 'start');
    patchSession(draft, courseId, { [draftField(kind)]: saved, error: null });
    draft.examUi[courseId] = freshExamUi();
    applyRoute(draft, { name: kind, courseId });
    return saved;
  };

  // Restore the boot route's course synchronously so the first paint is honest.
  commit((draft) => {
    applyRoute(draft, draft.route);
  });

  return {
    getState: () => state,

    subscribe(listener: () => void): () => void {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },

    syncRoute(rawHash: string): void {
      const route = parseHash(rawHash);
      if (routesEqual(state.route, route)) {
        const courseId = courseOfRoute(route);
        if (courseId === null || state.sessions[courseId]?.restored) return;
      }
      commit((draft) => {
        applyRoute(draft, route);
      });
    },

    navigate(route: AppRoute): void {
      commit((draft) => {
        applyRoute(draft, route);
      });
      syncHashToRoute();
    },

    courseSummaries(courseId: string): AttemptSummary[] {
      return service.listAttemptSummaries(courseId);
    },

    pendingSave(courseId: string): PendingSave | undefined {
      const pending = service.pendingSave?.(courseId);
      return pending && { ...pending, retry: () => commit(pending.retry) };
    },

    submittedAttempt(courseId: string, attemptId: string): StoredSubmittedAttempt | undefined {
      return service.getSubmittedAttempt(courseId, attemptId);
    },

    startExam(courseId: string, exam: Exam): StartExamResult {
      const result = commit((draft): StartExamResult => {
        const session = ensureRestored(draft, courseId);
        const kind = isTopicPractice(exam) ? 'practice' : 'exam';
        if (kind === 'exam' && session.attempt) {
          return { status: 'blocked', message: blockedMessage(session.attempt) };
        }
        try {
          return { status: 'started', attempt: startAttempt(draft, courseId, service.createAttempt(exam), kind) };
        } catch (error) {
          const label = kind === 'practice' ? 'practice round' : 'exam';
          return { status: 'error', message: `The ${label} could not be started: ${messageOf(error)}` };
        }
      });
      if (result.status === 'started') syncHashToRoute();
      return result;
    },

    setAnswer(courseId: string, questionId: string, answer: AnswerValue, kind: AttemptKind = 'exam'): void {
      commit((draft) => {
        const attempt = sessionOf(draft, courseId)[draftField(kind)];
        if (!attempt) return;
        saveAttempt(draft, courseId, {
          ...attempt,
          answers: { ...attempt.answers, [questionId]: answer },
        }, kind);
      });
    },

    toggleFlag(courseId: string, questionId: string, kind: AttemptKind = 'exam'): void {
      commit((draft) => {
        const attempt = sessionOf(draft, courseId)[draftField(kind)];
        if (!attempt) return;
        const flags = attempt.flaggedQuestionIds ?? [];
        const nextFlags = flags.includes(questionId)
          ? flags.filter((flag) => flag !== questionId)
          : [...flags, questionId];
        saveAttempt(draft, courseId, { ...attempt, flaggedQuestionIds: nextFlags }, kind);
      });
    },

    goToPage(courseId: string, pageIndex: number, questionId?: string, kind: AttemptKind = 'exam'): void {
      commit((draft) => {
        const attempt = sessionOf(draft, courseId)[draftField(kind)];
        const pages = attempt?.examSnapshot?.pages;
        if (!attempt || !pages?.length) return;
        const next = Math.min(Math.max(0, pageIndex), pages.length - 1);
        const current = draft.examUi[courseId] ?? freshExamUi();
        draft.examUi[courseId] = { ...current, overviewOpen: false };
        saveAttempt(draft, courseId, {
          ...attempt,
          resumePosition: {
            pageIndex: next,
            ...(questionId && pages[next]?.questionIds.includes(questionId) ? { questionId } : {}),
          },
        }, kind);
      });
    },

    setOverviewOpen(courseId: string, open: boolean): void {
      commit((draft) => {
        const current = draft.examUi[courseId] ?? freshExamUi();
        draft.examUi[courseId] = { ...current, overviewOpen: open };
      });
    },

    setSubmissionOpen(courseId: string, open: boolean): void {
      commit((draft) => {
        const current = draft.examUi[courseId] ?? freshExamUi();
        draft.examUi[courseId] = { ...current, submissionOpen: open };
      });
    },

    addElapsed(courseId: string, seconds: number, attemptId?: string): void {
      commit((draft) => {
        const attempt = sessionOf(draft, courseId).attempt;
        if (!attempt) return;
        if (attemptId !== undefined && (draft.route.name !== 'exam' ||
            draft.route.courseId !== courseId || attempt.id !== attemptId)) return;
        saveAttempt(draft, courseId, {
          ...attempt,
          elapsedSeconds: (attempt.elapsedSeconds ?? 0) + seconds,
        }, 'exam');
      });
    },

    submitCurrent(courseId: string, kind: AttemptKind = 'exam'): SubmitResult {
      const result = commit((draft): SubmitResult => {
        const slot = draftField(kind);
        const attempt = ensureRestored(draft, courseId)[slot];
        if (!attempt) {
          const label = kind === 'practice' ? 'practice round' : 'exam';
          return { status: 'missing', message: `No ${label} is in progress for this course.` };
        }
        try {
          const submitted = service.submitAttempt(attempt, true);
          patchSession(draft, courseId, { [slot]: null, error: null });
          applyRoute(draft, { name: 'results', courseId, attemptId: submitted.id });
          return { status: 'submitted', attempt: submitted };
        } catch (error) {
          const action = kind === 'practice' ? 'finish the practice round' : 'submit the exam';
          return { status: 'error', message: `Could not ${action}: ${messageOf(error)}` };
        }
      });
      if (result.status === 'submitted') syncHashToRoute();
      return result;
    },

    clearCurrentAttempt(courseId: string, kind: AttemptKind = 'exam'): boolean {
      const slot = draftField(kind);
      const attempt = sessionOf(state, courseId)[slot];
      if (!attempt) return false;
      try {
        if (!service.clearCurrentAttempt(courseId, kind, attempt.id)) return false;
      } catch (error) {
        commit((draft) => {
          patchSession(draft, courseId, { error: `The draft could not be cleared: ${messageOf(error)}` });
        });
        return false;
      }
      commit((draft) => {
        patchSession(draft, courseId, { [slot]: null, error: null });
        applyRoute(draft, { name: 'course', courseId });
      });
      syncHashToRoute();
      return true;
    },

    retrySubmitted(courseId: string, attemptId: string, fresh = false): RetryResult {
      const result = commit((draft): RetryResult => {
        const submitted = service.getSubmittedAttempt(courseId, attemptId);
        if (!submitted) {
          return {
            status: 'missing',
            message: 'No submitted attempt with this reference exists for this course.',
          };
        }
        const session = ensureRestored(draft, courseId);
        const kind = isTopicPractice(submitted.examSnapshot) ? 'practice' : 'exam';
        if (kind === 'exam' && session.attempt) {
          return { status: 'blocked', message: blockedMessage(session.attempt) };
        }
        try {
          const retry = service.retryAttempt(submitted, { fresh });
          return { status: 'started', attempt: startAttempt(draft, courseId, retry, kind) };
        } catch (error) {
          return { status: 'error', message: `The retry could not be started: ${messageOf(error)}` };
        }
      });
      if (result.status === 'started') syncHashToRoute();
      return result;
    },

    dismissWarning(courseId: string): void {
      commit((draft) => {
        patchSession(draft, courseId, { warning: null });
      });
    },

    clearError(courseId: string): void {
      commit((draft) => {
        patchSession(draft, courseId, { error: null });
      });
    },

  };
}

/** Binds React to the store; re-renders on every committed state change. */
export function useAppStore(store: AppStore): AppState {
  return useSyncExternalStore(store.subscribe, store.getState, store.getState);
}
