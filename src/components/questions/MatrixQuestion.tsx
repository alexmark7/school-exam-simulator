import type { MatrixQuestion as MatrixModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import { Bilingual } from './answer-controls';
import { danish, englishLabel } from './danish';
import { humanizeLabel, readAnswerRecord, writeAnswerRecord } from './drag-state';

/**
 * Matrix renderer: one radio group per row, named by its statement.
 * Column values are emitted unchanged as the stable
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
  const columnKinds = question.columns.map((column) => column.toLowerCase());
  const trueFalse = columnKinds.length === 2 && columnKinds.includes('true') && columnKinds.includes('false');

  return (
    <div className={trueFalse ? 'matrix matrix-true-false' : 'matrix'}>
      {trueFalse ? (
        <div className="matrix-columns" aria-hidden="true">
          <Bilingual en="Statement" da="Udsagn" />
          {question.columns.map((column, index) => (
            <Bilingual key={column} en={humanizeLabel(column)} da={question.columnsDa?.[index]} />
          ))}
        </div>
      ) : null}
      <ul className="matrix-rows">
        {question.rows.map((row) => {
          const rowGrade = review?.rows?.find((entry) => entry.rowId === row.id);
          const answered = rowGrade !== undefined && rowGrade.graded && rowGrade.answered;
          const rowId = `${prefix}-row-${row.id}`;
          const rowEn = englishLabel(row.label, row.labelDa);
          const rowDa = danish(rowEn, row.labelDa);
          const rowLabel = <Bilingual en={row.label} da={row.labelDa} enId={`${rowId}-en`} daId={`${rowId}-da`} formatCode />;
          return (
            <li
              key={row.id}
              className="matrix-row"
              data-row-id={row.id}
              data-correct={answered ? (rowGrade.correct ? 'true' : 'false') : undefined}
              data-ungraded={rowGrade !== undefined && !rowGrade.graded ? 'true' : undefined}
            >
              {trueFalse ? <span className="matrix-row-label">{rowLabel}</span> : null}
              <fieldset
                className="matrix-fieldset"
                aria-labelledby={trueFalse || rowDa ? `${rowId}-en` : undefined}
                aria-describedby={rowDa ? `${rowId}-da` : undefined}
              >
                {trueFalse ? null : <legend className="matrix-row-label">{rowLabel}</legend>}
                <div className="matrix-row-options">
                  {question.columns.map((column, columnIndex) => {
                    const inputId = `${rowId}-${column}`;
                    const columnLabel = humanizeLabel(column);
                    const columnDa = danish(columnLabel, question.columnsDa?.[columnIndex]);
                    return (
                      <label
                        key={column}
                        className="matrix-option"
                        data-selected={record[row.id] === column ? 'true' : undefined}
                      >
                        <input
                          type="radio"
                          id={inputId}
                          name={rowId}
                          value={column}
                          checked={record[row.id] === column}
                          onChange={() => onChange(writeAnswerRecord({ ...record, [row.id]: column }))}
                          aria-labelledby={trueFalse || columnDa ? `${inputId}-en` : undefined}
                          aria-describedby={columnDa ? `${inputId}-da` : undefined}
                        />
                        <Bilingual en={columnLabel} da={columnDa} enId={`${inputId}-en`} daId={`${inputId}-da`} formatCode />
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
    </div>
  );
}
