import { formatPoints } from '../state/format';

/** The stored result's score summary: points bar and honest counts. */
export function ProgressSummary({
  points,
  maxPoints,
  correctCount,
  incorrectCount,
  unansweredCount,
  questionCount,
}: {
  points: number;
  maxPoints: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  questionCount: number;
}) {
  const percent = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;
  return (
    <section className="progress-summary" aria-label="Score summary">
      <p className="score-line">
        <strong>
          {formatPoints(points)} of {formatPoints(maxPoints)} points
        </strong>
      </p>
      <div
        className="score-bar"
        role="progressbar"
        aria-label="Points earned"
        aria-valuemin={0}
        aria-valuemax={maxPoints}
        aria-valuenow={points}
      >
        <div className="score-fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="score-counts">
        <span>{correctCount} fully correct</span>
        <span>{incorrectCount} not fully correct</span>
        <span>{unansweredCount} unanswered</span>
        <span>{questionCount} questions</span>
      </p>
    </section>
  );
}
