import { useState } from 'react';
import type { CSSProperties, DragEvent, HTMLAttributes } from 'react';
import type { AnswerValue, MatchingTile } from '../../domain/types';

/**
 * Shared interaction state and pure answer arithmetic for the drag-capable
 * question families (matching, categorisation, code completion, code
 * annotation, visual completion).
 *
 * Two storage directions exist in the domain answer contract:
 *
 * - `zone-keyed`: the answer maps a zone id (fragment, slot, target, cell) to
 *   the placed item id (target, token, annotation, tile). Used by matching,
 *   code completion, code annotation, and visual completion.
 * - `item-keyed`: the answer maps the item id (tile) to the zone id
 *   (category). Used by categorisation, where a tile lives in exactly one
 *   category.
 *
 * Nothing here grades, reads answer keys, mutates an incoming answer, or
 * branches on a course. Every operation returns a fresh record.
 */

/** String-record view of a keyed answer value. */
export type AnswerRecord = Record<string, string>;

export type AssignmentDirection = 'zone-keyed' | 'item-keyed';

/** Defensive reader: any answer shape collapses to its usable string entries. */
export function readAnswerRecord(answer: AnswerValue): AnswerRecord {
  if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) return {};
  const record: AnswerRecord = {};
  for (const [key, value] of Object.entries(answer)) {
    if (typeof value === 'string' && value.trim().length > 0) record[key] = value;
  }
  return record;
}

/** Emits a fresh answer record; the incoming answer is never touched. */
export function writeAnswerRecord(record: AnswerRecord): AnswerValue {
  return { ...record };
}

/**
 * Emits the next answer for a zone-keyed family (matching, code completion,
 * code annotation, visual completion): a fresh record while any assignment
 * remains, and the family's documented cleared value `null` once the last
 * assignment is removed. `null` keeps the stored answer unambiguous and is
 * reported as unanswered by the graders.
 */
export function emitZoneKeyedAnswer(
  onChange: (next: AnswerValue) => void,
  record: AnswerRecord,
): void {
  onChange(Object.keys(record).length === 0 ? null : writeAnswerRecord(record));
}

/** The key (zone or item) currently holding `value`, if any. */
export function findKeyForValue(record: AnswerRecord, value: string): string | undefined {
  return Object.keys(record).find((key) => record[key] === value);
}

export interface AssignOptions {
  direction: AssignmentDirection;
  /**
   * When false, one item holds only one assignment at a time: placing it into
   * a new zone moves it out of the previous one. When true, the item may stay
   * in several zones at once (`allowReuse` / `allowTokenReuse`).
   */
  reuseAllowed: boolean;
}

export interface AssignResult {
  record: AnswerRecord;
  /** Zone-keyed only: the previous destination item, swapped if there is a source zone. */
  replacedItemId?: string;
  /** The zone the item moved from, when placement displaced a previous assignment. */
  movedFromZoneId?: string;
}

/**
 * Places `itemId` into `zoneId` under one of the two storage directions.
 * For `item-keyed` (categorisation) the item moves between categories;
 * `reuseAllowed` is irrelevant because a tile holds one category by contract.
 */
export function assignPlacement(
  record: AnswerRecord,
  options: AssignOptions,
  zoneId: string,
  itemId: string,
  fromZoneId?: string,
): AssignResult {
  if (options.direction === 'item-keyed') {
    const currentZone = record[itemId];
    const movedFromZoneId = currentZone !== undefined && currentZone !== zoneId ? currentZone : undefined;
    return {
      record: { ...record, [itemId]: zoneId },
      ...(movedFromZoneId !== undefined ? { movedFromZoneId } : {}),
    };
  }

  const previous = record[zoneId];
  if (options.reuseAllowed && fromZoneId !== undefined && previous === itemId) {
    return { record: { ...record } };
  }
  const next: AnswerRecord = {};
  let movedFromZoneId: string | undefined;
  for (const [key, value] of Object.entries(record)) {
    if (value === itemId && key !== zoneId && (!options.reuseAllowed || key === fromZoneId)) {
      if (movedFromZoneId === undefined || key === fromZoneId) movedFromZoneId = key;
      continue;
    }
    next[key] = value;
  }
  const replacedItemId = previous !== itemId ? previous : undefined;
  if (movedFromZoneId !== undefined && replacedItemId !== undefined) {
    next[movedFromZoneId] = replacedItemId;
  }
  next[zoneId] = itemId;
  return {
    record: next,
    ...(replacedItemId !== undefined ? { replacedItemId } : {}),
    ...(movedFromZoneId !== undefined ? { movedFromZoneId } : {}),
  };
}

