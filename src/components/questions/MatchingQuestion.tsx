import { useId, type DragEvent } from 'react';
import type { MatchingQuestion as MatchingModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import {
  assignPlacement,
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
import { Announcer, Bilingual, RemoveButton, TileButton, ZoneButton } from './answer-controls';
import { FormattedText } from './FormattedText';
import { CodeText } from './CodeBlock';
import { highlightCode, plainLabel } from './code-syntax';
import { danish, englishLabel } from './danish';

/**
 * Matching renderer: fragments as labelled drop zones, targets as a draggable
 * tile bank. The answer maps each fragment (zone) to the target (item) placed
 * in it, by stable IDs.
 *
 * Interaction parity: a target can be dragged into a zone, or selected in the
 * bank and placed with a click, Enter, or Space. Escape cancels a selection.
 * Delete/Backspace or the Remove button returns a placed target to the bank.
 * Moving a placed target into an occupied zone swaps the two targets.
 * Unless `allowReuse` is set, selecting a used target in the bank moves it
 * from its current fragment.
 */
export function MatchingQuestion({
  question,
  answer,
  onChange,
  mode,
  feedback,
}: QuestionRendererProps<MatchingModel>) {
  const record = readAnswerRecord(answer);
  const instanceId = useId();
  const selection = useDragSelection();
  const reuseAllowed = question.allowReuse ?? false;
  const review = mode === 'review' ? feedback : undefined;

  const targetLabels = new Map(question.targets.map(({ id, label, labelDa }) => [id, englishLabel(label, labelDa)]));
  const fragmentLabels = new Map(question.fragments.map(({ id, label, labelDa }) => [id, englishLabel(label, labelDa)]));
  const targetById = new Map(question.targets.map((target) => [target.id, target]));

  const place = (fragmentId: string, targetId: string, from?: string) => {
    const result = assignPlacement(record, { direction: 'zone-keyed', reuseAllowed }, fragmentId, targetId, from);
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

  const dropPlace = (event: DragEvent, fragmentId: string) => {
    const from = drag.sourceOf(event);
    if (from === fragmentId) return;
    const targetId = from ? record[from] : drag.optionOf(event);
    if (!targetId || !targetById.has(targetId)) {
      selection.announce('That answer option does not belong to this question.');
      return;
    }
    event.preventDefault();
    place(fragmentId, targetId, from || undefined);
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
  const drag = questionDrag(instanceId, remove);

  return (
    <div className="matching-question">
      <ol className="zone-list">
        {question.fragments.map((fragment) => {
          const fragmentName = fragment.code ? fragment.label : plainLabel(fragmentLabels.get(fragment.id) ?? fragment.label);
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
              {...drag.dropProps((event) => dropPlace(event, fragment.id))}
            >
              <span className="zone-label">
                <Bilingual
                  en={fragment.code === true
                    ? <code className="matching-code"><CodeText code={fragment.label} tokens={highlightCode(fragment.label)} /></code>
                    : fragment.label}
                  da={danish(fragment.label, fragment.labelDa)}
                  formatCode={!fragment.code}
                />
              </span>
              <ZoneButton
                zoneId={fragment.id}
                name={`Answer area for ${fragmentName}`}
                occupied={placedTargetId !== undefined}
                hasSelection={selection.selectedItemId !== null}
                onPlace={() => {
                  const selected = selection.selectedItemId;
                  if (selected !== null) {
                    place(fragment.id, selected);
                  }
                }}
                onDragStart={placedTargetId ? (event) => drag.start(event, fragment.id) : undefined}
                onRemove={() => remove(fragment.id)}
                clickToRemove
                onCancelSelection={selection.cancel}
                onEmptyClick={() => selection.announce('Select an answer option first.')}
                reviewState={reviewState}
              >
                {placedTarget !== undefined
                  ? <Bilingual en={placedTarget.label} da={placedTarget.labelDa} formatCode />
                  : placedTargetId !== undefined
                    ? 'Previously placed answer'
                    : 'Drop or place an answer here'}
              </ZoneButton>
              {placedTarget !== undefined ? (
                <RemoveButton
                  name={`Remove ${plainLabel(targetLabels.get(placedTarget.id) ?? placedTarget.label)} from ${fragmentName}`}
                  onRemove={() => remove(fragment.id)}
                >
                  Remove
                </RemoveButton>
              ) : null}
              {assignment !== undefined ? (
                <p className="review-line">
                  {assignment.answered ? (assignment.correct ? 'Correct' : 'Incorrect') : 'Not answered'}
                  {' · Expected: '}
                  <FormattedText text={targetLabels.get(assignment.expected) ?? assignment.expected} />
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
      <div className="tile-bank" role="group" aria-label="Answer options" {...drag.bankProps}>
        <p className="bank-title"><Bilingual en="Answer options" da="Svarmuligheder" /></p>
        <ul className="tile-list">
          {question.targets.map((target) => {
            const used = reuseAllowed ? false : findKeyForValue(record, target.id) !== undefined;
            return (
              <li key={target.id}>
                <TileButton
                  formatCode
                  tileId={target.id}
                  label={target.label}
                  labelDa={target.labelDa}
                  selected={selection.selectedItemId === target.id}
                  usedSomewhere={used}
                  onSelect={() => selection.select(target.id, plainLabel(targetLabels.get(target.id) ?? target.label))}
                  onCancel={selection.cancel}
                  onDragStart={(event) => drag.startFromBank(event, target.id)}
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
