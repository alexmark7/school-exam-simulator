import { AppLink } from '../components/AppLink';
import type { AppStore, AppState } from '../state/app-store';

/**
 * The import entry point.
 *
 * Task 6 owns the route placement; the actual file reading and validation
 * report land in the follow-up release, and this screen says so instead of
 * offering a dead control.
 */
export function ImportScreen({ store, state }: { store: AppStore; state: AppState }) {
  const count = state.courses.length;
  return (
    <>
      <header className="screen-header">
        <p className="eyebrow">Course registry</p>
        <h2>Import a course</h2>
        <p className="muted">
          Importing and validating a course bundle will be added in a follow-up release. This screen
          will let you choose a course bundle file, see its validation report, and register it for
          this browser session.
        </p>
        <p className="muted">
          {count} {count === 1 ? 'course is' : 'courses are'} currently registered in this browser
          session.
        </p>
        <AppLink to={{ name: 'landing' }} store={store}>
          Back to course selection
        </AppLink>
      </header>
    </>
  );
}
