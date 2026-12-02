import type { DragEvent } from 'react';
import type { CategorisationQuestion as CategorisationModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import {
  assignPlacement,
  placementMessage,
  readAnswerRecord,
  removeItemAssignment,
  returnedMessage,
  useDragSelection,
  writeAnswerRecord,
} from './drag-state';
import { Announcer, Bilingual, RemoveButton, TileButton, ZoneButton } from './answer-controls';

/**
 * Categorisation renderer: categories as drop zones that list their placed
 * tiles, plus a draggable tile bank. The answer maps each tile (item) to its
 * category (zone), by stable IDs, and a tile lives in exactly one category -
 * placing it elsewhere moves it, and its Return button sends it back to the
 * bank.
 *
 * The category zone itself is a real button for selection-then-placement and
 * drops; removal happens per placed tile, so Delete/Backspace is not bound on
 * the category (it would be ambiguous).
 */
export function CategorisationQuestion({
  question,
  answer,
  onChange,
  mode,
  feedback,
}: QuestionRendererProps<CategorisationModel>) {
  const record = readAnswerRecord(answer);
  const selection = useDragSelection();
  const review = mode === 'review' ? feedback : undefined;

  const categoryLabels = new Map(question.categories.map((category) => [category.id, category.label]));
  const tileLabels = new Map(question.tiles.map((tile) => [tile.id, tile.label]));
  const tileById = new Map(question.tiles.map((tile) => [tile.id, tile]));

  const placedIn = (categoryId: string) =>
    question.tiles.filter((tile) => record[tile.id] === categoryId);

  const place = (tileId: string, categoryId: string) => {
    const result = assignPlacement(
      record,
      { direction: 'item-keyed', reuseAllowed: true },
      categoryId,
      tileId,
    );
    onChange(writeAnswerRecord(result.record));
    selection.announce(
      placementMessage(
        tileLabels.get(tileId) ?? tileId,
        categoryLabels.get(categoryId) ?? categoryId,
        undefined,
        result.movedFromZoneId !== undefined ? categoryLabels.get(result.movedFromZoneId) : undefined,
      ),
    );
    selection.clear();
  };

  const dropPlace = (event: DragEvent<HTMLButtonElement>, categoryId: string) => {
    event.preventDefault();
    const tileId = event.dataTransfer.getData('text/plain');
    if (!tileById.has(tileId)) {
      selection.announce('That tile does not belong to this question.');
      return;
    }
    place(tileId, categoryId);
  };

  const returnToBank = (tileId: string) => {
    const removed = removeItemAssignment(record, tileId);
    if (removed.fromZoneId === undefined) return;
    onChange(writeAnswerRecord(removed.record));
    selection.announce(
      returnedMessage(
        tileLabels.get(tileId) ?? tileId,
        categoryLabels.get(removed.fromZoneId) ?? removed.fromZoneId,
      ),
    );
  };

  return (
    <div className="categorisation-question">
      <ul className="category-list">
        {question.categories.map((category) => {
          const placed = placedIn(category.id);
          return (
            <li key={category.id} className="category-zone" data-category-id={category.id}>
              <h4 className="category-title">
                <Bilingual en={category.label} da={category.labelDa} />
              </h4>
              <ZoneButton
                zoneId={category.id}
                name={`Category ${category.label}`}
                occupied={placed.length > 0}
                removable={false}
                hasSelection={selection.selectedItemId !== null}
                onPlace={() => {
                  const selected = selection.selectedItemId;
                  if (selected !== null) {
                    place(selected, category.id);
                  }
                }}
                onDropItem={(event) => dropPlace(event, category.id)}
                onRemove={() => undefined}
                onCancelSelection={selection.cancel}
                onEmptyClick={() => selection.announce('Select a tile first.')}
              >
                {placed.length > 0 ? 'Place another tile in this category' : 'Drop or place a tile here'}
              </ZoneButton>
              {placed.length > 0 ? (
                <ul className="placed-tiles">
                  {placed.map((tile) => {
                    const assignment = review?.assignments?.find((entry) => entry.keyId === tile.id);
                    return (
                      <li
                        key={tile.id}
                        className="placed-tile"
                        data-correct={
                          assignment === undefined
                            ? undefined
                            : assignment.correct
                              ? 'true'
                              : assignment.answered
                                ? 'false'
                                : undefined
                        }
                      >
                        <Bilingual className="placed-tile-label" en={tile.label} da={tile.labelDa} />
                        <RemoveButton
                          name={`Return ${tile.label} to the tile bank`}
                          onRemove={() => returnToBank(tile.id)}
                        >
                          Return to bank
                        </RemoveButton>
                        {assignment !== undefined ? (
                          <span className="review-line">
                            {assignment.answered
                              ? assignment.correct
                                ? 'Correct'
                                : 'Incorrect'
                              : 'Not answered'}
                            {` · Expected: ${categoryLabels.get(assignment.expected) ?? assignment.expected}`}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="tile-bank">
        <p className="bank-title">Tiles</p>
        <ul className="tile-list">
          {question.tiles.map((tile) => {
            const used = record[tile.id] !== undefined;
            return (
              <li key={tile.id}>
                <TileButton
                  tileId={tile.id}
                  label={tile.label}
                  labelDa={tile.labelDa}
                  selected={selection.selectedItemId === tile.id}
                  usedSomewhere={used}
                  onSelect={() => selection.select(tile.id, tile.label)}
                  onCancel={selection.cancel}
                  onDragStart={(event) => {
                    event.dataTransfer.setData('text/plain', tile.id);
                    event.dataTransfer.effectAllowed = 'copy';
                  }}
                />
              </li>
            );
          })}
        </ul>
        <p className="bank-hint">Each tile belongs to exactly one category.</p>
      </div>
      <Announcer message={selection.announcement} />
    </div>
  );
}
