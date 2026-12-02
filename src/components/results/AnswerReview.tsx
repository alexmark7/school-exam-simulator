import type { Question } from '../../domain/types';
import type { KeyedAssignmentGrade, MatrixRowGrade, QuestionGradeResult } from '../../core/grading/result-types';
import { Bilingual } from '../questions/answer-controls';
import { describeBrowserTile, humanizeLabel } from '../questions/drag-state';

/**
 * Review-mode answer feedback, built exclusively from the Task 4
 * `QuestionGradeResult`.
 *
 * This component is rendered only in review mode (the `QuestionRenderer`
 * shell gates it), where revealing the accepted answer is the point. It shows
 * points, a correctness status, the submitted and accepted answer
 * descriptions, the explanation, the provenance note, and per-row /
 * per-assignment detail including ungraded-row messaging. It never reads the
 * question's own grading rule - everything scored comes from the feedback
 * payload; the question is consulted only for display labels.
 */

const SOURCE_LABELS = {
  reconstructed: 'Reconstructed',
  repaired: 'Repaired',
  generated: 'Generated practice',
} as const;

function buildLabelIndex(question: Question): Map<string, string> {
  const labels = new Map<string, string>();
  const add = (id: string, label: string) => {
    if (!labels.has(id)) labels.set(id, label);
  };

  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      question.options.forEach((option) => add(option.id, option.label));
      break;
    case 'matrix':
      question.rows.forEach((row) => add(row.id, row.label));
      question.columns.forEach((column) => add(column, humanizeLabel(column)));
      break;
    case 'matching':
      question.fragments.forEach((fragment) => add(fragment.id, fragment.label));
      question.targets.forEach((target) => add(target.id, target.label));
      break;
    case 'categorisation':
      question.tiles.forEach((tile) => add(tile.id, tile.label));
      question.categories.forEach((category) => add(category.id, category.label));
      break;
    case 'code-completion':
      question.slots.forEach((slot) => add(slot.id, slot.id));
      (question.tokens ?? []).forEach((token) => add(token.id, token.label));
      break;
    case 'code-annotation':
      question.targets.forEach((target, index) => add(target.id, target.label ?? `Target ${index + 1}`));
      question.annotations.forEach((annotation) => add(annotation.id, annotation.label));
      break;
    case 'visual-choice':
      question.choices.forEach((choice) => add(choice.id, choice.label));
      break;
    case 'visual-completion':
      question.tiles.forEach((tile) => add(tile.id, describeBrowserTile(tile)));
      question.cells.forEach((cell) => add(cell.id, typeof cell.label === 'string' ? cell.label : cell.id));
      break;
  }

  return labels;
}

function reviewStatus(feedback: QuestionGradeResult): { status: string; label: string } {
  if (feedback.mode === 'ungraded') {
    return { status: 'ungraded', label: 'Not graded' };
  }
  if (!feedback.answered) {
    return { status: 'unanswered', label: 'Not answered' };
  }
  if (feedback.correct) {
    return { status: 'correct', label: 'Correct' };
  }
  if (feedback.points > 0) {
    return { status: 'partial', label: 'Partially correct' };
  }
  return { status: 'incorrect', label: 'Incorrect' };
}

function RowDetail({
  row,
  labelFor,
  matrix,
}: {
  row: MatrixRowGrade;
  labelFor: (id: string) => string;
  matrix: boolean;
}) {
  const status = row.graded
    ? row.answered
      ? row.correct
        ? 'Correct'
        : 'Incorrect'
      : 'Not answered'
    : 'Not graded — excluded from the score';
  return (
    <li
      className="review-row"
      data-correct={row.graded && row.answered ? (row.correct ? 'true' : 'false') : undefined}
      data-ungraded={row.graded ? undefined : 'true'}
    >
      <span className="review-key">{labelFor(row.rowId)}</span>
      <span className="review-item-status">{status}</span>
      {row.graded && row.expected !== undefined ? (
        <span className="review-expected">Expected: {matrix ? humanizeLabel(row.expected) : labelFor(row.expected)}</span>
      ) : null}
      {typeof row.submitted === 'string' ? (
        <span className="review-submitted">Your answer: {matrix ? humanizeLabel(row.submitted) : labelFor(row.submitted)}</span>
      ) : null}
    </li>
  );
}

