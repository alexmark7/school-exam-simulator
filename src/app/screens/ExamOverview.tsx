import { useDialogBehaviour } from '../components/dialog-behaviour';
import { QuestionStatus } from '../components/QuestionStatus';
import type { AnswerProgress } from '../state/answer-status';

/** One question row in the overview. */
export interface OverviewQuestion {
  localNumber: number;
  progress: AnswerProgress;
  flagged: boolean;
}

/** One page section in the overview. */
export interface OverviewPage {
  pageIndex: number;
  title: string;
  questions: OverviewQuestion[];
}

/**
 * The in-exam overview: every page and question with its pre-submission
 * status, and jumps back into the exam. Shows progress only - never prompts
 * or answers - so it stays safe to open mid-exam.
 */
export function ExamOverview({
  title,
  pages,
  onJumpTo,
  onClose,
}: {
  title: string;
  pages: OverviewPage[];
  onJumpTo: (pageIndex: number, localNumber: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useDialogBehaviour(onClose);

  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="dialog overview-dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2>{title}</h2>
        <div className="overview-pages">
          {pages.map((page) => (
            <section key={page.pageIndex} className="overview-page">
              <h3>
                Page {page.pageIndex + 1}: {page.title}
              </h3>
              <ul className="overview-questions">
                {page.questions.map((question) => {
                  const statusId = `overview-status-${page.pageIndex}-${question.localNumber}`;
                  return (
                  <li key={question.localNumber}>
                    <button
                      type="button"
                      className="overview-jump"
                      aria-label={`Go to page ${page.pageIndex + 1}, question ${question.localNumber}`}
                      aria-describedby={statusId}
                      onClick={() => onJumpTo(page.pageIndex, question.localNumber)}
                    >
                      <span>Question {question.localNumber}</span>
                      <span id={statusId}>
                        <QuestionStatus progress={question.progress} flagged={question.flagged} />
                      </span>
                    </button>
                  </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <div className="dialog-actions">
          <button type="button" className="app-button is-quiet" onClick={onClose}>
            Close overview
          </button>
        </div>
      </div>
    </div>
  );
}
