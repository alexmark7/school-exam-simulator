import { useState } from 'react';
import { AppLink } from '../components/AppLink';
import { selectTopicPractice } from '../../core/exams/topic-practice';
import { resolveExamQuestions } from '../../core/exams/exam-selection';
import type {
  Attempt,
  CourseRegistration,
  Exam,
  ProvenanceSource,
} from '../../domain/types';
import type { AppStore, CourseSession } from '../state/app-store';
import { formatPoints } from '../state/format';

/** One provenance tally turned into an honest card label. */
function provenanceSummary(sources: ProvenanceSource[]): string {
  const unique = [...new Set(sources)];
  if (unique.length <= 1) {
    const only = unique[0] ?? 'reconstructed';
    if (only === 'reconstructed') return 'Reconstructed content';
    if (only === 'repaired') return 'Repaired content';
    return 'Generated practice content';
  }
  if (unique.includes('generated')) return 'Mixed content';
  return 'Reconstructed with repairs';
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** Exams in the course's declared order, with any unlisted exams appended. */
function orderedExams(course: CourseRegistration): Exam[] {
  const byId = new Map(course.exams.map((exam) => [exam.id, exam]));
  const ordered: Exam[] = [];
  (course.examIds ?? []).forEach((examId) => {
    const exam = byId.get(examId);
    if (exam) {
      ordered.push(exam);
      byId.delete(examId);
    }
  });
  return [...ordered, ...byId.values()];
}

function attemptBannerTitle(attempt: Attempt): string {
  return attempt.examSnapshot?.title ?? attempt.examId;
}

/**
 * One course's dashboard.
 *
 * Shows only this course's exams, topics, progress, and current attempt; the
 * one-current-attempt policy is explained in place, with resume offered
 * rather than a silent overwrite. Every empty or missing state is honest.
 */
export function CourseDashboard({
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
  const assessments = orderedExams(course);
  const exams = assessments.filter((exam) => !exam.practiceOnly);
  const drills = assessments.filter((exam) => exam.practiceOnly);
  const practiceSources = drills.length > 0 ? drills : exams;

  const [conflict, setConflict] = useState<string | null>(null);
  const [practiceError, setPracticeError] = useState<string | null>(null);
  const [practiceExamId, setPracticeExamId] = useState<string>(practiceSources[0]?.id ?? '');
  const [practiceTopics, setPracticeTopics] = useState<string[]>([]);

  const startExam = (exam: Exam): void => {
    const result = store.startExam(courseId, exam);
    if (result.status === 'started') return;
    setConflict(result.message);
  };

  const togglePracticeTopic = (topicId: string): void => {
    setPracticeTopics((current) =>
      current.includes(topicId)
        ? current.filter((topic) => topic !== topicId)
        : [...current, topicId],
    );
  };

  const startTopicPractice = (): void => {
    const sourceExam = practiceSources.find((exam) => exam.id === practiceExamId) ?? practiceSources[0];
    if (!sourceExam) {
      setPracticeError('Topic practice needs a registered exam for this course.');
      return;
    }
    if (practiceTopics.length === 0) {
      setPracticeError('Select at least one topic to practise.');
      return;
    }
    try {
      const practiceExam = selectTopicPractice(sourceExam, practiceTopics, course.questionBanks);
      const result = store.startExam(courseId, practiceExam);
      if (result.status === 'started') return;
      setConflict(result.message);
    } catch (error) {
      setPracticeError(messageOf(error));
    }
  };

  return (
    <>
      <header className="screen-header">
        <p className="eyebrow">Course</p>
        <h2>{course.title}</h2>
        {course.isSynthetic ? (
          <p className="badge is-synthetic">Synthetic demonstration course</p>
        ) : null}
        {course.description ? <p className="muted">{course.description}</p> : null}
        <AppLink to={{ name: 'landing' }} store={store}>
          Back to course selection
        </AppLink>
      </header>

      {session.warning ? (
        <div role="alert" className="notice notice-warning">
          <p>{session.warning}</p>
          <button type="button" className="app-button is-quiet" onClick={() => store.dismissWarning(courseId)}>
            Dismiss this notice
          </button>
        </div>
      ) : null}
      {session.error ? (
        <div role="alert" className="notice notice-error">
          <p>{session.error}</p>
          <button type="button" className="app-button is-quiet" onClick={() => store.clearError(courseId)}>
            Clear this notice
          </button>
        </div>
      ) : null}
      {conflict ? (
        <div role="alert" className="notice notice-conflict">
          <p>{conflict}</p>
        </div>
      ) : null}

      {session.attempt ? (
        <section className="current-attempt" aria-label="Current attempt">
          <p>
            Exam in progress: {attemptBannerTitle(session.attempt)}.
          </p>
          <p className="muted">
            One exam at a time per course: resume and submit this attempt before starting another.
          </p>
          <AppLink
            to={{ name: 'exam', courseId }}
            store={store}
            ariaLabel="Resume exam in progress"
            className="app-link is-button-link"
          >
            Resume exam
          </AppLink>
        </section>
      ) : null}

      {courseId === 'pro1' ? (
        <section className="dashboard-section" aria-labelledby="oral-title">
          <h3 id="oral-title"><span lang="da">Mundtlig PRO1</span> / Oral practice</h3>
          <p className="muted">Three Danish-first UML and live coding cases, with English prompts and Java starter files.</p>
          <AppLink to={{ name: 'oral', courseId }} store={store} className="app-link is-button-link">
            <span lang="da">Start Mundtlig PRO1</span> / Start oral practice
          </AppLink>
        </section>
      ) : null}

      <section className="dashboard-section" aria-labelledby="exams-title">
        <h3 id="exams-title">Exams</h3>
        {exams.length === 0 ? (
          <p className="empty-note">No exams are registered for this course yet.</p>
        ) : (
          <div className="exam-grid">
            {exams.map((exam) => {
              const provenanceLabel = (() => {
                try {
                  return provenanceSummary(
                    resolveExamQuestions(exam, course.questionBanks).map(
                      (question) => question.provenance.source,
                    ),
                  );
                } catch {
                  return 'Registered content';
                }
              })();
              const questionCount = exam.pages.reduce(
                (total, page) => total + page.questionIds.length,
                0,
              );
              const blueprint = course.blueprints.find((entry) => entry.id === exam.blueprintId);
              const metaParts = [
                `${questionCount} questions`,
                `${exam.pages.length} ${exam.pages.length === 1 ? 'page' : 'pages'}`,
              ];
              if (blueprint?.durationMinutes !== undefined) {
                metaParts.push(`${blueprint.durationMinutes}-minute practice target`);
              }
              return (
                <article key={exam.id} className="exam-card">
                  <h4>{exam.title}</h4>
                  <p className="provenance-label">{provenanceLabel}</p>
                  <p className="exam-meta">{metaParts.join(' · ')}</p>
                  <button
                    type="button"
                    className="app-button"
                    aria-label={`Start exam: ${exam.title}`}
                    onClick={() => startExam(exam)}
                  >
                    Start exam
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="dashboard-section" aria-labelledby="practice-title">
        <h3 id="practice-title">Topic practice</h3>
        {course.topics.length === 0 && practiceSources.length === 0 ? (
          <>
            <p className="empty-note">No topics are registered for this course yet.</p>
            <p className="empty-note">Topic practice also needs a registered exam for this course.</p>
          </>
        ) : course.topics.length === 0 ? (
          <p className="empty-note">No topics are registered for this course yet.</p>
        ) : practiceSources.length === 0 ? (
          <p className="empty-note">Topic practice needs a registered exam for this course.</p>
        ) : (
          <form className="practice-form" onSubmit={(event) => event.preventDefault()}>
            {practiceSources.length > 1 ? (
              <label className="practice-source">
                Practice source exam
                <select
                  value={practiceExamId}
                  onChange={(event) => setPracticeExamId(event.target.value)}
                >
                  {practiceSources.map((exam) => (
                    <option key={exam.id} value={exam.id}>
                      {exam.title}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <fieldset className="topic-fieldset">
              <legend>Select topics</legend>
              <div className="topic-options">
                {course.topics.map((topic) => (
                  <label key={topic.id} className="topic-option">
                    <input
                      type="checkbox"
                      aria-label={`Select topic: ${topic.title}`}
                      checked={practiceTopics.includes(topic.id)}
                      onChange={() => togglePracticeTopic(topic.id)}
                    />
                    <span>{topic.title}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {practiceError ? (
              <div role="alert" className="notice notice-warning">
                <p>{practiceError}</p>
              </div>
            ) : null}
            <button
              type="button"
              className="app-button"
              aria-label="Start topic practice"
              onClick={startTopicPractice}
            >
              Start topic practice
            </button>
          </form>
        )}
      </section>

      <section className="dashboard-section" aria-labelledby="progress-title">
        <h3 id="progress-title">Course progress</h3>
        <ul className="progress-lines">
          {exams.length === 0 ? (
            <li>No progress to show yet: this course has no registered exams.</li>
          ) : (
            exams.map((exam) => {
              const forExam = summaries.filter(
                (summary) => summary.examId === exam.id && (summary.examVersion ?? 1) === exam.version,
              );
              if (forExam.length === 0) {
                return <li key={exam.id}>{exam.title} — no attempts yet</li>;
              }
              let best = forExam[0];
              forExam.forEach((summary) => {
                const bestRatio = best.maxPoints > 0 ? best.points / best.maxPoints : 0;
                const ratio = summary.maxPoints > 0 ? summary.points / summary.maxPoints : 0;
                const newer =
                  (summary.submittedAt ?? -Infinity) > (best.submittedAt ?? -Infinity);
                if (ratio > bestRatio || (ratio === bestRatio && newer)) best = summary;
              });
              return (
                <li key={exam.id}>
                  {exam.title} — best {formatPoints(best.points)} of {formatPoints(best.maxPoints)}{' '}
                  points across {forExam.length} {forExam.length === 1 ? 'attempt' : 'attempts'}
                </li>
              );
            })
          )}
          {session.attempt ? (
            <li>An attempt is in progress for {attemptBannerTitle(session.attempt)}.</li>
          ) : null}
        </ul>
      </section>

      <section className="dashboard-section" aria-labelledby="history-title">
        <h3 id="history-title">Past attempts</h3>
        <p>
          {summaries.length === 0
            ? 'No submitted attempts yet.'
            : `${summaries.length} submitted ${summaries.length === 1 ? 'attempt' : 'attempts'}`}
        </p>
        <AppLink
          to={{ name: 'history', courseId }}
          store={store}
          ariaLabel="View attempt history"
          className="app-link is-button-link"
        >
          View attempt history
        </AppLink>
      </section>
    </>
  );
}
