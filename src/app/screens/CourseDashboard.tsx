import { useState } from 'react';
import { AppLink } from '../components/AppLink';
import { courseMenuCopy, examTitlesDa } from '../components/course-menu-copy';
import { Bilingual } from '../../components/questions/answer-controls';
import { createDrill, drawableCounts, drillCapacity } from '../../core/exams/draw';
import type {
  Attempt,
  CourseRegistration,
  Exam,
} from '../../domain/types';
import type { AppStore, CourseSession } from '../state/app-store';
import { formatPoints } from '../state/format';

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

type MenuMessage = { en: string; da: string };

/**
 * One course's dashboard.
 *
 * Shows this course's exams, topics, and progress, with separate resume
 * actions for the exam and practice drafts.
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
  const copy = courseMenuCopy.get(courseId);
  const description = copy?.description ?? course.description;

  const [conflict, setConflict] = useState<MenuMessage | null>(null);
  const [practiceError, setPracticeError] = useState<MenuMessage | null>(null);
  const [practiceTopics, setPracticeTopics] = useState<string[]>([]);
  const [practiceNotes, setPracticeNotes] = useState<string[]>([]);
  const [drillSize, setDrillSize] = useState<number>(10);

  const startExam = (exam: Exam): void => {
    const result = store.startExam(courseId, exam);
    if (result.status === 'started') return;
    setConflict({
      en: result.message,
      da: result.status === 'blocked'
        ? 'Fortsæt og aflever din igangværende prøve, før du starter en ny prøve.'
        : exam.draw?.kind === 'drill' ? 'Øvelsen kunne ikke startes.' : 'Prøven kunne ikke startes.',
    });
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
      setPracticeError({
        en: 'Select at least one topic to practise.',
        da: 'Vælg mindst ét emne at øve dig i.',
      });
      return;
    }
    setPracticeError(null);
    try {
      startExam(createDrill(course, practiceTopics, noteIds, drillSize));
    } catch (error) {
      setPracticeError({ en: messageOf(error), da: 'Øvelsen kunne ikke startes.' });
    }
  };

  return (
    <>
      <header className="screen-header">
        <h2><Bilingual en={course.title} da={copy?.titleDa} /></h2>
        {course.isSynthetic ? (
          <p className="badge is-synthetic">
            <Bilingual en="Synthetic demonstration course" da="Demofag med fiktive opgaver" />
          </p>
        ) : null}
        {description ? <p className="muted"><Bilingual en={description} da={copy?.descriptionDa} /></p> : null}
        <AppLink
          to={{ name: 'landing' }}
          store={store}
          ariaLabel="Back to course selection"
          ariaDescribedBy="course-selection-da"
        >
          <Bilingual en="Back to course selection" da="Tilbage til fagvalg" daId="course-selection-da" />
        </AppLink>
      </header>

      {session.warning ? (
        <div role="alert" className="notice notice-warning">
          <p>{session.warning}</p>
          <button type="button" className="app-button is-quiet" onClick={() => store.dismissWarning(courseId)}>
            <Bilingual en="Dismiss this notice" da="Skjul besked" />
          </button>
        </div>
      ) : null}
      {session.error ? (
        <div role="alert" className="notice notice-error">
          <p>{session.error}</p>
          <button type="button" className="app-button is-quiet" onClick={() => store.clearError(courseId)}>
            <Bilingual en="Clear this notice" da="Skjul besked" />
          </button>
        </div>
      ) : null}
      {conflict ? (
        <div role="alert" className="notice notice-conflict">
          <p><Bilingual {...conflict} /></p>
        </div>
      ) : null}

      {session.attempt ? (
        <section className="current-attempt" aria-label="Current attempt">
          <p>
            <Bilingual
              en={`Exam in progress: ${attemptBannerTitle(session.attempt)}.`}
              da={`Prøve i gang: ${examTitlesDa.get(session.attempt.examId) ?? attemptBannerTitle(session.attempt)}.`}
            />
          </p>
          <p className="muted">
            <Bilingual
              en="Finish this exam before starting another exam. You can practise topics in the meantime."
              da="Aflever denne prøve, før du starter en ny prøve. Du kan øve dig efter emne imens."
            />
          </p>
          <AppLink
            to={{ name: 'exam', courseId }}
            store={store}
            ariaLabel="Resume exam in progress"
            ariaDescribedBy="resume-exam-da"
            className="app-link is-button-link"
          >
            <Bilingual en="Resume exam" da="Fortsæt prøve" daId="resume-exam-da" />
          </AppLink>
        </section>
      ) : null}

      <section className="dashboard-section" aria-labelledby="exams-title">
        <h3 id="exams-title"><Bilingual en="Practice exams" da="Prøveeksamener" /></h3>
        {exams.length === 0 ? (
          <p className="empty-note">
            <Bilingual en="No exams are registered for this course yet." da="Der er endnu ingen prøver i dette fag." />
          </p>
        ) : (
          <div className="exam-grid">
            {exams.map((exam) => {
              const shape = examShape(course, exam);
              const blueprint = course.blueprints.find((entry) => entry.id === exam.blueprintId);
              const metaParts = [
                countLabel(shape.questions),
                `${shape.pages} ${shape.pages === 1 ? 'page' : 'pages'}`,
                shape.drawn ? 'new questions each time' : 'same questions each time',
              ];
              const metaPartsDa = [
                `${shape.questions} spørgsmål`,
                `${shape.pages} ${shape.pages === 1 ? 'side' : 'sider'}`,
                shape.drawn ? 'nye spørgsmål hver gang' : 'samme spørgsmål hver gang',
              ];
              if (blueprint?.durationMinutes !== undefined) {
                metaParts.push(`aim for ${blueprint.durationMinutes} minutes`);
                metaPartsDa.push(`sigt efter ${blueprint.durationMinutes} minutter`);
              }
              return (
                <article key={exam.id} className="exam-card">
                  <h4><Bilingual en={exam.title} da={examTitlesDa.get(exam.id)} /></h4>
                  <p className="exam-meta">
                    <Bilingual en={metaParts.join(' · ')} da={metaPartsDa.join(' · ')} />
                  </p>
                  <button
                    type="button"
                    className="app-button"
                    aria-label={`Start exam: ${exam.title}`}
                    aria-describedby={`${exam.id}-start-da`}
                    onClick={() => startExam(exam)}
                  >
                    <Bilingual en="Start exam" da="Start prøve" daId={`${exam.id}-start-da`} />
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="dashboard-section" aria-labelledby="practice-title">
        <h3 id="practice-title"><Bilingual en="Topic practice" da="Træn efter emne" /></h3>
        {session.practiceAttempt ? (
          <div className="current-attempt">
            <p>
              <Bilingual
                en={`Practice in progress: ${attemptBannerTitle(session.practiceAttempt)}.`}
                da={`Igangværende øvelse: ${attemptBannerTitle(session.practiceAttempt)}.`}
              />
            </p>
            <p className="muted">
              <Bilingual
                en="Starting a new round replaces this practice round."
                da="Hvis du starter en ny øvelse, erstatter den den igangværende."
              />
            </p>
            <AppLink
              to={{ name: 'practice', courseId }}
              store={store}
              ariaLabel="Resume practice"
              ariaDescribedBy="resume-practice-da"
              className="app-link is-button-link"
            >
              <Bilingual en="Resume practice" da="Fortsæt øvelse" daId="resume-practice-da" />
            </AppLink>
          </div>
        ) : null}
        {course.topics.length === 0 ? (
          <p className="empty-note">
            <Bilingual en="No topics are registered for this course yet." da="Der er endnu ingen emner i dette fag." />
          </p>
        ) : practiceTopicList.length === 0 ? (
          <p className="empty-note">
            <Bilingual en="No practice questions are available for this course yet." da="Der er endnu ingen øvespørgsmål i dette fag." />
          </p>
        ) : (
          <form className="practice-form" onSubmit={(event) => event.preventDefault()}>
            <p className="muted">
              <Bilingual
                en="Get new questions from the topics you choose."
                da="Få nye spørgsmål fra de emner, du vælger."
              />
            </p>
            <fieldset className="topic-fieldset" aria-labelledby="topics-legend-en" aria-describedby="topics-legend-da">
              <legend>
                <Bilingual en="Select topics" da="Vælg emner" enId="topics-legend-en" daId="topics-legend-da" />
              </legend>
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
                        <Bilingual
                          className="topic-count"
                          en={countLabel(counts.topics.get(topic.id))}
                          da={`${counts.topics.get(topic.id) ?? 0} spørgsmål`}
                        />
                      </label>
                      {topicNotes.length > 0 ? (
                        <details className="topic-notes">
                          <summary><Bilingual en="Choose notes" da="Vælg noter" /></summary>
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
                                <Bilingual
                                  className="topic-count"
                                  en={countLabel(counts.notes.get(note.id))}
                                  da={`${counts.notes.get(note.id) ?? 0} spørgsmål`}
                                />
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
              <Bilingual en="Questions per drill" da="Spørgsmål pr. øvelse" enId="practice-size-en" daId="practice-size-da" />
              <select
                aria-labelledby="practice-size-en"
                aria-describedby="practice-size-da"
                value={String(drillSize)}
                onChange={(event) => setDrillSize(Number(event.target.value))}
              >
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
                  <Bilingual
                    en={`${available} of the requested ${drillSize} questions are available. This drill will contain ${countLabel(available)}.`}
                    da={`Der er ${available} af de ${drillSize} ønskede spørgsmål. Øvelsen indeholder ${available} spørgsmål.`}
                  />
                </p>
              ) : null}
            </div>
              {practiceError ? (
                <div role="alert" className="notice notice-warning">
                  <p><Bilingual {...practiceError} /></p>
              </div>
            ) : null}
            <button
              type="button"
              className="app-button"
              aria-label={session.practiceAttempt ? 'Start new practice round' : 'Start topic practice'}
              aria-describedby="start-practice-da"
              onClick={startTopicPractice}
            >
              <Bilingual
                en={session.practiceAttempt ? 'Start new practice round' : 'Start topic practice'}
                da={session.practiceAttempt ? 'Start ny øvelse' : 'Start emneøvelse'}
                daId="start-practice-da"
              />
            </button>
          </form>
        )}
      </section>

      <section className="dashboard-section" aria-labelledby="progress-title">
        <h3 id="progress-title"><Bilingual en="Course progress" da="Dine resultater" /></h3>
        <ul className="progress-lines">
          {exams.length === 0 ? (
            <li><Bilingual en="No exams yet." da="Endnu ingen prøver." /></li>
          ) : (
            exams.map((exam) => {
              const forExam = summaries.filter(
                (summary) => summary.examId === exam.id && (summary.examVersion ?? 1) === exam.version,
              );
              const titleDa = examTitlesDa.get(exam.id) ?? exam.title;
              if (forExam.length === 0) {
                return (
                  <li key={exam.id}>
                    <Bilingual en={`${exam.title} — no attempts yet`} da={`${titleDa} — ingen forsøg endnu`} />
                  </li>
                );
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
                  <Bilingual
                    en={`${exam.title} — best ${formatPoints(best.points)} of ${formatPoints(best.maxPoints)} points across ${forExam.length} ${forExam.length === 1 ? 'attempt' : 'attempts'}`}
                    da={`${titleDa} — bedste resultat: ${formatPoints(best.points)} af ${formatPoints(best.maxPoints)} point (${forExam.length} forsøg)`}
                  />
                </li>
              );
            })
          )}
          {session.attempt ? (
            <li>
              <Bilingual
                en={`An attempt is in progress for ${attemptBannerTitle(session.attempt)}.`}
                da={`Et forsøg er i gang: ${examTitlesDa.get(session.attempt.examId) ?? attemptBannerTitle(session.attempt)}.`}
              />
            </li>
          ) : null}
        </ul>
      </section>

      <section className="dashboard-section" aria-labelledby="history-title">
        <h3 id="history-title"><Bilingual en="Past attempts" da="Tidligere forsøg" /></h3>
        <p>
          <Bilingual
            en={summaries.length === 0
              ? 'No submitted attempts yet.'
              : `${summaries.length} submitted ${summaries.length === 1 ? 'attempt' : 'attempts'}`}
            da={summaries.length === 0
              ? 'Ingen afleverede forsøg endnu.'
              : `${summaries.length} ${summaries.length === 1 ? 'afleveret forsøg' : 'afleverede forsøg'}`}
          />
        </p>
        <AppLink
          to={{ name: 'history', courseId }}
          store={store}
          ariaLabel="View attempt history"
          ariaDescribedBy="attempt-history-da"
          className="app-link is-button-link"
        >
          <Bilingual en="View attempt history" da="Se tidligere forsøg" daId="attempt-history-da" />
        </AppLink>
      </section>
    </>
  );
}
