import type { LayoutCell, VisualChoiceQuestion as VisualChoiceModel } from '../../domain/types';
import { Bilingual } from './answer-controls';
import { danish } from './danish';
import type { QuestionRendererProps } from './renderer-registry';

/**
 * Visual-choice renderer: a native radio group where each option is a card
 * carrying its own grid layout geometry.
 *
 * Each card is one `<label>` wrapping the radio, so the whole card - title or
 * grid - activates the option. The radio names itself through
 * `aria-labelledby` pointing at the visible card title, so grid cell letters
 * never pollute the accessible name. Cells are placed into a structured CSS
 * grid by their row/column/spans; malformed or missing cells are skipped
 * defensively, and a choice without any usable layout renders as a plain
 * labelled card.
 *
 * Each radio also carries an `aria-describedby` pointing at a visually-hidden
 * element that neutrally describes the grid geometry — number of rows and
 * columns, each occupied cell's position and span, and which cells are empty —
 * without disclosing which option is correct.
 */

function isUsableSpan(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1;
}

function isUsableCell(cell: LayoutCell): boolean {
  return (
    typeof cell.row === 'number' &&
    Number.isInteger(cell.row) &&
    cell.row >= 0 &&
    typeof cell.column === 'number' &&
    Number.isInteger(cell.column) &&
    cell.column >= 0
  );
}

function cellText(cell: LayoutCell): string {
  return typeof cell.label === 'string' ? cell.label : '';
}

/**
 * Builds a neutral bilingual description of a grid layout. The English and
 * Danish texts are returned separately so the caller can place them in
 * elements with the appropriate `lang` attribute.
 *
 * The description states the grid dimensions and, for each cell, its label,
 * position and span. Empty cells are identified as empty. No information
 * about correctness is included.
 */
function gridDescription(cells: LayoutCell[]): { en: string; da: string } | null {
  const usable = cells.filter(isUsableCell);
  if (usable.length === 0) return null;

  let totalRows = 0;
  let totalColumns = 0;
  usable.forEach((cell) => {
    totalRows = Math.max(totalRows, cell.row + (isUsableSpan(cell.rowSpan) ? cell.rowSpan : 1));
    totalColumns = Math.max(
      totalColumns,
      cell.column + (isUsableSpan(cell.columnSpan) ? cell.columnSpan : 1),
    );
  });

  const enParts: string[] = [
    `Grid: ${totalRows} row${totalRows !== 1 ? 's' : ''}, ${totalColumns} column${totalColumns !== 1 ? 's' : ''}.`,
  ];
  const daParts: string[] = [
    `Gitter: ${totalRows} række${totalRows !== 1 ? 'r' : ''}, ${totalColumns} kolonne${totalColumns !== 1 ? 'r' : ''}.`,
  ];

  usable.forEach((cell) => {
    const text = cellText(cell);
    const daText = typeof cell.labelDa === 'string' && cell.labelDa.trim() !== '' ? cell.labelDa : text;
    const rSpan = isUsableSpan(cell.rowSpan) ? cell.rowSpan : 1;
    const cSpan = isUsableSpan(cell.columnSpan) ? cell.columnSpan : 1;
    const row = cell.row + 1;
    const col = cell.column + 1;

    if (text === '') {
      const enPos =
        rSpan > 1 || cSpan > 1
          ? `row ${row}–${row + rSpan - 1}, column ${col}–${col + cSpan - 1}`
          : `row ${row}, column ${col}`;
      const daPos =
        rSpan > 1 || cSpan > 1
          ? `række ${row}–${row + rSpan - 1}, kolonne ${col}–${col + cSpan - 1}`
          : `række ${row}, kolonne ${col}`;
      enParts.push(`Empty cell at ${enPos}.`);
      daParts.push(`Tom celle ved ${daPos}.`);
    } else {
      const enSpan = `${rSpan > 1 ? `, spanning ${rSpan} rows` : ''}${cSpan > 1 ? `, spanning ${cSpan} columns` : ''}`;
      const daSpan = `${rSpan > 1 ? `, over ${rSpan} rækker` : ''}${cSpan > 1 ? `, over ${cSpan} kolonner` : ''}`;
      enParts.push(`"${text}" at row ${row}, column ${col}${enSpan}.`);
      daParts.push(`"${daText}" ved række ${row}, kolonne ${col}${daSpan}.`);
    }
  });

  enParts.push('Any unlisted positions are empty.');
  daParts.push('Øvrige pladser er tomme.');
  return { en: enParts.join(' '), da: daParts.join(' ') };
}

function ChoiceGrid({ layout }: { layout: LayoutCell[] }) {
  const cells = layout.filter(isUsableCell);
  if (cells.length === 0) return null;

  let rows = 0;
  let columns = 0;
  cells.forEach((cell) => {
    rows = Math.max(rows, cell.row + (isUsableSpan(cell.rowSpan) ? cell.rowSpan : 1));
    columns = Math.max(columns, cell.column + (isUsableSpan(cell.columnSpan) ? cell.columnSpan : 1));
  });

  return (
    <div
      className="choice-grid"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {cells.map((cell) => {
        const text = cellText(cell);
        return (
          <div
            key={cell.id}
            className="grid-cell"
            data-empty={text === '' || undefined}
            style={{
              gridRow: `${cell.row + 1} / span ${isUsableSpan(cell.rowSpan) ? cell.rowSpan : 1}`,
              gridColumn: `${cell.column + 1} / span ${isUsableSpan(cell.columnSpan) ? cell.columnSpan : 1}`,
            }}
          >
            {text}
          </div>
        );
      })}
    </div>
  );
}

export function VisualChoiceQuestion({
  question,
  answer,
  onChange,
  idPrefix,
}: QuestionRendererProps<VisualChoiceModel>) {
  const prefix = idPrefix ?? question.id;
  const selected = typeof answer === 'string' ? answer : null;

  return (
    <div className="visual-choices" role="radiogroup" aria-labelledby={`${prefix}-prompt`}>
      {question.choices.map((choice) => {
        const inputId = `${prefix}-choice-${choice.id}`;
        const titleId = `${prefix}-choice-title-${choice.id}`;
        const descId = `${prefix}-choice-desc-${choice.id}`;
        const layout = choice.layout ?? question.layout ?? [];
        const desc = gridDescription(layout);
        const describedBy = [danish(choice.label, choice.labelDa) ? `${titleId}-da` : '', desc ? descId : '']
          .filter(Boolean).join(' ') || undefined;
        return (
          <label
            key={choice.id}
            className="choice-card"
            data-choice-id={choice.id}
            data-selected={selected === choice.id ? 'true' : undefined}
          >
            <input
              type="radio"
              id={inputId}
              name={`${prefix}-choice`}
              value={choice.id}
              checked={selected === choice.id}
              onChange={() => onChange(choice.id)}
              aria-labelledby={titleId}
              aria-describedby={describedBy}
            />
            <span className="choice-card-label">
              <Bilingual className="choice-title" en={choice.label} da={choice.labelDa} enId={titleId} daId={`${titleId}-da`} />
              {desc ? (
                <span id={descId} className="sr-only">
                  <span>{desc.en}</span>
                  {' '}
                  <span lang="da">{desc.da}</span>
                </span>
              ) : null}
              <ChoiceGrid layout={layout} />
            </span>
          </label>
        );
      })}
    </div>
  );
}
