import { AppLink } from './AppLink';
import type { AttemptSummary } from '../../core/attempts/attempt-service';
import type { CourseRegistration } from '../../domain/types';
import type { AppStore } from '../state/app-store';
import { formatPoints } from '../state/format';

/** The best summary by score, newest first on ties. */
function bestSummary(summaries: AttemptSummary[]): AttemptSummary {
  return summaries.reduce((best, candidate) => {
    const bestRatio = best.maxPoints > 0 ? best.points / best.maxPoints : 0;
    const candidateRatio = candidate.maxPoints > 0 ? candidate.points / candidate.maxPoints : 0;
    if (candidateRatio > bestRatio) return candidate;
    if (candidateRatio < bestRatio) return best;
    return (candidate.submittedAt ?? -Infinity) > (best.submittedAt ?? -Infinity) ? candidate : best;
  });
}

/**
 * The landing screen's course list.
 *
 * Every course card names its exams and topics and its honest progress line;
 * synthetic courses are marked so they can never read as authentic exams.
 */
export function CourseSelector({
  courses,
  store,
  summariesFor,
}: {
  courses: CourseRegistration[];
  store: AppStore;
  summariesFor: (courseId: string) => AttemptSummary[];
}) {
  return (
    <div className="course-grid">
      {courses.map((course) => {
        const summaries = summariesFor(course.id);
        const progressLine =
          summaries.length === 0
            ? 'No attempts yet'
            : (() => {
                const best = bestSummary(summaries);
                const attemptWord = summaries.length === 1 ? 'attempt' : 'attempts';
                return `${summaries.length} submitted ${attemptWord} · best ${formatPoints(best.points)} of ${formatPoints(best.maxPoints)} points`;
              })();
        return (
          <article key={course.id} className="course-card">
            <h3>{course.title}</h3>
            {course.isSynthetic ? (
              <p className="badge is-synthetic">Synthetic demonstration course</p>
            ) : null}
            {course.description ? <p className="muted course-description">{course.description}</p> : null}
            <p className="course-meta">
              {course.topics.length} {course.topics.length === 1 ? 'topic' : 'topics'} ·{' '}
              {course.exams.length} {course.exams.length === 1 ? 'exam' : 'exams'}
            </p>
            <p className="course-progress">{progressLine}</p>
            <AppLink
              to={{ name: 'course', courseId: course.id }}
              store={store}
              ariaLabel={`Open course: ${course.title}`}
              className="app-link is-button-link"
            >
              Open course
            </AppLink>
          </article>
        );
      })}
    </div>
  );
}
