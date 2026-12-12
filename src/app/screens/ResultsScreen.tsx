import { useLayoutEffect, useRef, useState } from 'react';
import { ProgressSummary } from '../components/ProgressSummary';
import { AppLink } from '../components/AppLink';
import { QuestionRenderer } from '../../components/questions/QuestionRenderer';
import { MaterialView } from '../../components/questions/CodeBlock';
import { resolveExamPages, resolveExamQuestions } from '../../core/exams/exam-selection';
import { isTopicPractice, parseLegacyPracticeTopics } from '../../core/exams/topic-practice';
import { gradeQuestion } from '../../core/grading/grader';
import type { CourseRegistration, ExamPage, JsonValue, Material, Question } from '../../domain/types';
import type {
  QuestionGradeResult,
  TopicTotal,
} from '../../core/grading/result-types';
import type { AppStore, CourseSession } from '../state/app-store';
import { emptyAnswerFor } from '../state/answer-status';
import { formatClock, formatPoints, formatTimestamp } from '../state/format';
import './results-screen.css';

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
 * Returns whether a material type is considered a primary shared reference
 * (shown in the paired layout when two such materials are adjacent on a page).
 */
function isPairableMaterial(material: Material): boolean {
  return material.type === 'code' || material.type === 'browser-preview';
}

/** Groups resolved pages with their question results, preserving page order. */
interface PageGroup {
  page: ExamPage;
  pageNumber: number;
  questionResults: Array<{ stored: QuestionGradeResult; localNumber: number }>;
}

function buildPageGroups(
  resolvedPages: ExamPage[],
  questionResults: QuestionGradeResult[],
): PageGroup[] {
  // Build a map from questionId → { pageNumber, localNumber }
  const questionLocation = new Map<string, { pageIndex: number; localNumber: number }>();
  resolvedPages.forEach((page, pageIndex) => {
    page.questionIds.forEach((qId, qIdx) => {
      questionLocation.set(qId, { pageIndex, localNumber: qIdx + 1 });
    });
  });

  const groups: PageGroup[] = resolvedPages.map((page, i) => ({
    page,
    pageNumber: i + 1,
    questionResults: [],
  }));
  const unmatched: PageGroup['questionResults'] = [];

  // Assign each question result to its page group, in question-results order.
  // Questions whose page cannot be found fall into a trailing "unknown" group
  // but that only happens with malformed data: resolvedPages should cover all.
  questionResults.forEach((stored) => {
    const loc = questionLocation.get(stored.questionId);
    if (loc !== undefined) {
      groups[loc.pageIndex].questionResults.push({ stored, localNumber: loc.localNumber });
    } else {
      unmatched.push({ stored, localNumber: unmatched.length + 1 });
    }
  });
  if (unmatched.length > 0) {
    groups.push({
      page: { id: 'legacy', title: 'Saved questions', questionIds: [] },
      pageNumber: resolvedPages.length + 1,
      questionResults: unmatched,
    });
  }

  return groups.filter((g) => g.questionResults.length > 0);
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
  const summaryRef = useRef<HTMLHeadingElement>(null);
  const [conflict, setConflict] = useState<string | null>(null);
  const submitted = store.submittedAttempt(courseId, attemptId);

  useLayoutEffect(() => {
    summaryRef.current?.focus({ preventScroll: true });
    summaryRef.current?.scrollIntoView?.({ block: 'center' });
  }, [attemptId]);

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

  const examTitle = submittedSnapshot?.title ?? 'Submitted exam';
  // Drawn exams and old topic practices can be redrawn; fixed exams only repeat.
  const canDrawFresh =
    submittedSnapshot !== undefined &&
    (submittedSnapshot.draw !== undefined || parseLegacyPracticeTopics(submittedSnapshot.id) !== undefined);
  const retry = (fresh: boolean): void => {
    const retryResult = store.retrySubmitted(courseId, attemptId, fresh);
    if (retryResult.status === 'started') return;
    setConflict(retryResult.message);
  };

  const pageGroups = buildPageGroups(resolvedPages, result.questionResults);

  const retryActions = canDrawFresh ? (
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
  );

  return (
    <div className="results-screen">
      <header className="screen-header">
        <p className="eyebrow">Results</p>
        <h2 ref={summaryRef} tabIndex={-1}>{examTitle}</h2>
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

      {/* Early actions: available before scrolling through the full review */}
      <div className="results-early-actions">
        {retryActions}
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

      <section className="dashboard-section" aria-labelledby="review-title">
        <h3 id="review-title">Question review</h3>

        {result.questionResults.length === 0 ? (
          <p className="empty-note">No question results are recorded for this attempt.</p>
        ) : (
          <>
            {/* Quick navigation within long reviews: jump to each page group */}
            {pageGroups.length > 1 ? (
              <nav className="results-review-nav" aria-label="Jump to page in review">
                {pageGroups.map((group) => (
                  <button
                    type="button"
                    className="app-button is-quiet"
                    key={group.page.id}
                    onClick={() => document.getElementById(`review-page-${group.pageNumber}`)?.focus()}
                  >
                    Page {group.pageNumber}
                  </button>
                ))}
              </nav>
            ) : null}

            {pageGroups.map((group) => {
              const { page, pageNumber, questionResults: pageQResults } = group;
              const materials = page.materials ?? [];

              const usePairedLayout = materials.length === 2 && materials.every(isPairableMaterial);

              return (
                <div
                  key={page.id}
                  className="results-page-group"
                >
                  <h4 className="results-page-heading" id={`review-page-${pageNumber}`} tabIndex={-1}>
                    Page {pageNumber}{page.title ? ` — ${page.title}` : ''}
                  </h4>

                  {materials.length > 0 ? (
                    <div className={usePairedLayout ? 'results-page-materials-paired' : 'results-page-materials'}>
                      {materials.map((material) => (
                        <MaterialView key={material.id} material={material} idPrefix={`review-page-${pageNumber}-${material.id}`} />
                      ))}
                    </div>
                  ) : null}

                  {/* Per-question results with page-local numbering */}
                  {pageQResults.map(({ stored, localNumber }) => {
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
                      <section
                        className="review-question"
                        key={feedback.questionId}
                        aria-label={`Page ${pageNumber}, Question ${localNumber}`}
                      >
                        <div className="exam-question-meta">
                          <p className="question-number">Question {localNumber}</p>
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
                            This question is no longer available. Its score is included above.
                          </p>
                        )}
                      </section>
                    );
                  })}
                </div>
              );
            })}
          </>
        )}
      </section>

      <div className="results-actions">
        <button type="button" className="app-button is-quiet" onClick={() => summaryRef.current?.focus()}>
          Back to results summary
        </button>
      </div>
    </div>
  );
}
