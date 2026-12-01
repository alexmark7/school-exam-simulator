import { CourseSelector } from '../components/CourseSelector';
import { AppLink } from '../components/AppLink';
import type { AppStore, AppState } from '../state/app-store';

/**
 * The course-first landing screen: pick a course before anything else.
 * An empty registry is shown honestly, never as a broken shell.
 */
export function LandingScreen({ store, state }: { store: AppStore; state: AppState }) {
  const courses = state.courses;
  const totalAttempts = courses.reduce(
    (total, course) => total + store.courseSummaries(course.id).length,
    0,
  );

  return (
    <>
      <header className="app-header">
        <p className="eyebrow">Local-first practice</p>
        <h1>School Exam Simulator</h1>
        <p className="intro">
          Practise course exams, review your progress, and import validated course material in your
          browser.
        </p>
      </header>

      {courses.length === 0 ? (
        <section className="registry-panel" aria-labelledby="empty-registry-title">
          <div>
            <p className="eyebrow">Course registry</p>
            <h2 id="empty-registry-title">No courses are registered yet.</h2>
            <p className="muted">
              Add a course import to begin. Your imported material stays in this browser session.
            </p>
          </div>
        </section>
      ) : (
        <>
          {totalAttempts > 0 ? (
            <p className="overall-progress">
              {totalAttempts} submitted {totalAttempts === 1 ? 'attempt' : 'attempts'} across all
              registered courses.
            </p>
          ) : null}
          <CourseSelector
            courses={courses}
            store={store}
            summariesFor={(courseId) => store.courseSummaries(courseId)}
          />
        </>
      )}

      <p className="landing-actions">
        <AppLink to={{ name: 'import' }} store={store} className="app-link is-button-link">
          Import a course
        </AppLink>
      </p>
    </>
  );
}
