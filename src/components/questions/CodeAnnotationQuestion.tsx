import { Fragment, useId } from 'react';
import type { DragEvent, ReactNode } from 'react';
import type { AnnotationTarget, CodeAnnotationQuestion as CodeAnnotationModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import {
  assignPlacement,
  emitZoneKeyedAnswer,
  findKeyForValue,
  placedBlockDrag,
  placementMessage,
  readAnswerRecord,
  removalMessage,
  removeZoneAssignment,
  useDragSelection,
  writeAnswerRecord,
} from './drag-state';
import { Announcer, Bilingual, RemoveButton, TileButton, ZoneButton } from './answer-controls';

/**
 * Code annotation renderer: annotation targets anchored into the code and a
 * draggable annotation bank. The answer maps each target (zone) to the
 * annotation (item) placed on it.
 *
 * A target with a usable, non-overlapping `start`/`end` range is highlighted
 * in place as a marked, keyboard-activatable anchor. Targets without usable
 * offsets fall back to a labelled marker list under the code, so malformed or
 * partially captured data never breaks the question. Annotation placement
 * follows the same stable-ID tile model as the other drag families; each
 * annotation is placed on one target at a time and placing it elsewhere moves
 * it.
 */

interface RangedTarget {
  target: AnnotationTarget;
  marker: number;
  start: number;
  end: number;
}

interface AnnotationSegments {
  segments: Array<{ kind: 'text'; text: string } | { kind: 'target'; entry: RangedTarget; text: string }>;
  ranged: RangedTarget[];
  fallback: Array<{ target: AnnotationTarget; marker: number }>;
}

function targetLabel(target: AnnotationTarget): string {
  return target.label ?? target.id;
}

/**
 * Danish for target labels the question data can carry. Only exact known
 * generated labels and a small set of repeated authored phrases are mapped;
 * arbitrary labels keep their source text instead of being machine-guessed.
 */
const TARGET_LABELS_DA: Readonly<Record<string, string>> = {
  'the field': 'feltet',
  'the constructor': 'konstruktøren',
  'the parameter': 'parameteren',
  'the method': 'metoden',
  'the declaration': 'deklarationen',
  'the class name': 'klassenavnet',
  'the assignment': 'tildelingen',
  'the abstract method': 'den abstrakte metode',
};

function targetLabelDa(target: AnnotationTarget): string | undefined {
  const label = target.label?.trim();
  if (label === undefined || label === '') return undefined;
  const line = /^Line (\d+)$/.exec(label);
  if (line !== null) return `Linje ${line[1]}`;
  return TARGET_LABELS_DA[label];
}

/** English-first accessible name, with the Danish target label when one is known. */
function targetName(marker: number, target: AnnotationTarget): string {
  const en = `Annotation target ${marker}: ${targetLabel(target)}`;
  const da = targetLabelDa(target);
  return da === undefined ? en : `${en} / Mål ${marker}: ${da}`;
}

function buildAnnotationSegments(code: string, targets: readonly AnnotationTarget[]): AnnotationSegments {
  const entries = targets.map((target, index) => ({ target, marker: index + 1 }));

  const candidates: Array<{ target: AnnotationTarget; marker: number; start: number; end: number; valid: boolean }> =
    entries.map((entry) => {
      const { start, end } = entry.target;
      const valid =
        typeof start === 'number' &&
        typeof end === 'number' &&
        Number.isInteger(start) &&
        Number.isInteger(end) &&
        start >= 0 &&
        end > start &&
        end <= code.length;
      return {
        target: entry.target,
        marker: entry.marker,
        start: valid && typeof start === 'number' ? start : -1,
        end: valid && typeof end === 'number' ? end : -1,
        valid,
      };
    });

  // Greedy range selection in document order; overlapping or malformed ranges
  // degrade to the labelled-marker fallback instead of corrupting the code.
  const accepted: RangedTarget[] = [];
  let cursor = 0;
  candidates
    .filter((candidate) => candidate.valid)
    .sort((a, b) => a.start - b.start)
    .forEach((candidate) => {
      if (candidate.start >= cursor) {
        accepted.push({ target: candidate.target, marker: candidate.marker, start: candidate.start, end: candidate.end });
        cursor = candidate.end;
      } else {
        candidate.valid = false;
      }
    });

  const fallback = candidates
    .filter((candidate) => !candidate.valid)
    .map((candidate) => ({ target: candidate.target, marker: candidate.marker }));

  const segments: AnnotationSegments['segments'] = [];
  let textCursor = 0;
  accepted.forEach((entry) => {
    if (entry.start > textCursor) {
      segments.push({ kind: 'text', text: code.slice(textCursor, entry.start) });
    }
    segments.push({ kind: 'target', entry, text: code.slice(entry.start, entry.end) });
    textCursor = entry.end;
  });
  if (textCursor < code.length) {
    segments.push({ kind: 'text', text: code.slice(textCursor) });
  }

  return { segments, ranged: accepted, fallback };
}

export function CodeAnnotationQuestion({
  question,
  answer,
  onChange,
  mode,
  feedback,
}: QuestionRendererProps<CodeAnnotationModel>) {
  const record = readAnswerRecord(answer);
  const descriptionPrefix = useId();
  const selection = useDragSelection();
  const review = mode === 'review' ? feedback : undefined;

  const annotationById = new Map(question.annotations.map((annotation) => [annotation.id, annotation]));
  const { segments, fallback } = buildAnnotationSegments(question.code, question.targets);
  const languageLabel = question.language ?? 'code';

  const annotationLabel = (annotationId: string) =>
    annotationById.get(annotationId)?.label ?? annotationId;

  const place = (targetId: string, annotationId: string) => {
    const result = assignPlacement(
      record,
      { direction: 'zone-keyed', reuseAllowed: false },
      targetId,
      annotationId,
    );
    onChange(writeAnswerRecord(result.record));
    selection.announce(
      placementMessage(
        annotationLabel(annotationId),
        `annotation target ${targetId}`,
        result.replacedItemId !== undefined ? annotationLabel(result.replacedItemId) : undefined,
        result.movedFromZoneId !== undefined ? `annotation target ${result.movedFromZoneId}` : undefined,
      ),
    );
    selection.clear();
  };

  const dropPlace = (event: DragEvent<HTMLButtonElement>, targetId: string) => {
    event.preventDefault();
    const sourceId = drag.sourceOf(event);
    if (sourceId === targetId) return;
    const annotationId = sourceId ? record[sourceId] : event.dataTransfer.getData('text/plain');
    if (!annotationId || !annotationById.has(annotationId)) {
      selection.announce('That annotation does not belong to this question.');
      return;
    }
    place(targetId, annotationId);
  };

  const remove = (targetId: string) => {
    const removed = removeZoneAssignment(record, targetId);
    if (removed.removedItemId === undefined) return;
    emitZoneKeyedAnswer(onChange, removed.record);
    selection.announce(removalMessage(annotationLabel(removed.removedItemId), `annotation target ${targetId}`));
  };
  const drag = placedBlockDrag(descriptionPrefix, remove);

  const reviewStateFor = (targetId: string) => {
    const assignment = review?.assignments?.find((entry) => entry.keyId === targetId);
    if (assignment === undefined) return undefined;
    return assignment.correct ? 'correct' : assignment.answered ? 'incorrect' : 'unanswered';
  };

  const placedContent = (placedId: string | undefined, descriptionId: string, placeholder: ReactNode) => {
    if (placedId === undefined) return placeholder;
    const annotation = annotationById.get(placedId);
    return (
      <span id={descriptionId}>
        {annotation === undefined ? (
          <Bilingual en="Previously placed annotation" da="Tidligere placeret annotation" />
        ) : (
          <Bilingual en={annotation.label} da={annotation.labelDa} />
        )}
      </span>
    );
  };

  return (
    <div className="code-annotation">
      <div className="code-frame" data-language={languageLabel}>
        <span className="code-language">{languageLabel}</span>
        <pre className="code-pre">
          <code>
            {segments.map((segment, index) => {
              if (segment.kind === 'text') {
                return <Fragment key={index}>{segment.text}</Fragment>;
              }
              const placedId = record[segment.entry.target.id];
              const descriptionId = `${descriptionPrefix}-placed-${segment.entry.marker}`;
              return (
                <mark
                  key={index}
                  className="annotation-target"
                  data-target-id={segment.entry.target.id}
                  data-correct={
                    reviewStateFor(segment.entry.target.id) === undefined
                      ? undefined
                      : reviewStateFor(segment.entry.target.id) === 'correct'
                        ? 'true'
                        : 'false'
                  }
                >
                  <ZoneButton
                    zoneId={segment.entry.target.id}
                    name={targetName(segment.entry.marker, segment.entry.target)}
                    describedBy={placedId === undefined ? undefined : descriptionId}
                    occupied={placedId !== undefined}
                    hasSelection={selection.selectedItemId !== null}
                    onPlace={() => {
                      const selected = selection.selectedItemId;
                      if (selected !== null) {
                        place(segment.entry.target.id, selected);
                      }
                    }}
                    onDropItem={(event) => dropPlace(event, segment.entry.target.id)}
                    onDragStart={placedId ? (event) => drag.start(event, segment.entry.target.id) : undefined}
                    onRemove={() => remove(segment.entry.target.id)}
                    clickToRemove
                    onCancelSelection={selection.cancel}
                    onEmptyClick={() => selection.announce('Select an annotation first.')}
                    reviewState={reviewStateFor(segment.entry.target.id)}
                    className="annotation-anchor"
                  >
                    {placedContent(placedId, descriptionId, segment.text)}
                  </ZoneButton>
                  <sup className="target-marker" aria-hidden="true">
                    {segment.entry.marker}
                  </sup>
                </mark>
              );
            })}
          </code>
        </pre>
      </div>
      {fallback.length > 0 ? (
        <ul className="annotation-fallback">
          {fallback.map((entry) => {
            const placedId = record[entry.target.id];
            const descriptionId = `${descriptionPrefix}-placed-${entry.marker}`;
            const targetDa = targetLabelDa(entry.target);
            return (
              <li key={entry.target.id} className="fallback-target" data-target-id={entry.target.id}>
                <span className="zone-label">
                  <Bilingual
                    en={`Target ${entry.marker}: ${targetLabel(entry.target)}`}
                    da={targetDa === undefined ? undefined : `Mål ${entry.marker}: ${targetDa}`}
                  />
                </span>
                <ZoneButton
                  zoneId={entry.target.id}
                  name={targetName(entry.marker, entry.target)}
                  describedBy={placedId === undefined ? undefined : descriptionId}
                  occupied={placedId !== undefined}
                  hasSelection={selection.selectedItemId !== null}
                  onPlace={() => {
                    const selected = selection.selectedItemId;
                    if (selected !== null) {
                      place(entry.target.id, selected);
                    }
                  }}
                  onDropItem={(event) => dropPlace(event, entry.target.id)}
                  onDragStart={placedId ? (event) => drag.start(event, entry.target.id) : undefined}
                  onRemove={() => remove(entry.target.id)}
                  clickToRemove
                  onCancelSelection={selection.cancel}
                  onEmptyClick={() => selection.announce('Select an annotation first.')}
                  reviewState={reviewStateFor(entry.target.id)}
                >
                  {placedContent(
                    placedId,
                    descriptionId,
                    <Bilingual
                      en="Drop or place an annotation here"
                      da="Slip eller placer en annotation her"
                    />,
                  )}
                </ZoneButton>
                {placedId !== undefined ? (
                  <RemoveButton
                    name={`Remove ${annotationById.get(placedId)?.label ?? 'previously placed annotation'} from target ${entry.marker}`}
                    onRemove={() => remove(entry.target.id)}
                  >
                    <Bilingual en="Remove" da="Fjern" />
                  </RemoveButton>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
      <div className="tile-bank" role="group" aria-label="Annotations" {...drag.bankProps}>
        <p className="bank-title">
          <Bilingual en="Annotations" da="Annotationer" />
        </p>
        <ul className="tile-list">
          {question.annotations.map((annotation) => {
            const used = findKeyForValue(record, annotation.id) !== undefined;
            return (
              <li key={annotation.id}>
                <TileButton
                  tileId={annotation.id}
                  label={annotation.label}
                  labelDa={annotation.labelDa}
                  selected={selection.selectedItemId === annotation.id}
                  usedSomewhere={used}
                  onSelect={() => selection.select(annotation.id, annotation.label)}
                  onCancel={selection.cancel}
                  onDragStart={(event) => {
                    event.dataTransfer.setData('text/plain', annotation.id);
                    event.dataTransfer.effectAllowed = 'copy';
                  }}
                />
              </li>
            );
          })}
        </ul>
        <p className="bank-hint">
          <Bilingual
            en="Drag a label onto the code, or select it and tap a marked spot. Tap a placed label or drag it back here to remove it."
            da="Træk en markør hen på koden, eller vælg den og tryk på et markeret sted. Tryk på den placerede markør, eller træk den tilbage hertil for at fjerne den."
          />
        </p>
      </div>
      <Announcer message={selection.announcement} />
    </div>
  );
}
