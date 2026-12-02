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
        const layout = choice.layout ?? question.layout ?? [];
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
              aria-describedby={danish(choice.label, choice.labelDa) ? `${titleId}-da` : undefined}
            />
            <span className="choice-card-label">
              <Bilingual className="choice-title" en={choice.label} da={choice.labelDa} enId={titleId} daId={`${titleId}-da`} />
              <ChoiceGrid layout={layout} />
            </span>
          </label>
        );
      })}
    </div>
  );
}
