import { AppLink } from './AppLink';
import { courseMenuCopy } from './course-menu-copy';
import { Bilingual } from '../../components/questions/answer-controls';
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
 * Each card offers a short overview and progress for one course.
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
        const best = summaries.length === 0 ? undefined : bestSummary(summaries);
        const copy = courseMenuCopy.get(course.id);
        const description = copy?.description ?? course.description;
        return (
          <article key={course.id} className="course-card">
            <h2><Bilingual en={course.title} da={copy?.titleDa} /></h2>
            {course.isSynthetic ? (
              <p className="badge is-synthetic">
                <Bilingual en="Synthetic demonstration course" da="Demofag med fiktive opgaver" />
              </p>
            ) : null}
            {description ? (
              <p className="muted course-description">
                <Bilingual en={description} da={copy?.descriptionDa} />
              </p>
            ) : null}
            <p className="course-meta">
              <Bilingual
                en={`${course.topics.length} ${course.topics.length === 1 ? 'topic' : 'topics'}`}
                da={`${course.topics.length} ${course.topics.length === 1 ? 'emne' : 'emner'}`}
              />
            </p>
            {best !== undefined ? (
              <p className="course-progress">
                <Bilingual
                  en={`${summaries.length} submitted ${summaries.length === 1 ? 'attempt' : 'attempts'} · best: ${formatPoints(best.points)} of ${formatPoints(best.maxPoints)} points`}
                  da={`${summaries.length} ${summaries.length === 1 ? 'afleveret forsøg' : 'afleverede forsøg'} · bedste resultat: ${formatPoints(best.points)} af ${formatPoints(best.maxPoints)} point`}
                />
              </p>
            ) : null}
            <AppLink
              to={{ name: 'course', courseId: course.id }}
              store={store}
              ariaLabel={`Open course: ${course.title}`}
              ariaDescribedBy={`${course.id}-open-da`}
              className="app-link is-button-link"
            >
              <Bilingual en="Open course" da="Åbn fag" daId={`${course.id}-open-da`} />
            </AppLink>
          </article>
        );
      })}
    </div>
  );
}
