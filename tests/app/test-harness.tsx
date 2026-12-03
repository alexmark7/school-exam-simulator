import { render } from '@testing-library/react';
import type { CourseRegistration } from '../../src/domain/types';
import { listCourses } from '../../src/domain/course-registry';
import {
  createAttemptService,
  type AttemptService,
} from '../../src/core/attempts/attempt-service';
import {
  createMemoryAttemptStore,
  type AttemptStore,
} from '../../src/core/attempts/storage';
import { createAppStore, type AppStore } from '../../src/app/state/app-store';
import { AppRouter } from '../../src/app/routes/AppRouter';
import { registerDemoCourses } from '../helpers/demo-courses';

registerDemoCourses();

/**
 * Shared app-test harness.
 *
 * Each test builds its own store over an in-memory attempt store, exactly the
 * way `App.tsx` wires the production app: the attempt service resolves
 * registrations through `getCourse`, the app store consumes the service, and
 * screens render through `AppRouter` with real hash routes. Tests that need to
 * simulate a page refresh create a second harness over the same attempt store.
 */

export interface AppHarness {
  store: AppStore;
  attemptStore: AttemptStore;
  service: AttemptService;
  courses: CourseRegistration[];
}

export interface HarnessOptions {
  /** Course registrations the store can see; defaults to the real registry. */
  courses?: CourseRegistration[];
  /** Attempt persistence shared across harnesses to simulate refreshes. */
  attemptStore?: AttemptStore;
  /** The hash the app boots from; defaults to the landing route. */
  hash?: string;
}

export function createAppHarness(options: HarnessOptions = {}): AppHarness {
  const courses = options.courses ?? listCourses();
  const attemptStore = options.attemptStore ?? createMemoryAttemptStore();
  window.location.hash = options.hash ?? '#/';

  let counter = 0;
  const service = createAttemptService({
    getRegistration: (courseId) => courses.find((candidate) => candidate.id === courseId),
    store: attemptStore,
    now: () => 1_700_000_000_000 + (counter += 1) * 1000,
    newAttemptId: () => `attempt-${(counter += 1)}`,
  });
  const store = createAppStore({
    service,
    listCourses: () => courses,
    getCourse: (courseId) => courses.find((candidate) => candidate.id === courseId),
    initialHash: window.location.hash,
  });
  return { store, attemptStore, service, courses };
}

/** Renders the full application against a harness store. */
export function renderApp(store: AppStore): ReturnType<typeof render> {
  return render(<AppRouter store={store} />);
}
