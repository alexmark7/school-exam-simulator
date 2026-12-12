import type { DragEvent, ReactNode } from 'react';
import type { MatchingTile } from '../../domain/types';
import { danish, englishLabel } from './danish';
import { OptionText } from './FormattedText';
import { plainLabel } from './code-syntax';
import { browserTileStyle, SAFE_TILE_COLORS } from './drag-state';
import type { DropProps } from './drag-state';

/**
 * Native controls shared by every drag-capable question family.
 *
 * Bank tiles and drop zones are real `<button>`s, so click, Enter, and Space
 * all activate them natively and they are reachable by keyboard tabbing alone.
 * Escape cancels an active selection; Delete or Backspace removes the
 * assignment in the focused zone; an explicit Remove button offers the same
 * removal without a keyboard. Native HTML5 drag events are wired alongside the
 * button semantics so both interaction styles perform the same operation.
 */

export interface BilingualProps {
  en: ReactNode;
  da?: string;
  as?: 'span' | 'div';
  /** IDs let a control name itself by the English part and describe itself by the Danish. */
  enId?: string;
  daId?: string;
  className?: string;
  formatCode?: boolean;
  language?: string;
}

/** English text with its Danish translation beneath it, when one exists. */
export function Bilingual({ en, da, as = 'span', enId, daId, className, formatCode, language }: BilingualProps) {
  const Tag = as;
  const english = typeof en === 'string' ? englishLabel(en, da) : en;
  const shown = danish(english, da);
  return (
    <Tag className={className === undefined ? 'bi' : `bi ${className}`}>
      <span className="bi-en" id={enId}>
        {formatCode && typeof english === 'string' ? <OptionText text={english} language={language} /> : english}
      </span>
      {shown ? (
        <>
          {' '}
          <span className="bi-da" lang="da" id={daId}>
            {formatCode ? <OptionText text={shown} language={language} /> : shown}
          </span>
        </>
      ) : null}
    </Tag>
  );
}

/** Polite live region for placement and removal announcements. */
export function Announcer({ message }: { message: string }) {
  return (
    <div className="sr-only" role="status" aria-live="polite">
      {message}
    </div>
  );
}

export interface TileButtonProps {
  tileId: string;
  /** Full accessible name of the tile. */
  label: string;
  /** Danish text shown under the default label; never part of the accessible name. */
  labelDa?: string;
  formatCode?: boolean;
  selected: boolean;
  /** True when the tile currently holds an assignment somewhere. */
  usedSomewhere: boolean;
  onSelect: () => void;
  onCancel: () => void;
  onDragStart: (event: DragEvent<HTMLButtonElement>) => void;
  /** Optional rich content (letter, browser text, colour, size); defaults to the plain label. */
  children?: ReactNode;
}

/** One bank tile: a native button that is also natively draggable. */
export function TileButton({
  tileId,
  label,
  labelDa,
  formatCode,
  selected,
  usedSomewhere,
  onSelect,
  onCancel,
  onDragStart,
  children,
}: TileButtonProps) {
  const name = englishLabel(label, labelDa);
  return (
    <button
      type="button"
      className="tile-button"
      data-tile-id={tileId}
      data-selected={selected || undefined}
      data-used={usedSomewhere || undefined}
      draggable
      aria-pressed={selected}
      aria-label={formatCode ? plainLabel(name) : name}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onCancel();
        }
      }}
      onDragStart={onDragStart}
    >
      {children ?? <Bilingual en={label} da={labelDa} formatCode={formatCode} />}
    </button>
  );
}

export interface ZoneButtonProps {
  zoneId: string;
  /** Full accessible name of the zone, e.g. `Answer area for href="index.html"`. */
  name: string;
  describedBy?: string;
  occupied: boolean;
  /** False for zones that hold lists (categories); their removal happens per placed item. */
  removable?: boolean;
  hasSelection: boolean;
  onPlace: () => void;
  dropProps?: DropProps;
  onDragStart?: (event: DragEvent<HTMLButtonElement>) => void;
  onRemove: () => void;
  /** Clicking a filled answer with no selected tile can return it. */
  clickToRemove?: boolean;
  onCancelSelection: () => void;
  /** Clicking an empty zone with no selection. */
  onEmptyClick?: () => void;
  /** Review-mode correctness of this zone's assignment; never rendered in exam mode. */
  reviewState?: 'correct' | 'incorrect' | 'unanswered';
  className?: string;
  children: ReactNode;
}

/** One drop zone: a native button that also accepts HTML5 drops. */
export function ZoneButton({
  zoneId,
  name,
  describedBy,
  occupied,
  removable = true,
  hasSelection,
  onPlace,
  dropProps,
  onDragStart,
  onRemove,
  clickToRemove = false,
  onCancelSelection,
  onEmptyClick,
  reviewState,
  className,
  children,
}: ZoneButtonProps) {
  return (
    <button
      type="button"
      className={className === undefined ? 'zone-button' : `zone-button ${className}`}
      data-zone-id={zoneId}
      data-occupied={occupied || undefined}
      data-ready={hasSelection || undefined}
      data-correct={reviewState === undefined ? undefined : reviewState === 'correct' ? 'true' : 'false'}
      aria-label={name}
      aria-describedby={describedBy}
      draggable={onDragStart === undefined ? undefined : true}
      onDragStart={onDragStart}
      onClick={() => {
        if (hasSelection) {
          onPlace();
        } else if (clickToRemove && occupied) {
          onRemove();
        } else {
          onEmptyClick?.();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onCancelSelection();
        } else if (removable && occupied && (event.key === 'Delete' || event.key === 'Backspace')) {
          event.preventDefault();
          onRemove();
        }
      }}
      {...dropProps}
    >
      {children}
    </button>
  );
}

export interface RemoveButtonProps {
  /** Full accessible name, e.g. `Remove <tr> from Row 2`. */
  name: string;
  onRemove: () => void;
  children: ReactNode;
}

/** Explicit removal control rendered beside an occupied zone or placed tile. */
export function RemoveButton({ name, onRemove, children }: RemoveButtonProps) {
  return (
    <button type="button" className="remove-button" aria-label={name} onClick={onRemove}>
      {children}
    </button>
  );
}

/**
 * Rich content of a browser-output tile: the letter badge, the styled text,
 * and the visible colour/size metadata. Everything is data-driven text; the
 * tile is never interpreted as markup.
 */
export function BrowserTileContent({ tile }: { tile: MatchingTile }) {
  const text = typeof tile.text === 'string' ? tile.text : undefined;
  const color = typeof tile.color === 'string' ? tile.color : undefined;
  const size = typeof tile.size === 'string' ? tile.size : undefined;
  return (
    <span className="browser-tile">
      <span className="tile-letter" aria-hidden="true">
        {tile.label}
      </span>
      {text !== undefined ? (
        <span className="tile-text" style={browserTileStyle(color, size)}>
          {text}
        </span>
      ) : null}
      {color !== undefined || size !== undefined ? (
        <span className="tile-meta">
          {color !== undefined && SAFE_TILE_COLORS.has(color) ? (
            <span className="color-dot" style={{ backgroundColor: color }} aria-hidden="true" />
          ) : null}
          {color !== undefined ? <span>{color}</span> : null}
          {color !== undefined && size !== undefined ? <span aria-hidden="true">, </span> : null}
          {size !== undefined ? <span>{size}</span> : null}
        </span>
      ) : null}
    </span>
  );
}
