import type { MatrixQuestion as MatrixModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import { Bilingual } from './answer-controls';
import { danish } from './danish';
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
            <fieldset
              className="matrix-fieldset"
              aria-labelledby={danish(row.label, row.labelDa) ? `${prefix}-row-${row.id}-en` : undefined}
              aria-describedby={danish(row.label, row.labelDa) ? `${prefix}-row-${row.id}-da` : undefined}
            >
              <legend className="matrix-row-label">
                <Bilingual en={row.label} da={row.labelDa} enId={`${prefix}-row-${row.id}-en`} daId={`${prefix}-row-${row.id}-da`} />
              </legend>
              <div className="matrix-row-options">
                {question.columns.map((column, columnIndex) => {
                  const inputId = `${prefix}-row-${row.id}-${column}`;
                  const columnDa = danish(humanizeLabel(column), question.columnsDa?.[columnIndex]);
                  return (
                    <label
                      key={column}
                      className="matrix-option"
                      data-selected={record[row.id] === column ? 'true' : undefined}
                    >
                      <input
                        type="radio"
                        id={inputId}
                        name={`${prefix}-row-${row.id}`}
                        value={column}
                        checked={record[row.id] === column}
                        onChange={() => onChange(writeAnswerRecord({ ...record, [row.id]: column }))}
                        aria-labelledby={columnDa ? `${inputId}-en` : undefined}
                        aria-describedby={columnDa ? `${inputId}-da` : undefined}
                      />
                      <Bilingual en={humanizeLabel(column)} da={columnDa} enId={`${inputId}-en`} daId={`${inputId}-da`} />
                    </label>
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
