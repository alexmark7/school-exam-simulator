import { answerProgressLabel, type AnswerProgress } from '../state/answer-status';

/**
 * The pre-submission status chips for one question: answer progress plus the
 * flag mark. Progress is derived only from stored answers and public question
 * structure, never from grading rules.
 */
export function QuestionStatus({
  progress,
  flagged = false,
}: {
  progress: AnswerProgress;
  flagged?: boolean;
}) {
  return (
    <span className="question-status">
      <span className="status-chip" data-progress={progress}>
        {answerProgressLabel(progress)}
      </span>
      {flagged ? <span className="status-chip is-flag">Flagged for review</span> : null}
    </span>
  );
}
