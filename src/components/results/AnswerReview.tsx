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

interface LabelEntry {
  en: string;
  da?: string;
}

interface LabelIndex {
  byId: Map<string, LabelEntry>;
  /** English label text → Danish label text, for translating grader descriptions. */
  daByEnglish: Map<string, string>;
}

function buildLabelIndex(question: Question): LabelIndex {
  const byId = new Map<string, LabelEntry>();
  const daByEnglish = new Map<string, string>();
  const add = (id: string, en: string, da?: string) => {
    if (!byId.has(id)) byId.set(id, { en, ...(da === undefined ? {} : { da }) });
    if (da !== undefined && da.trim() !== '' && !daByEnglish.has(en)) {
      daByEnglish.set(en, da);
    }
  };

  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      question.options.forEach((option) => add(option.id, option.label, option.labelDa));
      break;
    case 'matrix':
      question.rows.forEach((row) => add(row.id, row.label, row.labelDa));
      question.columns.forEach((column, index) => {
        const columnDa = question.columnsDa?.[index];
        add(column, humanizeLabel(column), columnDa);
        if (columnDa !== undefined && columnDa.trim() !== '' && !daByEnglish.has(column)) {
          daByEnglish.set(column, columnDa);
        }
      });
      break;
    case 'matching':
      question.fragments.forEach((fragment) => add(fragment.id, fragment.label, fragment.labelDa));
      question.targets.forEach((target) => add(target.id, target.label, target.labelDa));
      break;
    case 'categorisation':
      question.tiles.forEach((tile) => add(tile.id, tile.label, tile.labelDa));
      question.categories.forEach((category) => add(category.id, category.label, category.labelDa));
      break;
    case 'code-completion':
      question.slots.forEach((slot) => add(slot.id, slot.id));
      (question.tokens ?? []).forEach((token) => add(token.id, token.label, token.labelDa));
      break;
    case 'code-annotation': {
      question.targets.forEach((target, index) => {
        const labelDa = typeof target.labelDa === 'string' ? target.labelDa : undefined;
        add(target.id, target.label ?? `Target ${index + 1}`, labelDa);
      });
      question.annotations.forEach((annotation) => add(annotation.id, annotation.label, annotation.labelDa));
      break;
    }
    case 'visual-choice':
      question.choices.forEach((choice) => add(choice.id, choice.label, choice.labelDa));
      break;
    case 'visual-completion':
      question.tiles.forEach((tile) => add(tile.id, describeBrowserTile(tile)));
      question.cells.forEach((cell) => {
        const labelDa = typeof cell.labelDa === 'string' ? cell.labelDa : undefined;
        add(cell.id, typeof cell.label === 'string' ? cell.label : cell.id, labelDa);
      });
      break;
  }

  return { byId, daByEnglish };
}

/**
 * Adds the Danish label under a grader description when every part of the
 * description is a question label we know. Descriptions contain submitted code
 * and answer values too, so unknown text is kept exactly as the grader wrote it.
 */
function danishDescription(
  description: string,
  labels: LabelIndex,
  matrix: boolean,
): string | undefined {
  const direct = labels.daByEnglish.get(description);
  if (direct !== undefined) return direct;

  const separator = matrix ? ': ' : ' → ';
  const segments = description.split('; ');
  let translated = false;
  const localized = segments.map((segment) => {
    const whole = labels.daByEnglish.get(segment);
    if (whole !== undefined) {
      translated = true;
      return whole;
    }
    const splitAt = matrix ? segment.lastIndexOf(separator) : segment.indexOf(separator);
    if (splitAt < 0) return segment;
    const key = segment.slice(0, splitAt);
    const value = segment.slice(splitAt + separator.length);
    const keyDa = labels.daByEnglish.get(key);
    const valueDa = labels.daByEnglish.get(value);
    if (keyDa === undefined && valueDa === undefined) return segment;
    translated = true;
    return `${keyDa ?? key}${separator}${valueDa ?? value}`;
  });

  return translated ? localized.join('; ') : undefined;
}

