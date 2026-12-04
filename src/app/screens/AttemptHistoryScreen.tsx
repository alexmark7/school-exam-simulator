import { AppLink } from '../components/AppLink';
import type { CourseRegistration } from '../../domain/types';
import type { AppStore, CourseSession } from '../state/app-store';
import { formatClock, formatPoints, formatTimestamp } from '../state/format';

/**
 * One course's submitted-attempt history.
 *
 * Rows come from the attempt service's summaries; each result reopens through
 * `getSubmittedAttempt` on the results route, so what is listed is exactly
 * what can be reviewed. The restore warning, when storage had to be
 * recovered, is surfaced here rather than hidden behind an empty list.
 */
export function AttemptHistoryScreen({
  store,
  course,
  session,
}: {
  store: AppStore;
  course: CourseRegistration;
  session: CourseSession;
}) {
  const courseId = course.id;
  const summaries = store.courseSummaries(courseId);

  return (
    <>
      <header className="screen-header">
        <p className="eyebrow">
          <AppLink to={{ name: 'course', courseId }} store={store}>
            {course.title}
          </AppLink>
        </p>
        <h2>Attempt history</h2>
        <p className="muted">
          Completed exams and practice rounds, newest first. Each result keeps the questions you answered.
        </p>
        <AppLink to={{ name: 'landing' }} store={store}>
          Back to course selection
        </AppLink>
      </header>

      {session.warning ? (
        <div role="alert" className="notice notice-warning">
          <p>{session.warning}</p>
          <button
            type="button"
            className="app-button is-quiet"
            onClick={() => store.dismissWarning(courseId)}
          >
            Dismiss this notice
          </button>
        </div>
      ) : null}

      {summaries.length === 0 ? (
        <p className="empty-note">
          No submitted attempts yet for this course. Finish an exam or practice round to see it here.
        </p>
      ) : (
        <ol className="history-list">
          {summaries.map((summary) => {
            const examTitle = summary.examTitle || 'Submitted attempt';
            return (
              <li key={summary.attemptId} className="history-row">
                <h3>{examTitle}</h3>
                <p className="history-meta">
                  <span>
                    {formatPoints(summary.points)} of {formatPoints(summary.maxPoints)} points
                  </span>
                  {summary.submittedAt !== undefined ? (
                    <span>Submitted {formatTimestamp(summary.submittedAt)}</span>
                  ) : null}
                  {summary.elapsedSeconds !== undefined ? (
                    <span>Time used {formatClock(summary.elapsedSeconds)}</span>
                  ) : null}
                </p>
                <AppLink
                  to={{ name: 'results', courseId, attemptId: summary.attemptId }}
                  store={store}
                  ariaLabel={`Open result: ${examTitle}`}
                  className="app-link is-button-link"
                >
                  Open result
                </AppLink>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
