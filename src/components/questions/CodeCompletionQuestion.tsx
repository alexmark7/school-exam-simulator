import { Fragment } from 'react';
import type { DragEvent } from 'react';
import type { CodeCompletionQuestion as CodeCompletionModel, CodeSlot } from '../../domain/types';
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
import { Announcer, Bilingual, TileButton, ZoneButton } from './answer-controls';

/**
 * Code completion renderer: the code as inert text with inline slot buttons,
 * plus a draggable token bank.
 *
 * The code string is split on `{{slot-id}}` placeholders. Every text segment
 * renders exactly as authored, so whitespace, delimiters, and indentation are
 * preserved; slot ids that do not exist in the question's slots render
 * literally instead of becoming interactive. The answer maps each slot (zone)
 * to the token (item) placed in it. Unless `allowTokenReuse` is set, a token
 * occupies one slot at a time and placing it elsewhere moves it.
 */

type CodeSegment = { kind: 'text'; text: string } | { kind: 'slot'; slotId: string };

function parseCodeSegments(code: string, slotIds: ReadonlySet<string>): CodeSegment[] {
  const segments: CodeSegment[] = [];
  const pattern = /\{\{([^{}]+)\}\}/g;
  let cursor = 0;
  for (const match of code.matchAll(pattern)) {
    const raw = match[0];
    const slotId = match[1].trim();
    const start = match.index ?? 0;
    if (start > cursor) {
      segments.push({ kind: 'text', text: code.slice(cursor, start) });
    }
    if (slotIds.has(slotId)) {
      segments.push({ kind: 'slot', slotId });
    } else {
      segments.push({ kind: 'text', text: raw });
    }
    cursor = start + raw.length;
  }
  if (cursor < code.length) {
    segments.push({ kind: 'text', text: code.slice(cursor) });
  }
  return segments;
}

