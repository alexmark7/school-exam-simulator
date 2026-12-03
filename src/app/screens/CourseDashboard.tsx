import { useState } from 'react';
import { AppLink } from '../components/AppLink';
import { createDrill, drawableCounts, drillCapacity } from '../../core/exams/draw';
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

const DRILL_SIZES = [5, 10, 20] as const;

/** Question and page counts for an exam card; drawn exams count their blueprint. */
function examShape(course: CourseRegistration, exam: Exam): { questions: number; pages: number; drawn: boolean } {
  if (exam.draw?.kind === 'blueprint') {
    const draw = exam.draw;
    const pages = course.drawBlueprints?.find((entry) => entry.id === draw.blueprintId)?.pages ?? [];
    return { questions: pages.reduce((total, page) => total + page.count, 0), pages: pages.length, drawn: true };
  }
  return {
    questions: exam.pages.reduce((total, page) => total + page.questionIds.length, 0),
    pages: exam.pages.length,
    drawn: false,
  };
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
  const notes = course.notes ?? [];

  const [conflict, setConflict] = useState<string | null>(null);
  const [practiceError, setPracticeError] = useState<string | null>(null);
  const [practiceTopics, setPracticeTopics] = useState<string[]>([]);
  const [practiceNotes, setPracticeNotes] = useState<string[]>([]);
  const [drillSize, setDrillSize] = useState<number>(10);

  const startExam = (exam: Exam): void => {
    const result = store.startExam(courseId, exam);
    if (result.status === 'started') return;
    setConflict(result.message);
  };

  // Only topics and notes with questions are offered, so a drill never starts empty.
  const counts = drawableCounts(
    course.questionBanks.flatMap((bank) => bank.questions),
    course.generators ?? new Map(),
  );
  const practiceTopicList = course.topics.filter((topic) => counts.topics.has(topic.id));
  const notesOf = (topicId: string) =>
    notes.filter((note) => note.topicIds.includes(topicId) && counts.notes.has(note.id));
  const countLabel = (count = 0) => `${count} ${count === 1 ? 'question' : 'questions'}`;

  // A topic with no chosen notes contributes all its notes once any note is chosen.
  const noteIds = practiceNotes.length === 0 ? undefined : [...new Set(
    practiceTopics.flatMap((topicId) => {
      const own = notesOf(topicId).map((note) => note.id);
      const chosen = own.filter((noteId) => practiceNotes.includes(noteId));
      return chosen.length > 0 ? chosen : own;
    }),
  )];
  const available = practiceTopics.length > 0 ? drillCapacity(course, practiceTopics, noteIds) : 0;

  const togglePracticeTopic = (topicId: string): void => {
    if (practiceTopics.includes(topicId)) {
      const dropped = new Set(notesOf(topicId).map((note) => note.id));
      setPracticeNotes((current) => current.filter((noteId) => !dropped.has(noteId)));
      setPracticeTopics((current) => current.filter((topic) => topic !== topicId));
    } else {
      setPracticeTopics((current) => [...current, topicId]);
    }
  };

  /** Choosing a note also chooses its topic, so the drill title and ID name it. */
  const togglePracticeNote = (topicId: string, noteId: string): void => {
    if (practiceNotes.includes(noteId)) {
      setPracticeNotes((current) => current.filter((note) => note !== noteId));
      return;
    }
    setPracticeNotes((current) => [...current, noteId]);
    setPracticeTopics((current) => (current.includes(topicId) ? current : [...current, topicId]));
  };

  const startTopicPractice = (): void => {
    if (practiceTopics.length === 0) {
      setPracticeError('Select at least one topic to practise.');
      return;
    }
    try {
      startExam(createDrill(course, practiceTopics, noteIds, drillSize));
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

      <section className="dashboard-section" aria-labelledby="exams-title">
        <h3 id="exams-title">Exams</h3>
        {exams.length === 0 ? (
          <p className="empty-note">No exams are registered for this course yet.</p>
        ) : (
          <div className="exam-grid">
            {exams.map((exam) => {
              const provenanceLabel = (() => {
                if (exam.draw) return provenanceSummary(['generated']);
                try {
                  return provenanceSummary(
                    resolveExamQuestions(exam, course.questionBanks, course.generators).map(
                      (question) => question.provenance.source,
                    ),
                  );
                } catch {
                  return 'Registered content';
                }
              })();
              const shape = examShape(course, exam);
              const blueprint = course.blueprints.find((entry) => entry.id === exam.blueprintId);
              const metaParts = [
                `${shape.questions} questions`,
                `${shape.pages} ${shape.pages === 1 ? 'page' : 'pages'}`,
              ];
              if (shape.drawn) metaParts.push('new questions each attempt');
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
        {course.topics.length === 0 ? (
          <p className="empty-note">No topics are registered for this course yet.</p>
        ) : practiceTopicList.length === 0 ? (
          <p className="empty-note">No practice questions are available for this course yet.</p>
        ) : (
          <form className="practice-form" onSubmit={(event) => event.preventDefault()}>
            <p className="muted">Each start draws new questions from the chosen topics.</p>
            <fieldset className="topic-fieldset">
              <legend>Select topics</legend>
              <div className="topic-options">
                {practiceTopicList.map((topic) => {
                  const topicNotes = notesOf(topic.id);
                  return (
                    <div key={topic.id} className="topic-entry">
                      <label className="topic-option">
                        <input
                          type="checkbox"
                          aria-label={`Select topic: ${topic.title}`}
                          checked={practiceTopics.includes(topic.id)}
                          onChange={() => togglePracticeTopic(topic.id)}
                        />
                        <span>{topic.title}</span>
                        <span className="topic-count">{countLabel(counts.topics.get(topic.id))}</span>
                      </label>
                      {topicNotes.length > 0 ? (
                        <details className="topic-notes">
                          <summary>Choose notes</summary>
                          <div className="topic-note-options">
                            {topicNotes.map((note) => (
                              <label key={note.id} className="topic-option is-note">
                                <input
                                  type="checkbox"
                                  aria-label={`Select note: ${note.title}`}
                                  checked={practiceNotes.includes(note.id)}
                                  onChange={() => togglePracticeNote(topic.id, note.id)}
                                />
                                <span>{note.title}</span>
                                <span className="topic-count">{countLabel(counts.notes.get(note.id))}</span>
                              </label>
                            ))}
                          </div>
                        </details>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </fieldset>
            <label className="practice-size">
              Questions per drill
              <select value={String(drillSize)} onChange={(event) => setDrillSize(Number(event.target.value))}>
                {DRILL_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
            <div role="status">
              {practiceTopics.length > 0 && available < drillSize ? (
                <p className="muted">
                  {available} of the requested {drillSize} questions are available. This drill will contain {countLabel(available)}.
                </p>
              ) : null}
            </div>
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
