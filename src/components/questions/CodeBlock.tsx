import { useMemo, type ReactNode } from 'react';
import type { BrowserPreviewMaterial, Material } from '../../domain/types';
import { Bilingual } from './answer-controls';
import { displayedCodeLanguage, highlightCode, type CodeToken } from './code-syntax';
import { browserTileStyle } from './drag-state';
import { UmlDiagram } from './UmlDiagram';
import './code-syntax.css';

/** Renders source text, clipping the original token ranges to this slice. */
export function CodeText({
  code,
  tokens,
  start = 0,
}: {
  code: string;
  tokens?: readonly CodeToken[];
  start?: number;
}) {
  if (!code || !tokens?.length) return code;

  const end = start + code.length;
  const pieces: ReactNode[] = [];
  let cursor = 0;

  for (const token of tokens) {
    if (token.end <= start) continue;
    if (token.start >= end) break;

    const from = Math.max(start, token.start) - start;
    const to = Math.min(end, token.end) - start;
    if (cursor < from) pieces.push(code.slice(cursor, from));
    pieces.push(
      <span className={token.className} key={token.start}>
        {code.slice(from, to)}
      </span>,
    );
    cursor = to;
  }

  if (!pieces.length) return code;
  if (cursor < code.length) pieces.push(code.slice(cursor));
  return pieces;
}

/** Displays code as inert React text and preserves the original language label. */
export function CodeBlock({
  code,
  language,
  title,
  idPrefix,
}: {
  code: string;
  language?: string;
  title?: string;
  idPrefix?: string;
}) {
  const displayLanguage = displayedCodeLanguage(code, language);
  const label = displayLanguage ?? 'code';
  const tokens = useMemo(() => highlightCode(code, displayLanguage), [code, displayLanguage]);
  return (
    <figure className="code-frame" data-language={label} data-material-id={idPrefix}>
      <figcaption className="code-caption">
        {title !== undefined ? <span className="code-title">{title}</span> : null}
        <span className="code-language">{label}</span>
      </figcaption>
      <pre className="code-pre">
        <code><CodeText code={code} tokens={tokens} /></code>
      </pre>
    </figure>
  );
}

/**
 * A before-state browser window, rendered from `browser-preview` material
 * data: visible text, colour, and size tiles. A `control: 'button'` tile
 * renders as a labelled, static button preview. Nothing here runs scripts or applies
 * an after state; the learner composes the after state themselves.
 */
export function BrowserPreview({
  material,
  idPrefix,
}: {
  material: BrowserPreviewMaterial;
  idPrefix?: string;
}) {
  return (
    <figure
      className="browser-preview"
      data-material-id={idPrefix}
      style={material.viewport === undefined ? undefined : { maxWidth: `${material.viewport.width}px` }}
    >
      <figcaption className="browser-caption">
        {material.title !== undefined ? (
          <Bilingual en={material.title} da={material.titleDa} />
        ) : (
          <Bilingual en="Browser window" da="Browservindue" />
        )}
      </figcaption>
      <div className="browser-chrome" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <ul className="browser-tiles">
        {material.tiles.map((tile, index) => {
          const text = typeof tile.text === 'string' ? tile.text : '';
          const color = typeof tile.color === 'string' ? tile.color : undefined;
          const size = typeof tile.size === 'string' ? tile.size : undefined;
          const control = typeof tile.control === 'string' ? tile.control : undefined;
          const key = typeof tile.id === 'string' ? tile.id : `preview-tile-${index}`;
          return (
            <li key={key} className="browser-tile-row">
              {control === 'button' ? (
                <span className="preview-button">
                  {text}<span className="sr-only"> (button preview)</span>
                </span>
              ) : (
                <span className="tile-text" style={browserTileStyle(color, size)}>
                  {text}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

/** Renders one material of any type; unknown material types degrade honestly. */
export function MaterialView({ material, idPrefix }: { material: Material; idPrefix?: string }) {
  switch (material.type) {
    case 'uml':
      return <UmlDiagram material={material} />;
    case 'code':
      return <CodeBlock code={material.content} language={material.language} title={material.title} idPrefix={idPrefix} />;
    case 'browser-preview':
      return <BrowserPreview material={material} idPrefix={idPrefix} />;
    case 'text':
      return (
        <>
          <p className="text-material">{material.content}</p>
          {material.contentDa ? <p className="text-material bi-da" lang="da">{material.contentDa}</p> : null}
        </>
      );
    default:
      return (
        <p
          role="note"
          className="material-fallback"
          aria-label={`This ${material.type} material is not shown by this version of the app.`}
        >
          This {material.type} material is not shown by this version of the app.
        </p>
      );
  }
}
