import { createAppStore } from './state/app-store';
import { AppRouter } from './routes/AppRouter';
import { getCourse, listCourses, registerCourse } from '../domain/course-registry';
import { createAttemptService } from '../core/attempts/attempt-service';

/**
 * The application composition root.
 *
 * One store is created per browser page load, wired the way the whole app is
 * wired: the attempt service resolves course registrations through the
 * registry's `getCourse`, the store consumes that service, and every screen
 * renders through the router. Registered course data - including the seeded
 * generated mock - is the data attempts are pinned to; the app never
 * regenerates or swaps seeds at runtime.
 */
const store = createAppStore({
  service: createAttemptService({ getRegistration: getCourse }),
  listCourses,
  getCourse,
  registerCourse,
  initialHash: typeof window === 'undefined' ? '#/' : window.location.hash,
});

export function App() {
  return <AppRouter store={store} />;
}