export function CodeCompletionQuestion({
  question,
  answer,
  onChange,
  mode,
  feedback,
}: QuestionRendererProps<CodeCompletionModel>) {
  const record = readAnswerRecord(answer);
  const selection = useDragSelection();
  const reuseAllowed = question.allowTokenReuse ?? false;
  const review = mode === 'review' ? feedback : undefined;

  const slotsById = new Map<string, CodeSlot>(question.slots.map((slot) => [slot.id, slot]));
  const tokens = question.tokens ?? [];
  const typed = question.inputMode === 'typed';
  const rawAnswer = typeof answer === 'object' && answer !== null && !Array.isArray(answer) ? answer : {};
  const tokenById = new Map(tokens.map((token) => [token.id, token]));
  const segments = parseCodeSegments(question.code, new Set(slotsById.keys()));
  const languageLabel = question.language ?? 'code';
  const slotOccurrences = new Map<string, number>();
  for (const segment of segments) {
    if (segment.kind === 'slot') {
      slotOccurrences.set(segment.slotId, (slotOccurrences.get(segment.slotId) ?? 0) + 1);
    }
  }
  const linkedBlanks = new Map<string, number>();
  if (!typed) {
    for (const [id, count] of slotOccurrences) {
      if (count > 1) linkedBlanks.set(id, linkedBlanks.size + 1);
    }
  }

  const slotName = (id: string) => {
    const number = linkedBlanks.get(id);
    return number === undefined ? `Code slot ${id}` : `Linked blank ${number}`;
  };

  const tokenLabel = (tokenId: string) => tokenById.get(tokenId)?.label ?? tokenId;

  const place = (slotId: string, tokenId: string) => {
    const result = assignPlacement(record, { direction: 'zone-keyed', reuseAllowed }, slotId, tokenId);
    onChange(writeAnswerRecord(result.record));
    selection.announce(
      placementMessage(
        tokenLabel(tokenId),
        slotName(slotId),
        result.replacedItemId !== undefined ? tokenLabel(result.replacedItemId) : undefined,
        result.movedFromZoneId !== undefined ? slotName(result.movedFromZoneId) : undefined,
      ),
    );
    selection.clear();
  };

  const dropPlace = (event: DragEvent<HTMLButtonElement>, slotId: string) => {
    event.preventDefault();
    const tokenId = event.dataTransfer.getData('text/plain');
    if (!tokenById.has(tokenId)) {
      selection.announce('That token does not belong to this question.');
      return;
    }
    place(slotId, tokenId);
  };

  const remove = (slotId: string) => {
    const removed = removeZoneAssignment(record, slotId);
    if (removed.removedItemId === undefined) return;
    emitZoneKeyedAnswer(onChange, removed.record);
    selection.announce(removalMessage(tokenLabel(removed.removedItemId), slotName(slotId)));
  };

  return (
    <div className="code-completion">
      <div className="code-frame" data-language={languageLabel}>
        <span className="code-language">{languageLabel}</span>
        <pre className="code-pre">
          <code>
            {segments.map((segment, index) => {
              if (segment.kind === 'text') {
                return <Fragment key={index}>{segment.text}</Fragment>;
              }
              const slot = slotsById.get(segment.slotId);
              if (slot === undefined) {
                return <Fragment key={index}>{`{{${segment.slotId}}}`}</Fragment>;
              }
              const placedTokenId = record[segment.slotId];
              const placedToken =
                placedTokenId !== undefined ? tokenById.get(placedTokenId) : undefined;
              const assignment = review?.assignments?.find((entry) => entry.keyId === segment.slotId);
              const reviewState =
                assignment === undefined
                  ? undefined
                  : assignment.correct
                    ? 'correct'
                    : assignment.answered
                      ? 'incorrect'
                      : 'unanswered';
              if (typed) {
                const value = rawAnswer[segment.slotId];
                return (
                  <textarea
                    key={index}
                    className="typed-code-slot"
                    aria-label={`Code answer: ${slot.id}`}
                    value={typeof value === 'string' ? value : ''}
                    onChange={(event) => onChange({ ...rawAnswer, [slot.id]: event.target.value })}
                    rows={3}
                    readOnly={mode === 'review'}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                  />
                );
              }
              const linkedBlank = linkedBlanks.get(segment.slotId);
              const placedLabel = placedTokenId === undefined ? undefined : placedToken?.label ?? 'Previously placed token';
              const blankLabel = linkedBlank === undefined
                ? slot.placeholder ?? '_______'
                : [`[${linkedBlank}]`, slot.placeholder].filter(Boolean).join(' ');
              const name = slotName(segment.slotId);
              const linkedStatus = placedLabel ?? (slot.placeholder ? `empty, ${slot.placeholder}` : 'empty');
              return (
                <ZoneButton
                  key={index}
                  zoneId={segment.slotId}
                  name={linkedBlank === undefined ? name : `${name}: ${linkedStatus}`}
                  occupied={placedTokenId !== undefined}
                  hasSelection={selection.selectedItemId !== null}
                  onPlace={() => {
                    const selected = selection.selectedItemId;
                    if (selected !== null) {
                      place(segment.slotId, selected);
                    }
                  }}
                  onDropItem={(event) => dropPlace(event, segment.slotId)}
                  onRemove={() => remove(segment.slotId)}
                  onCancelSelection={selection.cancel}
                  onEmptyClick={() => selection.announce('Select a token first.')}
                  reviewState={reviewState}
                  className="code-slot"
                >
                  {placedLabel ?? blankLabel}
                </ZoneButton>
              );
            })}
          </code>
        </pre>
      </div>
      {typed && mode === 'exam' ? (
        <p className="bank-hint">Type only the missing code. Compare with the accepted snippets after submitting.</p>
      ) : null}
      {tokens.length > 0 ? (
        <div className="tile-bank">
          <p className="bank-title">Tokens</p>
          <ul className="tile-list">
            {tokens.map((token) => {
              const used = reuseAllowed ? false : findKeyForValue(record, token.id) !== undefined;
              return (
                <li key={token.id}>
                  <TileButton
                    tileId={token.id}
                    label={token.label}
                    labelDa={token.labelDa}
                    selected={selection.selectedItemId === token.id}
                    usedSomewhere={used}
                    onSelect={() => selection.select(token.id, token.label)}
                    onCancel={selection.cancel}
                    onDragStart={(event) => {
                      event.dataTransfer.setData('text/plain', token.id);
                      event.dataTransfer.effectAllowed = 'copy';
                    }}
                  />
                </li>
              );
            })}
          </ul>
          <p className="bank-hint">
            {linkedBlanks.size > 0 ? (
              <Bilingual
                en={reuseAllowed
                  ? 'Blanks with the same number share a token. You can use a token in more than one group.'
                  : 'Choose a token, then click a blank. Blanks with the same number share a token.'}
                da={reuseAllowed
                  ? 'Felter med samme nummer får den samme brik. Du kan bruge en brik i flere grupper.'
                  : 'Vælg en kodebrik, og klik på et tomt felt. Felter med samme nummer får den samme brik.'}
              />
            ) : reuseAllowed ? 'Each token can be used in more than one slot.' : 'Each token can be used in one slot.'}
          </p>
        </div>
      ) : null}
      <Announcer message={selection.announcement} />
    </div>
  );
}