/** Removes a zone-keyed assignment (matching, slots, annotations, cells). */
export function removeZoneAssignment(
  record: AnswerRecord,
  zoneId: string,
): { record: AnswerRecord; removedItemId?: string } {
  const removedItemId = record[zoneId];
  if (removedItemId === undefined) return { record };
  const next: AnswerRecord = { ...record };
  delete next[zoneId];
  return { record: next, removedItemId };
}

/** Removes an item-keyed assignment (categorisation: return a tile to the bank). */
export function removeItemAssignment(
  record: AnswerRecord,
  itemId: string,
): { record: AnswerRecord; fromZoneId?: string } {
  const fromZoneId = record[itemId];
  if (fromZoneId === undefined) return { record };
  const next: AnswerRecord = { ...record };
  delete next[itemId];
  return { record: next, fromZoneId };
}

/* ------------------------------------------------------------------ *
 * Selection state and interaction announcements
 * ------------------------------------------------------------------ */

export interface DragSelection {
  /** Currently selected bank item, or null when nothing is selected. */
  selectedItemId: string | null;
  /** Toggles selection of one bank item. */
  select: (itemId: string, label: string) => void;
  /** Escape: cancels an active selection. No announcement when nothing is selected. */
  cancel: () => void;
  /** Clears the selection without announcing (used after a successful placement). */
  clear: () => void;
  /** Sets the polite live-region message directly. */
  announce: (message: string) => void;
  /** Current polite announcement; render into an `Announcer`. */
  announcement: string;
}

export function useDragSelection(): DragSelection {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const select = (itemId: string, label: string) => {
    const next = selectedItemId === itemId ? null : itemId;
    setSelectedItemId(next);
    setAnnouncement(next === null ? `Deselected "${label}".` : `Selected "${label}".`);
  };

  const cancel = () => {
    if (selectedItemId === null) return;
    setSelectedItemId(null);
    setAnnouncement('Selection cancelled.');
  };

  const clear = () => {
    setSelectedItemId(null);
  };

  const announce = (message: string) => {
    setAnnouncement(message);
  };

  return { selectedItemId, select, cancel, clear, announce, announcement };
}

/**
 * Announcements describe the operation only. They never mention correctness,
 * expectations, or accepted answers, so they are safe in strict exam mode.
 */
export function placementMessage(
  itemLabel: string,
  zoneLabel: string,
  replacedLabel?: string,
  movedFromZoneLabel?: string,
): string {
  if (movedFromZoneLabel !== undefined && replacedLabel !== undefined) {
    return `Swapped "${itemLabel}" in "${movedFromZoneLabel}" with "${replacedLabel}" in "${zoneLabel}".`;
  }
  if (movedFromZoneLabel !== undefined) {
    return `Moved "${itemLabel}" from "${movedFromZoneLabel}" to "${zoneLabel}".`;
  }
  if (replacedLabel !== undefined) {
    return `Placed "${itemLabel}" in "${zoneLabel}", replacing "${replacedLabel}".`;
  }
  return `Placed "${itemLabel}" in "${zoneLabel}".`;
}

export function removalMessage(itemLabel: string, zoneLabel: string): string {
  return `Removed "${itemLabel}" from "${zoneLabel}".`;
}

export function returnedMessage(itemLabel: string, zoneLabel: string): string {
  return `Returned "${itemLabel}" from "${zoneLabel}" to the tile bank.`;
}

export type DropProps = Pick<HTMLAttributes<HTMLElement>, 'onDragOver' | 'onDragLeave' | 'onDrop'>;

