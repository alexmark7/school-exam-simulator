import type { MatrixQuestion as MatrixModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import { humanizeLabel, readAnswerRecord, writeAnswerRecord } from './drag-state';

/**
 * Matrix renderer: one independent radio group per row, in a fieldset whose
 * legend is the row label. Column values are emitted unchanged as the stable
 * answer strings; the humanized label is display-only. Ungraded rows render
 * exactly like graded rows in exam mode - their grading status, source notes,
 * and expectations stay hidden until review.
 */
export function MatrixQuestion({
  question,
  answer,
  onChange,
  mode,
  feedback,
  idPrefix,
}: QuestionRendererProps<MatrixModel>) {
  const prefix = idPrefix ?? question.id;
  const record = readAnswerRecord(answer);
  const review = mode === 'review' ? feedback : undefined;

  return (
    <ul className="matrix-rows">
      {question.rows.map((row) => {
        const rowGrade = review?.rows?.find((entry) => entry.rowId === row.id);
        const answered = rowGrade !== undefined && rowGrade.graded && rowGrade.answered;
        return (
          <li
            key={row.id}
            className="matrix-row"
            data-row-id={row.id}
            data-correct={answered ? (rowGrade.correct ? 'true' : 'false') : undefined}
            data-ungraded={rowGrade !== undefined && !rowGrade.graded ? 'true' : undefined}
          >
            <fieldset className="matrix-fieldset">
              <legend className="matrix-row-label">{row.label}</legend>
              <div className="matrix-row-options">
                {question.columns.map((column) => {
                  const inputId = `${prefix}-row-${row.id}-${column}`;
                  return (
                    <div key={column} className="matrix-option">
                      <input
                        type="radio"
                        id={inputId}
                        name={`${prefix}-row-${row.id}`}
                        value={column}
                        checked={record[row.id] === column}
                        onChange={() => onChange(writeAnswerRecord({ ...record, [row.id]: column }))}
                      />
                      <label htmlFor={inputId}>{humanizeLabel(column)}</label>
                    </div>
                  );
                })}
              </div>
            </fieldset>
            {rowGrade !== undefined ? (
              <p className="review-line">
                {rowGrade.graded
                  ? rowGrade.answered
                    ? rowGrade.correct
                      ? 'Correct'
                      : 'Incorrect'
                    : 'Not answered'
                  : 'Not graded — excluded from the score'}
                {rowGrade.graded && rowGrade.expected !== undefined
                  ? ` · Expected: ${humanizeLabel(rowGrade.expected)}`
                  : ''}
                {typeof rowGrade.submitted === 'string'
                  ? ` · Your answer: ${humanizeLabel(rowGrade.submitted)}`
                  : ''}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