function localesFor(labels: LabelIndex, id: string, humanize = false): LabelEntry {
  return labels.byId.get(id) ?? { en: humanize ? humanizeLabel(id) : id };
}

function AnswerLabel({ labels, id }: { labels: LabelIndex; id: string }) {
  const label = localesFor(labels, id);
  return <Bilingual en={label.en} da={label.da} />;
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
  labels,
  matrix,
}: {
  row: MatrixRowGrade;
  labels: LabelIndex;
  matrix: boolean;
}) {
  const status = row.graded
    ? row.answered
      ? row.correct
        ? 'Correct'
        : 'Incorrect'
      : 'Not answered'
    : 'Not graded — excluded from the score';
  const expected = localesFor(labels, row.expected ?? '', matrix);
  const submitted =
    typeof row.submitted === 'string' ? localesFor(labels, row.submitted, matrix) : undefined;
  return (
    <li
      className="review-row"
      data-correct={row.graded && row.answered ? (row.correct ? 'true' : 'false') : undefined}
      data-ungraded={row.graded ? undefined : 'true'}
    >
      <span className="review-key">
        <AnswerLabel labels={labels} id={row.rowId} />
      </span>
      <span className="review-item-status">{status}</span>
      {row.graded && row.expected !== undefined ? (
        <span className="review-expected">
          Expected: <Bilingual en={expected.en} da={expected.da} />
        </span>
      ) : null}
      {submitted !== undefined ? (
        <span className="review-submitted">
          Your answer: <Bilingual en={submitted.en} da={submitted.da} />
        </span>
      ) : null}
    </li>
  );
}

function AssignmentDetail({
  assignment,
  labels,
}: {
  assignment: KeyedAssignmentGrade;
  labels: LabelIndex;
}) {
  return (
    <li
      className="review-assignment"
      data-correct={assignment.answered ? (assignment.correct ? 'true' : 'false') : undefined}
    >
      <span className="review-key">
        <AnswerLabel labels={labels} id={assignment.keyId} />
      </span>
      <span className="review-item-status">
        {assignment.answered ? (assignment.correct ? 'Correct' : 'Incorrect') : 'Not answered'}
      </span>
      <span className="review-expected">
        Expected: <AnswerLabel labels={labels} id={assignment.expected} />
      </span>
      {typeof assignment.submitted === 'string' ? (
        <span className="review-submitted">
          Your answer: <AnswerLabel labels={labels} id={assignment.submitted} />
        </span>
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
  const matrix = question.type === 'matrix';
  const acceptedDescriptions = feedback.acceptedDescriptions ?? [];
  const acceptedHeading =
    question.type === 'code-completion' && question.inputMode === 'typed'
      ? 'Example solution'
      : 'Accepted answer';
  const submittedDa =
    feedback.submittedDescription === undefined
      ? undefined
      : danishDescription(feedback.submittedDescription, labels, matrix);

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
          <dd>
            {feedback.submittedDescription === undefined ? (
              'No answer submitted.'
            ) : (
              <Bilingual en={feedback.submittedDescription} da={submittedDa} />
            )}
          </dd>
        </div>
        <div className="review-fact">
          <dt>{acceptedHeading}</dt>
          <dd>
            {acceptedDescriptions.length > 0 ? (
              <ul className="accepted-list">
                {acceptedDescriptions.map((description, index) => (
                  <li key={index}>
                    <Bilingual
                      en={description}
                      da={danishDescription(description, labels, matrix)}
                    />
                  </li>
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
              <RowDetail key={row.rowId} row={row} labels={labels} matrix={matrix} />
            ))}
          </ul>
        </div>
      ) : null}
      {feedback.assignments !== undefined && feedback.assignments.length > 0 ? (
        <div className="review-assignments">
          <h5>Assignments</h5>
          <ul>
            {feedback.assignments.map((assignment) => (
              <AssignmentDetail key={assignment.keyId} assignment={assignment} labels={labels} />
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
