import { useId, type DragEvent } from 'react';
import type {
  LayoutCell,
  MatchingTile,
  VisualCompletionQuestion as VisualCompletionModel,
} from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import {
  assignPlacement,
  describeBrowserTile,
  emitZoneKeyedAnswer,
  findKeyForValue,
  placementMessage,
  questionDrag,
  readAnswerRecord,
  removalMessage,
  removeZoneAssignment,
  useDragSelection,
  writeAnswerRecord,
} from './drag-state';
import { Announcer, Bilingual, BrowserTileContent, RemoveButton, TileButton, ZoneButton } from './answer-controls';

/**
 * Visual completion renderer: a browser-window layout whose labelled cells are
 * drop zones, plus a draggable bank of text/colour/size tiles. The answer maps
 * each cell (zone) to the tile (item) placed in it.
 *
 * The expected after state is never prefilled - cells start empty and the
 * learner composes the output themselves. A tile occupies one cell at a time;
 * placing it elsewhere moves it. Tile colour and size come from the tile data
 * and only known-safe colour keywords are applied as styles; the metadata is
 * always visible as text as well.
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

function cellLabel(cell: LayoutCell): string {
  return typeof cell.label === 'string' && cell.label !== '' ? cell.label : cell.id;
}

/** Danish for a cell's English display label, when the payload carries it. */
function cellLabelDa(cell: LayoutCell): string | undefined {
  return typeof cell.labelDa === 'string' && cell.labelDa.trim() !== '' ? cell.labelDa : undefined;
}

export function VisualCompletionQuestion({
  question,
  answer,
  onChange,
  mode,
  feedback,
}: QuestionRendererProps<VisualCompletionModel>) {
  const record = readAnswerRecord(answer);
  const instanceId = useId();
  const selection = useDragSelection();
  const review = mode === 'review' ? feedback : undefined;

  const tileById = new Map<string, MatchingTile>(question.tiles.map((tile) => [tile.id, tile]));
  const cellById = new Map<string, LayoutCell>(question.cells.map((cell) => [cell.id, cell]));
  const cells = question.cells.filter(isUsableCell);
  const zoneLabel = (cellId: string) => `${cellLabel(cellById.get(cellId) ?? { id: cellId, row: 0, column: 0 })} area`;

  let rows = 0;
  let columns = 0;
  cells.forEach((cell) => {
    rows = Math.max(rows, cell.row + (isUsableSpan(cell.rowSpan) ? cell.rowSpan : 1));
    columns = Math.max(columns, cell.column + (isUsableSpan(cell.columnSpan) ? cell.columnSpan : 1));
  });

  const place = (cellId: string, tileId: string, from?: string) => {
    const result = assignPlacement(record, { direction: 'zone-keyed', reuseAllowed: false }, cellId, tileId, from);
    onChange(writeAnswerRecord(result.record));
    const placedTile = tileById.get(tileId);
    selection.announce(
      placementMessage(
        placedTile !== undefined ? describeBrowserTile(placedTile) : tileId,
        zoneLabel(cellId),
        result.replacedItemId !== undefined && tileById.get(result.replacedItemId) !== undefined
          ? describeBrowserTile(tileById.get(result.replacedItemId) as MatchingTile)
          : undefined,
        result.movedFromZoneId !== undefined ? zoneLabel(result.movedFromZoneId) : undefined,
      ),
    );
    selection.clear();
  };

  const dropPlace = (event: DragEvent, cellId: string) => {
    const from = drag.sourceOf(event);
    if (from === cellId) return;
    const tileId = from ? record[from] : drag.optionOf(event);
    if (!tileId || !tileById.has(tileId)) {
      selection.announce('That tile does not belong to this question.');
      return;
    }
    event.preventDefault();
    place(cellId, tileId, from || undefined);
  };
  const remove = (cellId: string) => {
    const removed = removeZoneAssignment(record, cellId);
    if (removed.removedItemId === undefined) return;
    const tile = tileById.get(removed.removedItemId);
    emitZoneKeyedAnswer(onChange, removed.record);
    selection.announce(
      removalMessage(tile !== undefined ? describeBrowserTile(tile) : removed.removedItemId, zoneLabel(cellId)),
    );
  };
  const drag = questionDrag(instanceId, remove);

  return (
    <div className="visual-completion">
      <div className="browser-frame" aria-label="Browser window layout">
        <div
          className="completion-grid"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          }}
        >
          {cells.map((cell) => {
            const placedTileId = record[cell.id];
            const placedTile = placedTileId !== undefined ? tileById.get(placedTileId) : undefined;
            const label = cellLabel(cell);
            const assignment = review?.assignments?.find((entry) => entry.keyId === cell.id);
            const reviewState =
              assignment === undefined
                ? undefined
                : assignment.correct
                  ? 'correct'
                  : assignment.answered
                    ? 'incorrect'
                    : 'unanswered';
            return (
              <div
                key={cell.id}
                className="completion-cell"
                data-cell-id={cell.id}
                {...drag.dropProps((event) => dropPlace(event, cell.id))}
                style={{
                  gridRow: `${cell.row + 1} / span ${isUsableSpan(cell.rowSpan) ? cell.rowSpan : 1}`,
                  gridColumn: `${cell.column + 1} / span ${isUsableSpan(cell.columnSpan) ? cell.columnSpan : 1}`,
                }}
              >
                <span className="cell-label">
                  <Bilingual en={label} da={cellLabelDa(cell)} />
                </span>
                <ZoneButton
                  zoneId={cell.id}
                  name={`${label} area`}
                  occupied={placedTileId !== undefined}
                  hasSelection={selection.selectedItemId !== null}
                  onPlace={() => {
                    const selected = selection.selectedItemId;
                    if (selected !== null) {
                      place(cell.id, selected);
                    }
                  }}
                  onDragStart={placedTileId ? (event) => drag.start(event, cell.id) : undefined}
                  onRemove={() => remove(cell.id)}
                  clickToRemove
                  onCancelSelection={selection.cancel}
                  onEmptyClick={() => selection.announce('Select a tile first.')}
                  reviewState={reviewState}
                >
                  {placedTile !== undefined ? (
                    <BrowserTileContent tile={placedTile} />
                  ) : placedTileId !== undefined ? (
                    'Previously placed tile'
                  ) : (
                    'Drop or place a tile here'
                  )}
                </ZoneButton>
                {placedTile !== undefined ? (
                  <RemoveButton
                    name={`Remove ${describeBrowserTile(placedTile)} from ${label}`}
                    onRemove={() => remove(cell.id)}
                  >
                    Remove
                  </RemoveButton>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <div className="tile-bank" role="group" aria-label="Tiles" {...drag.bankProps}>
        <p className="bank-title"><Bilingual en="Tiles" da="Brikker" /></p>
        <ul className="tile-list">
          {question.tiles.map((tile) => {
            const used = findKeyForValue(record, tile.id) !== undefined;
            return (
              <li key={tile.id}>
                <TileButton
                  tileId={tile.id}
                  label={describeBrowserTile(tile)}
                  selected={selection.selectedItemId === tile.id}
                  usedSomewhere={used}
                  onSelect={() => selection.select(tile.id, describeBrowserTile(tile))}
                  onCancel={selection.cancel}
                  onDragStart={(event) => drag.startFromBank(event, tile.id)}
                >
                  <BrowserTileContent tile={tile} />
                </TileButton>
              </li>
            );
          })}
        </ul>
        <p className="bank-hint">Each tile fills one area of the browser window.</p>
      </div>
      <Announcer message={selection.announcement} />
    </div>
  );
}