/** Bank and placed items are scoped to one rendered question, even when IDs repeat. */
export function questionDrag(instanceId: string, onReturn: (source: string) => void) {
  const suffix = encodeURIComponent(instanceId).toLowerCase();
  const placedType = `application/x-school-placed-${suffix}`;
  const bankType = `application/x-school-option-${suffix}`;
  const sourceOf = (event: DragEvent) => event.dataTransfer.getData(placedType);
  const optionOf = (event: DragEvent) => event.dataTransfer.getData(bankType);

  const dropProps = (onDrop: (event: DragEvent<HTMLElement>) => void, bank = false): DropProps => ({
    onDragOver(event) {
      const placed = event.dataTransfer.types.includes(placedType);
      if (!placed && (bank || !event.dataTransfer.types.includes(bankType))) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = placed ? 'move' : 'copy';
      event.currentTarget.dataset.dragOver = 'true';
    },
    onDragLeave(event) {
      if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
      delete event.currentTarget.dataset.dragOver;
    },
    onDrop(event) {
      delete event.currentTarget.dataset.dragOver;
      onDrop(event);
    },
  });

  return {
    sourceOf,
    optionOf,
    dropProps,
    startFromBank(event: DragEvent, itemId: string) {
      event.dataTransfer.setData(bankType, itemId);
      event.dataTransfer.effectAllowed = 'copy';
    },
    start(event: DragEvent, zoneId: string) {
      event.dataTransfer.setData(placedType, zoneId);
      event.dataTransfer.effectAllowed = 'move';
    },
    bankProps: dropProps((event) => {
      const source = sourceOf(event);
      if (!source) return;
      event.preventDefault();
      onReturn(source);
    }, true),
  };
}

/* ------------------------------------------------------------------ *
 * Display helpers shared by the renderers
 * ------------------------------------------------------------------ */

/** Humanizes a stable raw value for display: `green-border` -> `Green border`. */
export function humanizeLabel(value: string): string {
  if (!/^[\w-]+$/.test(value)) return value;
  const spaced = value.replace(/[-_]+/g, ' ').trim();
  if (spaced === '') return value;
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/**
 * Position-based answer letter, or null when the label already carries its
 * own marker or the option list is longer than the alphabet. The letter is
 * decorative: it is never part of the accessible name, the emitted answer, or
 * any grading decision, so reordered options can never change a score.
 */
export function formatOptionLetter(index: number, label: string): string | null {
  if (index < 0 || index >= 26) return null;
  if (/^[A-Za-z][.)]\s/.test(label)) return null;
  return String.fromCharCode(65 + index);
}

/**
 * Colour names that may be applied to rendered text and swatches. Imported
 * tiles are untrusted data, so only known-safe CSS colour keywords are ever
 * written into a style; anything else degrades to the default text colour.
 */
export const SAFE_TILE_COLORS: ReadonlySet<string> = new Set([
  'black',
  'white',
  'red',
  'blue',
  'green',
  'crimson',
  'orange',
  'purple',
  'teal',
  'gray',
  'grey',
  'brown',
  'pink',
  'gold',
]);

/** Text style for a browser-preview tile; unknown colours and sizes degrade silently. */
export function browserTileStyle(color?: string, size?: string): CSSProperties {
  const style: CSSProperties = {};
  if (color !== undefined && SAFE_TILE_COLORS.has(color)) {
    style.color = color;
  }
  if (size === 'large') {
    style.fontSize = '1.4rem';
    style.fontWeight = 700;
  } else if (size === 'small') {
    style.fontSize = '0.95rem';
  }
  return style;
}

/** Accessible description of a browser tile: `B: WEB1 Exam, black, large`. */
export function describeBrowserTile(tile: MatchingTile): string {
  const parts: string[] = [];
  if (typeof tile.text === 'string') parts.push(tile.text);
  if (typeof tile.color === 'string') parts.push(tile.color);
  if (typeof tile.size === 'string') parts.push(tile.size);
  return parts.length > 0 ? `${tile.label}: ${parts.join(', ')}` : tile.label;
}
