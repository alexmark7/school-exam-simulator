import { CourseSelector } from '../components/CourseSelector';
import type { AppStore, AppState } from '../state/app-store';
import { Bilingual } from '../../components/questions/answer-controls';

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
        <h1><Bilingual en="School Exam Simulator" da="Eksamenssimulator" /></h1>
        <p className="intro">
          <Bilingual en="Choose a course" da="Vælg et fag" />
        </p>
      </header>

      {courses.length === 0 ? (
        <section className="registry-panel" aria-labelledby="empty-registry-title">
          <div>
            <h2 id="empty-registry-title">
              <Bilingual en="No courses are registered yet." da="Der er endnu ingen fag." />
            </h2>
          </div>
        </section>
      ) : (
        <>
          {totalAttempts > 0 ? (
            <p className="overall-progress">
              <Bilingual
                en={`${totalAttempts} submitted ${totalAttempts === 1 ? 'attempt' : 'attempts'} in total`}
                da={`${totalAttempts} ${totalAttempts === 1 ? 'afleveret forsøg' : 'afleverede forsøg'} i alt`}
              />
            </p>
          ) : null}
          <CourseSelector
            courses={courses}
            store={store}
            summariesFor={(courseId) => store.courseSummaries(courseId)}
          />
        </>
      )}
    </>
  );
}
