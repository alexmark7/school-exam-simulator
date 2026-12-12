import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ExamHeader } from '../components/ExamHeader';
import { PageNavigator } from '../components/PageNavigator';
import { QuestionStatus } from '../components/QuestionStatus';
import { SubmissionDialog, type SubmissionEntry } from '../components/SubmissionDialog';
import { AppLink } from '../components/AppLink';
import { QuestionRenderer } from '../../components/questions/QuestionRenderer';
import { MaterialView } from '../../components/questions/CodeBlock';
import { resolveExamPages, resolveExamQuestions } from '../../core/exams/exam-selection';
import type { AttemptKind } from '../../core/attempts/attempt-service';
import type { AnswerValue, CourseRegistration, Question } from '../../domain/types';
import type { AppStore, AppState, CourseSession, ExamUiState } from '../state/app-store';
import { answerProgress, emptyAnswerFor, type AnswerProgress } from '../state/answer-status';
import { ExamOverview, type OverviewPage } from './ExamOverview';
import '../components/exam-navigation.css';

const freshExamUi = (): ExamUiState => ({
  overviewOpen: false,
  submissionOpen: false,
});

const questionElementId = (questionId: string): string => `exam-question-${questionId}`;

function showQuestion(questionId: string): boolean {
  const question = document.getElementById(questionElementId(questionId));
  if (!question) return false;
  question.focus({ preventScroll: true });
  question.scrollIntoView?.({ block: 'start' });
  return true;
}

interface PageQuestionView {
  question: Question;
  localNumber: number;
  progress: AnswerProgress;
  flagged: boolean;
  answer: AnswerValue;
}

/** Builds one page's view models: page-local numbering and stored state. */
function pageQuestions(
  questionIds: readonly string[],
  byId: Map<string, Question>,
  answers: Record<string, AnswerValue>,
  flags: readonly string[],
): PageQuestionView[] {
  return questionIds.map((questionId, index) => {
    const question = byId.get(questionId);
    if (!question) throw new Error(`Question ${questionId} is missing from the course banks.`);
    const answer = answers[questionId] ?? emptyAnswerFor(question);
    return {
      question,
      localNumber: index + 1,
      progress: answerProgress(question, answer),
      flagged: flags.includes(questionId),
      answer,
    };
  });
}

/**
 * The running exam screen.
 *
 * Everything the learner sees comes from the attempt's immutable exam
 * snapshot: page materials, page-local numbering, and the questions rendered
 * through the shared registry in strict exam mode, so no feedback or answer
 * key can appear before submission. Every answer, flag, and page change is
 * saved immediately; elapsed time ticks while the screen is open.
 */