function AssignmentDetail({
  assignment,
  labelFor,
}: {
  assignment: KeyedAssignmentGrade;
  labelFor: (id: string) => string;
}) {
  return (
    <li
      className="review-assignment"
      data-correct={assignment.answered ? (assignment.correct ? 'true' : 'false') : undefined}
    >
      <span className="review-key">{labelFor(assignment.keyId)}</span>
      <span className="review-item-status">
        {assignment.answered ? (assignment.correct ? 'Correct' : 'Incorrect') : 'Not answered'}
      </span>
      <span className="review-expected">Expected: {labelFor(assignment.expected)}</span>
      {typeof assignment.submitted === 'string' ? (
        <span className="review-submitted">Your answer: {labelFor(assignment.submitted)}</span>
      ) : null}
    </li>
  );
}

export function AnswerReview({
  question,
  feedback,
}: {
  question: Question;
  feedback: QuestionGradeResult;
}) {
  const status = reviewStatus(feedback);
  const labels = buildLabelIndex(question);
  const labelFor = (id: string) => labels.get(id) ?? id;
  const matrix = question.type === 'matrix';

  return (
    <section className="answer-review" aria-label="Answer review">
      <h4 className="review-title">Review</h4>
      <p className="review-summary">
        <span className={`review-badge is-${status.status}`} data-status={status.status}>
          {status.label}
        </span>
        <span className="review-points">
          Points: {feedback.points} of {feedback.maxPoints}
        </span>
      </p>
      {feedback.note !== undefined ? <p className="review-note">{feedback.note}</p> : null}
      <dl className="review-facts">
        <div className="review-fact">
          <dt>Your answer</dt>
          <dd>{feedback.submittedDescription ?? 'No answer submitted.'}</dd>
        </div>
        <div className="review-fact">
          <dt>Accepted answer</dt>
          <dd>
            {feedback.acceptedDescriptions.length > 0 ? (
              <ul className="accepted-list">
                {feedback.acceptedDescriptions.map((description, index) => (
                  <li key={index}>{description}</li>
                ))}
              </ul>
            ) : (
              <span>Not recorded.</span>
            )}
          </dd>
        </div>
        {feedback.explanation !== undefined ? (
          <div className="review-fact">
            <dt>Explanation</dt>
            <dd>
              <Bilingual as="div" en={feedback.explanation} da={question.explanationDa} />
            </dd>
          </div>
        ) : null}
        <div className="review-fact">
          <dt>Source</dt>
          <dd>
            {SOURCE_LABELS[feedback.provenance.source]}
            {feedback.provenance.confidence !== undefined ? ` (${feedback.provenance.confidence} confidence)` : ''}
            {feedback.provenance.note !== undefined ? (
              <span className="review-provenance-note"> {feedback.provenance.note}</span>
            ) : null}
          </dd>
        </div>
      </dl>
      {feedback.rows !== undefined && feedback.rows.length > 0 ? (
        <div className="review-rows">
          <h5>Rows</h5>
          <ul>
            {feedback.rows.map((row) => (
              <RowDetail key={row.rowId} row={row} labelFor={labelFor} matrix={matrix} />
            ))}
          </ul>
        </div>
      ) : null}
      {feedback.assignments !== undefined && feedback.assignments.length > 0 ? (
        <div className="review-assignments">
          <h5>Assignments</h5>
          <ul>
            {feedback.assignments.map((assignment) => (
              <AssignmentDetail key={assignment.keyId} assignment={assignment} labelFor={labelFor} />
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
