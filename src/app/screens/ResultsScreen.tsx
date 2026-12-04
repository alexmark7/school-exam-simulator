import { useState } from 'react';
import { ProgressSummary } from '../components/ProgressSummary';
import { AppLink } from '../components/AppLink';
import { QuestionRenderer } from '../../components/questions/QuestionRenderer';
import { MaterialView } from '../../components/questions/CodeBlock';
import { resolveExamPages, resolveExamQuestions } from '../../core/exams/exam-selection';
import { isTopicPractice, parseLegacyPracticeTopics } from '../../core/exams/topic-practice';
import { gradeQuestion } from '../../core/grading/grader';
import type { CourseRegistration, JsonValue, Question } from '../../domain/types';
import type {
  QuestionGradeResult,
  TopicTotal,
} from '../../core/grading/result-types';
import type { AppStore, CourseSession } from '../state/app-store';
import { emptyAnswerFor } from '../state/answer-status';
import { formatClock, formatPoints, formatTimestamp } from '../state/format';

/** The display view of a stored exam result, read defensively. */
interface ExamResultView {
  points: number;
  maxPoints: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  questionCount: number;
  questionResults: QuestionGradeResult[];
  topicTotals: TopicTotal[];
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function numberOf(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

/** Reads the stored result; the repository already guarantees its core shape. */
function readExamResult(result: JsonValue | undefined): ExamResultView {
  const record = result === undefined ? null : asRecord(result);
  const questionResults = Array.isArray(record?.questionResults)
    ? (record?.questionResults as unknown[])
        .map(asRecord)
        .filter(
          (entry): entry is Record<string, unknown> =>
            entry !== null &&
            typeof entry.questionId === 'string' &&
            typeof entry.points === 'number' &&
            typeof entry.maxPoints === 'number',
        )
        .map((entry) => entry as unknown as QuestionGradeResult)
    : [];
  const topicTotals = Array.isArray(record?.topicTotals)
    ? (record?.topicTotals as unknown[])
        .map(asRecord)
        .filter((entry): entry is Record<string, unknown> => entry !== null && typeof entry.topicId === 'string')
        .map((entry) => entry as unknown as TopicTotal)
    : [];
  return {
    points: numberOf(record?.points),
    maxPoints: numberOf(record?.maxPoints),
    correctCount: numberOf(record?.correctCount),
    incorrectCount: numberOf(record?.incorrectCount),
    unansweredCount: numberOf(record?.unansweredCount),
    questionCount: numberOf(record?.questionCount),
    questionResults,
    topicTotals,
  };
}

/**
 * The stored result screen.
 *
 * Review mode is reachable only here, from a stored submitted attempt: the
 * score, topic breakdown, and per-question scores come from the attempt's
 * stored result. Newer results store scores only; their review detail is
 * rebuilt by regrading the frozen question against the stored answer, with
 * the stored score kept. Retry is offered through
 * the one-current-attempt policy; an unknown reference is refused honestly.
 */
export function ResultsScreen({
  store,
  course,
  session,
  attemptId,
}: {
  store: AppStore;
  course: CourseRegistration;
  session: CourseSession;
  attemptId: string;
}) {
  const courseId = course.id;
  const [conflict, setConflict] = useState<string | null>(null);
  const submitted = store.submittedAttempt(courseId, attemptId);

  const submittedSnapshot = submitted?.examSnapshot;
  const questions = (() => {
    if (!submittedSnapshot) return null;
    try {
      return resolveExamQuestions(submittedSnapshot, course.questionBanks, course.generators);
    } catch {
      return null;
    }
  })();

  if (!submitted) {
    return (
      <>
        <header className="screen-header">
          <p className="eyebrow">{course.title}</p>
          <h2>Result not found</h2>
          <p className="muted">
            No submitted attempt with this reference exists for this course.
          </p>
          <AppLink
            to={{ name: 'history', courseId }}
            store={store}
            ariaLabel="View attempt history"
            className="app-link is-button-link"
          >
            View attempt history
          </AppLink>
        </header>
      </>
    );
  }

  const result = readExamResult(submitted.result);
  const byId = new Map((questions ?? []).map((question: Question) => [question.id, question]));
  const resolvedPages = (() => {
    if (!submittedSnapshot) return [];
    try {
      return resolveExamPages(submittedSnapshot, course.generators);
    } catch {
      return submittedSnapshot.pages;
    }
  })();
  const pagesByFirstQuestion = new Map(resolvedPages.map((page) => [page.questionIds[0], page]));
  const examTitle = submittedSnapshot?.title ?? 'Submitted exam';
  // Drawn exams and old topic practices can be redrawn; fixed exams only repeat.
  const canDrawFresh =
    submittedSnapshot !== undefined &&
    (submittedSnapshot.draw !== undefined || parseLegacyPracticeTopics(submittedSnapshot.id) !== undefined);
  const retry = (fresh: boolean): void => {
    const result = store.retrySubmitted(courseId, attemptId, fresh);
    if (result.status === 'started') return;
    setConflict(result.message);
  };

  return (
    <div className="results-screen">
      <header className="screen-header">
        <p className="eyebrow">Results</p>
        <h2>{examTitle}</h2>
        <p className="exam-meta">
          {submitted.submittedAt !== undefined ? (
            <span>Submitted {formatTimestamp(submitted.submittedAt)}</span>
          ) : null}
          {!isTopicPractice(submittedSnapshot) && submitted.elapsedSeconds !== undefined ? (
            <span>Time used {formatClock(submitted.elapsedSeconds)}</span>
          ) : null}
        </p>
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
      {conflict ? (
        <div role="alert" className="notice notice-conflict">
          <p>{conflict}</p>
          {session.attempt ? (
            <AppLink
              to={{ name: 'exam', courseId }}
              store={store}
              ariaLabel="Resume exam in progress"
              className="app-link is-button-link"
            >
              Resume exam
            </AppLink>
          ) : null}
        </div>
      ) : null}

      <ProgressSummary
        points={result.points}
        maxPoints={result.maxPoints}
        correctCount={result.correctCount}
        incorrectCount={result.incorrectCount}
        unansweredCount={result.unansweredCount}
        questionCount={result.questionCount}
      />

      <section className="dashboard-section" aria-labelledby="topics-title">
        <h3 id="topics-title">Topic breakdown</h3>
        {result.topicTotals.length === 0 ? (
          <p className="empty-note">No topic totals are recorded for this attempt.</p>
        ) : (
          <ul className="topic-breakdown">
            {result.topicTotals.map((total) => {
              const topic = course.topics.find((entry) => entry.id === total.topicId);
              return (
                <li key={total.topicId}>
                  {topic?.title ?? total.topicId}: {formatPoints(total.points)} of{' '}
                  {formatPoints(total.maxPoints)} points · {total.correctCount} of{' '}
                  {total.questionCount} fully correct
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="dashboard-section" aria-labelledby="review-title">
        <h3 id="review-title">Question review</h3>
        {result.questionResults.length === 0 ? (
          <p className="empty-note">No question results are recorded for this attempt.</p>
        ) : (
          result.questionResults.map((stored, index) => {
            const question = byId.get(stored.questionId);
            const feedback: QuestionGradeResult =
              question && stored.mode === undefined
                ? { ...gradeQuestion(question, submitted.answers[stored.questionId] ?? null), ...stored }
                : stored;
            const answer =
              question !== undefined
                ? submitted.answers[feedback.questionId] ?? emptyAnswerFor(question)
                : null;
            return (
              <section className="review-question" key={feedback.questionId}>
                {pagesByFirstQuestion.get(feedback.questionId)?.materials?.filter(
                  ({ type }) => type === 'uml',
                ).map((material) => (
                  <MaterialView key={material.id} material={material} idPrefix={`review-${material.id}`} />
                ))}
                <div className="exam-question-meta">
                  <p className="question-number">Question {index + 1}</p>
                </div>
                {question ? (
                  <QuestionRenderer
                    question={question}
                    answer={answer}
                    mode="review"
                    onChange={() => undefined}
                    feedback={feedback}
                    idPrefix={`review-${feedback.questionId}`}
                  />
                ) : (
                  <p role="note" className="unsupported-question">
                    The source question for this result is not available in the current course data.
                  </p>
                )}
              </section>
            );
          })
        )}
      </section>

      <div className="results-actions">
        {canDrawFresh ? (
          <>
            <button
              type="button"
              className="app-button"
              aria-label={`New questions: ${examTitle}`}
              onClick={() => retry(true)}
            >
              New questions
            </button>
            <button
              type="button"
              className="app-button is-quiet"
              aria-label={`Repeat these questions: ${examTitle}`}
              onClick={() => retry(false)}
            >
              Repeat these questions
            </button>
          </>
        ) : (
          <button
            type="button"
            className="app-button"
            aria-label={`Retry exam: ${examTitle}`}
            onClick={() => retry(false)}
          >
            Retry this exam
          </button>
        )}
        <AppLink
          to={{ name: 'history', courseId }}
          store={store}
          ariaLabel="View attempt history"
          className="app-link is-button-link"
        >
          View attempt history
        </AppLink>
        <AppLink to={{ name: 'course', courseId }} store={store} className="app-link is-button-link">
          Course dashboard
        </AppLink>
      </div>
    </div>
  );
}