export function ExamScreen({
  store,
  state,
  course,
  session,
  kind,
}: {
  store: AppStore;
  state: AppState;
  course: CourseRegistration;
  session: CourseSession;
  kind: AttemptKind;
}) {
  const courseId = course.id;
  const practice = kind === 'practice';
  const attempt = practice ? session.practiceAttempt : session.attempt;
  const snapshot = attempt?.examSnapshot;
  const attemptId = attempt?.id;
  const pageCount = snapshot?.pages.length ?? 0;
  const savedPageIndex = attempt?.resumePosition?.pageIndex ?? 0;
  const pageIndex = savedPageIndex < pageCount ? savedPageIndex : 0;
  const questionId = attempt?.resumePosition?.questionId;
  const examRef = useRef<HTMLDivElement>(null);
  const pageHeadingRef = useRef<HTMLHeadingElement>(null);
  const keyboardPageChange = useRef(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const questions = useMemo(() => {
    if (!snapshot) return null;
    try {
      return resolveExamQuestions(snapshot, course.questionBanks, course.generators);
    } catch {
      return null;
    }
  }, [snapshot, course.questionBanks, course.generators]);

  const pages = useMemo(() => {
    if (!snapshot) return null;
    try {
      return resolveExamPages(snapshot, course.generators);
    } catch {
      return null;
    }
  }, [snapshot, course.generators]);

  useEffect(() => {
    if (attemptId === undefined || practice) return;
    const timer = window.setInterval(() => store.addElapsed(courseId, 1, attemptId), 1000);
    return () => window.clearInterval(timer);
  }, [store, courseId, attemptId, practice]);

  useLayoutEffect(() => {
    if (!questionId || !showQuestion(questionId)) {
      examRef.current?.scrollIntoView?.({ block: 'start' });
      if (keyboardPageChange.current) pageHeadingRef.current?.focus();
    }
    keyboardPageChange.current = false;
  }, [attemptId, pageIndex, questionId]);

  useEffect(() => {
    const rememberVisibleQuestion = (): void => {
      if (!examRef.current) return;
      // Capture the reading position on refresh without writing on every scroll.
      const readingLine = Math.min(96, window.innerHeight / 4);
      const visibleQuestion = Array.from(
        examRef.current.querySelectorAll<HTMLElement>('[data-question-id]'),
      ).find((element) => {
        const bounds = element.getBoundingClientRect();
        return bounds.top <= readingLine && bounds.bottom > readingLine;
      });
      const visibleId = visibleQuestion?.dataset.questionId;
      if (visibleId !== questionId) store.goToPage(courseId, pageIndex, visibleId, kind);
    };
    window.addEventListener('pagehide', rememberVisibleQuestion);
    return () => window.removeEventListener('pagehide', rememberVisibleQuestion);
  }, [store, courseId, pageIndex, questionId, kind]);

  if (!attempt || !snapshot) {
    return (
      <>
        <header className="screen-header">
          <p className="eyebrow">{course.title}</p>
          <h2>{practice ? 'No practice round in progress' : 'No exam in progress'}</h2>
          <p className="muted">
            {practice ? 'Choose topics on the course dashboard to start practising.' : 'This course has no exam in progress right now.'}
          </p>
          <AppLink
            to={{ name: 'course', courseId }}
            store={store}
            ariaLabel={practice ? 'Choose topics on the course dashboard' : 'Choose an exam on the course dashboard'}
            className="app-link is-button-link"
          >
            {practice ? 'Choose topics' : 'Choose an exam'}
          </AppLink>
        </header>
      </>
    );
  }

  if (!questions) {
    return (
      <>
        <header className="screen-header">
          <p className="eyebrow">{course.title}</p>
          <h2>{snapshot.title}</h2>
          <div role="alert" className="notice notice-error">
            <p>
              This {practice ? 'practice round' : 'exam snapshot'} references questions that are
              missing from the course data, so it cannot be shown.
            </p>
            <p>
              The in-progress attempt cannot be graded with the current course registration. You can
              clear this unavailable attempt and start a new one.
            </p>
          </div>
          <button
            type="button"
            className="app-button is-danger"
            onClick={() => store.clearCurrentAttempt(courseId, kind)}
          >
            Clear unavailable attempt
          </button>
          <AppLink to={{ name: 'course', courseId }} store={store}>
            Course dashboard
          </AppLink>
        </header>
      </>
    );
  }

  const examUi = state.examUi[courseId] ?? freshExamUi();
  const page = (pages ?? snapshot.pages)[pageIndex];
  const hasSharedUml = page.materials?.some(({ type }) => type === 'uml') ?? false;

  const byId = new Map(questions.map((question) => [question.id, question]));
  const answers = attempt.answers;
  const flags = attempt.flaggedQuestionIds ?? [];
  const pageQuestionViews = pageQuestions(page.questionIds, byId, answers, flags);

  const allQuestionViews = snapshot.pages.map((entry, entryIndex) =>
    pageQuestions(entry.questionIds, byId, answers, flags).map((view) => ({
      ...view,
      pageIndex: entryIndex,
    })),
  );

  const overviewPages: OverviewPage[] = snapshot.pages.map((entry, entryIndex) => ({
    pageIndex: entryIndex,
    title: entry.title,
    questions: allQuestionViews[entryIndex].map((view) => ({
      localNumber: view.localNumber,
      progress: view.progress,
      flagged: view.flagged,
    })),
  }));

  const entryOf = (view: { pageIndex: number; localNumber: number }): SubmissionEntry => ({
    pageIndex: view.pageIndex,
    localNumber: view.localNumber,
  });
  const unansweredEntries = allQuestionViews
    .flat()
    .filter((view) => view.progress === 'unanswered')
    .map(entryOf);
  const partialEntries = allQuestionViews
    .flat()
    .filter((view) => view.progress === 'partial')
    .map(entryOf);
  const flaggedEntries = allQuestionViews
    .flat()
    .filter((view) => view.flagged)
    .map(entryOf);

  const blueprint = course.blueprints.find((entry) => entry.id === snapshot.blueprintId);
  const durationMinutes = blueprint?.durationMinutes;
  const plannedSeconds = durationMinutes === undefined ? null : durationMinutes * 60;
  const remainingSeconds =
    plannedSeconds === null ? null : Math.max(0, plannedSeconds - (attempt.elapsedSeconds ?? 0));

  const requestSubmission = (): void => {
    setSubmitError(null);
    store.setSubmissionOpen(courseId, true);
  };
  const navigatePage = (next: number): void => {
    keyboardPageChange.current = true;
    store.goToPage(courseId, next, undefined, kind);
  };
  const jumpToQuestion = (targetPage: number, localNumber: number): void => {
    const targetId = snapshot.pages[targetPage]?.questionIds[localNumber - 1];
    if (!targetId) return;
    store.goToPage(courseId, targetPage, targetId, kind);
    if (targetId === questionId) showQuestion(targetId);
  };

  const confirmSubmission = (): void => {
    const result = store.submitCurrent(courseId, kind);
    if (result.status === 'submitted') return;
    setSubmitError(result.message);
    store.setSubmissionOpen(courseId, false);
  };

  return (
    <div className="exam-screen" ref={examRef}>
      <ExamHeader
        store={store}
        courseId={courseId}
        courseTitle={course.title}
        examTitle={snapshot.title}
        kind={kind}
        pageIndex={pageIndex}
        pageCount={pageCount}
        elapsedSeconds={attempt.elapsedSeconds ?? 0}
        remainingSeconds={remainingSeconds}
        overviewOpen={examUi.overviewOpen}
        onToggleOverview={() => store.setOverviewOpen(courseId, !examUi.overviewOpen)}
        onSubmit={requestSubmission}
      />

      {session.error ? (
        <div role="alert" className="notice notice-error">
          <p>{session.error}</p>
          <button
            type="button"
            className="app-button is-quiet"
            onClick={() => store.clearError(courseId)}
          >
            Clear this notice
          </button>
        </div>
      ) : null}
      {submitError ? (
        <div role="alert" className="notice notice-error">
          <p>{submitError}</p>
        </div>
      ) : null}

      <section className="exam-page" aria-label={`Page ${pageIndex + 1}: ${page.title}`}>
        <h3 ref={pageHeadingRef} className="page-title" tabIndex={-1}>{page.title}</h3>
        {page.materials && page.materials.length > 0 ? (
          <section
            className="page-materials"
            role="region"
            aria-label="Shared page materials"
            data-pair={page.materials.length === 2 && page.materials.every(({ type }) => type === 'code') || undefined}
          >
            {page.materials.map((material) => (
              <MaterialView
                key={material.id}
                material={material}
                idPrefix={`page-${pageIndex + 1}-${material.id}`}
              />
            ))}
          </section>
        ) : null}
        {pageQuestionViews.map((view) => (
          <section
            className="exam-question"
            key={view.question.id}
            id={questionElementId(view.question.id)}
            data-question-id={view.question.id}
            aria-label={`Question ${view.localNumber}`}
            tabIndex={-1}
          >
            <div className="exam-question-meta">
              <p className="question-number">Question {view.localNumber}</p>
              <QuestionStatus progress={view.progress} flagged={view.flagged} />
              <button
                type="button"
                className="flag-button"
                aria-pressed={view.flagged}
                aria-label={
                  view.flagged
                    ? `Remove flag from question ${view.localNumber}`
                    : `Flag question ${view.localNumber} for review`
                }
                onClick={() => store.toggleFlag(courseId, view.question.id, kind)}
              >
                {view.flagged ? 'Unflag' : 'Flag'}
              </button>
            </div>
            {hasSharedUml ? (
              <button
                type="button"
                className="app-button is-quiet uml-reference-button"
                onClick={() => {
                  const diagram = examRef.current?.querySelector<HTMLElement>('.page-materials .uml-scroll');
                  diagram?.focus({ preventScroll: true });
                  diagram?.scrollIntoView?.({ block: 'start' });
                }}
              >
                <span lang="da">Vis UML-diagram</span> / View UML diagram
              </button>
            ) : null}
            <QuestionRenderer
              question={view.question}
              answer={view.answer}
              mode="exam"
              onChange={(next) => store.setAnswer(courseId, view.question.id, next, kind)}
              idPrefix={`q-${view.question.id}`}
            />
          </section>
        ))}
      </section>

      <PageNavigator
        pageIndex={pageIndex}
        pageCount={pageCount}
        onPrevious={() => navigatePage(pageIndex - 1)}
        onNext={() => navigatePage(pageIndex + 1)}
        onFinish={requestSubmission}
        practice={practice}
        onOverview={() => store.setOverviewOpen(courseId, true)}
      />

      {examUi.overviewOpen ? (
        <ExamOverview
          title={practice ? 'Practice overview' : 'Exam overview'}
          pages={overviewPages}
          onJumpTo={jumpToQuestion}
          onClose={() => store.setOverviewOpen(courseId, false)}
        />
      ) : null}
      {examUi.submissionOpen ? (
        <SubmissionDialog
          kind={kind}
          unanswered={unansweredEntries}
          partial={partialEntries}
          flagged={flaggedEntries}
          onConfirm={confirmSubmission}
          onCancel={() => store.setSubmissionOpen(courseId, false)}
          onJumpTo={(entry) => {
            store.setSubmissionOpen(courseId, false);
            jumpToQuestion(entry.pageIndex, entry.localNumber);
          }}
        />
      ) : null}
    </div>
  );
}
