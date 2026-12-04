import { useEffect } from 'react';
import { useAppStore, type AppStore } from '../state/app-store';
import { AppLink } from '../components/AppLink';
import { LandingScreen } from '../screens/LandingScreen';
import { CourseDashboard } from '../screens/CourseDashboard';
import { ExamScreen } from '../screens/ExamScreen';
import { ResultsScreen } from '../screens/ResultsScreen';
import { AttemptHistoryScreen } from '../screens/AttemptHistoryScreen';

/**
 * The hash router.
 *
 * Fragments carry every route (`#/course/web1/exam`), so deep links work under
 * any base path - local dev, `/`, or `/school-exam-simulator/` - without a
 * router dependency or server rewrites. The window is the only global the
 * router touches: it listens to `hashchange` for external navigation (back
 * button, edited URLs) and screens navigate through the store, which writes
 * the fragment back.
 */
export function AppRouter({ store }: { store: AppStore }) {
  const state = useAppStore(store);

  useEffect(() => {
    store.syncRoute(window.location.hash);
    return undefined;
  }, [store]);

  useEffect(() => {
    const handleHashChange = () => store.syncRoute(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [store]);

  const { route } = state;

  if (route.name === 'landing') {
    return (
      <main className="app-shell">
        <LandingScreen store={store} state={state} />
      </main>
    );
  }
  if (route.name === 'unknown') {
    return (
      <main className="app-shell">
        <header className="screen-header">
          <p className="eyebrow">Navigation</p>
          <h2>Page not found</h2>
          <p className="muted">This address does not match a screen in the app.</p>
          <AppLink to={{ name: 'landing' }} store={store}>
            Back to course selection
          </AppLink>
        </header>
      </main>
    );
  }

  const course = state.courses.find((entry) => entry.id === route.courseId);
  if (!course) {
    return (
      <main className="app-shell">
        <header className="screen-header">
          <p className="eyebrow">Course registry</p>
          <h2>Course not found</h2>
          <p className="muted">
            No course with this reference is registered in this browser session.
          </p>
          <AppLink to={{ name: 'landing' }} store={store}>
            Back to course selection
          </AppLink>
        </header>
      </main>
    );
  }

  // The route was committed together with the course's restored session, so a
  // missing session here would be a programming error; render nothing rather
  // than a half-state.
  const session = state.sessions[course.id];
  if (!session) return null;

  const pending = store.pendingSave(course.id);
  const saveNotice = pending ? (
    <div role="alert" className="notice notice-warning">
      <p>
        {pending.conflict
          ? 'Changes are only in this tab. The saved record changed elsewhere, so this tab could not replace it.'
          : 'Changes are only in this tab because the browser couldn’t save them.'}
        {' Reloading or closing this tab may lose them.'}
      </p>
      <button type="button" className="app-button is-quiet" onClick={pending.retry}>
        Retry save
      </button>
    </div>
  ) : null;

  if (route.name === 'course') {
    return (
      <main className="app-shell">
        {saveNotice}
        <CourseDashboard
          key={course.id}
          store={store}
          course={course}
          session={session}
        />
      </main>
    );
  }
  if (route.name === 'history') {
    return (
      <main className="app-shell">
        {saveNotice}
        <AttemptHistoryScreen key={course.id} store={store} course={course} session={session} />
      </main>
    );
  }
  if (route.name === 'exam' || route.name === 'practice') {
    const attempt = route.name === 'practice' ? session.practiceAttempt : session.attempt;
    return (
      <main className="app-shell">
        {saveNotice}
        <ExamScreen
          key={`${course.id}:${route.name}:${attempt?.id ?? ''}`}
          store={store}
          state={state}
          course={course}
          session={session}
          kind={route.name}
        />
      </main>
    );
  }

  return (
    <main className="app-shell">
      {saveNotice}
      <ResultsScreen
        key={course.id}
        store={store}
        course={course}
        session={session}
        attemptId={route.attemptId}
      />
    </main>
  );
}
