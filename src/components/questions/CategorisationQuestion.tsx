import { useId, type DragEvent } from 'react';
import type { CategorisationQuestion as CategorisationModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import {
  assignPlacement,
  placementMessage,
  questionDrag,
  readAnswerRecord,
  removeItemAssignment,
  returnedMessage,
  useDragSelection,
  writeAnswerRecord,
} from './drag-state';
import { Announcer, Bilingual, RemoveButton, TileButton, ZoneButton } from './answer-controls';
import { FormattedText } from './FormattedText';
import { englishLabel } from './danish';
import { plainLabel } from './code-syntax';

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
  const instanceId = useId();
  const selection = useDragSelection();
  const review = mode === 'review' ? feedback : undefined;

  const categoryLabels = new Map(question.categories.map(({ id, label, labelDa }) => [id, englishLabel(label, labelDa)]));
  const tileLabels = new Map(question.tiles.map(({ id, label, labelDa }) => [id, englishLabel(label, labelDa)]));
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

  const dropPlace = (event: DragEvent, categoryId: string) => {
    const tileId = drag.sourceOf(event) || drag.optionOf(event);
    if (!tileById.has(tileId)) {
      selection.announce('That tile does not belong to this question.');
      return;
    }
    event.preventDefault();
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
  const drag = questionDrag(instanceId, returnToBank);

  return (
    <div className="categorisation-question">
      <ul className="category-list">
        {question.categories.map((category) => {
          const placed = placedIn(category.id);
          return (
            <li
              key={category.id}
              className="category-zone"
              data-category-id={category.id}
              {...drag.dropProps((event) => dropPlace(event, category.id))}
            >
              <h4 className="category-title">
                <Bilingual en={category.label} da={category.labelDa} formatCode />
              </h4>
              <ZoneButton
                zoneId={category.id}
                name={`Category ${plainLabel(categoryLabels.get(category.id) ?? category.label)}`}
                occupied={placed.length > 0}
                removable={false}
                hasSelection={selection.selectedItemId !== null}
                onPlace={() => {
                  const selected = selection.selectedItemId;
                  if (selected !== null) {
                    place(selected, category.id);
                  }
                }}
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
                        draggable
                        onDragStart={(event) => drag.start(event, tile.id)}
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
                        <Bilingual className="placed-tile-label" en={tile.label} da={tile.labelDa} formatCode />
                        <RemoveButton
                          name={`Return ${plainLabel(tileLabels.get(tile.id) ?? tile.label)} to the tile bank`}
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
                            {' · Expected: '}
                            <FormattedText text={categoryLabels.get(assignment.expected) ?? assignment.expected} />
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
      <div className="tile-bank" role="group" aria-label="Tiles" {...drag.bankProps}>
        <p className="bank-title"><Bilingual en="Tiles" da="Brikker" /></p>
        <ul className="tile-list">
          {question.tiles.map((tile) => {
            const used = record[tile.id] !== undefined;
            return (
              <li key={tile.id}>
                <TileButton
                  formatCode
                  tileId={tile.id}
                  label={tile.label}
                  labelDa={tile.labelDa}
                  selected={selection.selectedItemId === tile.id}
                  usedSomewhere={used}
                  onSelect={() => selection.select(tile.id, tileLabels.get(tile.id) ?? tile.label)}
                  onCancel={selection.cancel}
                  onDragStart={(event) => drag.startFromBank(event, tile.id)}
                />
              </li>
            );
          })}
        </ul>
        <p className="bank-hint">
          <Bilingual
            en="Drag a tile into a category, or select the tile then choose its category. Drag it back here to return it."
            da="Træk en brik til en kategori, eller vælg brikken og derefter kategorien. Træk brikken tilbage hertil for at fjerne den."
          />
        </p>
      </div>
      <Announcer message={selection.announcement} />
    </div>
  );
}
