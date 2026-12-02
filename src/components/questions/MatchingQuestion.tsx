import type { DragEvent } from 'react';
import type { MatchingQuestion as MatchingModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import {
  assignPlacement,
  emitZoneKeyedAnswer,
  findKeyForValue,
  placementMessage,
  readAnswerRecord,
  removalMessage,
  removeZoneAssignment,
  useDragSelection,
  writeAnswerRecord,
} from './drag-state';
import { Announcer, Bilingual, RemoveButton, TileButton, ZoneButton } from './answer-controls';

/**
 * Matching renderer: fragments as labelled drop zones, targets as a draggable
 * tile bank. The answer maps each fragment (zone) to the target (item) placed
 * in it, by stable IDs.
 *
 * Interaction parity: a target can be dragged into a zone, or selected in the
 * bank and placed with a click, Enter, or Space. Escape cancels a selection.
 * Delete/Backspace or the Remove button returns a placed target to the bank.
 * Placing into an occupied zone replaces the previous target. Unless
 * `allowReuse` is set, a target holds one fragment at a time, so placing it
 * elsewhere moves it.
 */
export function MatchingQuestion({
  question,
  answer,
  onChange,
  mode,
  feedback,
}: QuestionRendererProps<MatchingModel>) {
  const record = readAnswerRecord(answer);
  const selection = useDragSelection();
  const reuseAllowed = question.allowReuse ?? false;
  const review = mode === 'review' ? feedback : undefined;

  const targetLabels = new Map(question.targets.map((target) => [target.id, target.label]));
  const fragmentLabels = new Map(question.fragments.map((fragment) => [fragment.id, fragment.label]));
  const targetById = new Map(question.targets.map((target) => [target.id, target]));

  const place = (fragmentId: string, targetId: string) => {
    const result = assignPlacement(record, { direction: 'zone-keyed', reuseAllowed }, fragmentId, targetId);
    onChange(writeAnswerRecord(result.record));
    selection.announce(
      placementMessage(
        targetLabels.get(targetId) ?? targetId,
        fragmentLabels.get(fragmentId) ?? fragmentId,
        result.replacedItemId !== undefined ? targetLabels.get(result.replacedItemId) : undefined,
        result.movedFromZoneId !== undefined ? fragmentLabels.get(result.movedFromZoneId) : undefined,
      ),
    );
    selection.clear();
  };

  const dropPlace = (event: DragEvent<HTMLButtonElement>, fragmentId: string) => {
    event.preventDefault();
    const targetId = event.dataTransfer.getData('text/plain');
    if (!targetById.has(targetId)) {
      selection.announce('That answer option does not belong to this question.');
      return;
    }
    place(fragmentId, targetId);
  };

  const remove = (fragmentId: string) => {
    const removed = removeZoneAssignment(record, fragmentId);
    if (removed.removedItemId === undefined) return;
    emitZoneKeyedAnswer(onChange, removed.record);
    selection.announce(
      removalMessage(
        targetLabels.get(removed.removedItemId) ?? removed.removedItemId,
        fragmentLabels.get(fragmentId) ?? fragmentId,
      ),
    );
  };

  return (
    <div className="matching-question">
      <ol className="zone-list">
        {question.fragments.map((fragment) => {
          const placedTargetId = record[fragment.id];
          const placedTarget =
            placedTargetId !== undefined ? targetById.get(placedTargetId) : undefined;
          const assignment = review?.assignments?.find((entry) => entry.keyId === fragment.id);
          const reviewState =
            assignment === undefined
              ? undefined
              : assignment.correct
                ? 'correct'
                : assignment.answered
                  ? 'incorrect'
                  : 'unanswered';
          return (
            <li
              key={fragment.id}
              className="zone-row"
              data-fragment-id={fragment.id}
              data-correct={reviewState === undefined ? undefined : reviewState === 'correct' ? 'true' : 'false'}
            >
              <span className="zone-label">
                <Bilingual
                  en={fragment.code === true ? <code className="matching-code">{fragment.label}</code> : fragment.label}
                  da={fragment.labelDa}
                />
              </span>
              <ZoneButton
                zoneId={fragment.id}
                name={`Answer area for ${fragment.label}`}
                occupied={placedTargetId !== undefined}
                hasSelection={selection.selectedItemId !== null}
                onPlace={() => {
                  const selected = selection.selectedItemId;
                  if (selected !== null) {
                    place(fragment.id, selected);
                  }
                }}
                onDropItem={(event) => dropPlace(event, fragment.id)}
                onRemove={() => remove(fragment.id)}
                onCancelSelection={selection.cancel}
                onEmptyClick={() => selection.announce('Select an answer option first.')}
                reviewState={reviewState}
              >
                {placedTarget !== undefined
                  ? <Bilingual en={placedTarget.label} da={placedTarget.labelDa} />
                  : placedTargetId !== undefined
                    ? 'Previously placed answer'
                    : 'Drop or place an answer here'}
              </ZoneButton>
              {placedTarget !== undefined ? (
                <RemoveButton
                  name={`Remove ${placedTarget.label} from ${fragment.label}`}
                  onRemove={() => remove(fragment.id)}
                >
                  Remove
                </RemoveButton>
              ) : null}
              {assignment !== undefined ? (
                <p className="review-line">
                  {assignment.answered ? (assignment.correct ? 'Correct' : 'Incorrect') : 'Not answered'}
                  {` · Expected: ${targetLabels.get(assignment.expected) ?? assignment.expected}`}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
      <div className="tile-bank">
        <p className="bank-title">Answer options</p>
        <ul className="tile-list">
          {question.targets.map((target) => {
            const used = reuseAllowed ? false : findKeyForValue(record, target.id) !== undefined;
            return (
              <li key={target.id}>
                <TileButton
                  tileId={target.id}
                  label={target.label}
                  labelDa={target.labelDa}
                  selected={selection.selectedItemId === target.id}
                  usedSomewhere={used}
                  onSelect={() => selection.select(target.id, target.label)}
                  onCancel={selection.cancel}
                  onDragStart={(event) => {
                    event.dataTransfer.setData('text/plain', target.id);
                    event.dataTransfer.effectAllowed = 'copy';
                  }}
                />
              </li>
            );
          })}
        </ul>
        <p className="bank-hint">
          {reuseAllowed
            ? 'Each answer option can be used more than once.'
            : 'Each answer option can be used once.'}
        </p>
      </div>
      <Announcer message={selection.announcement} />
    </div>
  );
}
