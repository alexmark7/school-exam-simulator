import type { BrowserPreviewMaterial, Material } from '../../domain/types';
import { Bilingual } from './answer-controls';
import { browserTileStyle } from './drag-state';
import { UmlDiagram } from './UmlDiagram';

/**
 * Code and material rendering.
 *
 * Code is always rendered as inert text data inside a `<pre><code>` element.
 * React escapes every character, the content is never parsed as HTML, never
 * highlighted through injected markup, and never executed. The language is a
 * visible text label taken from the data, with `code` as the documented
 * default when a payload carries no language metadata.
 */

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
  const label = language ?? 'code';
  return (
    <figure className="code-frame" data-language={label} data-material-id={idPrefix}>
      <figcaption className="code-caption">
        {title !== undefined ? <span className="code-title">{title}</span> : null}
        <span className="code-language">{label}</span>
      </figcaption>
      <pre className="code-pre">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

/**
 * A before-state browser window, rendered from `browser-preview` material
 * data: visible text, colour, and size tiles. A `control: 'button'` tile
 * renders as a disabled button preview. Nothing here runs scripts or applies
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
                <button type="button" className="preview-button" disabled tabIndex={-1} aria-hidden="true">
                  {text}
                </button>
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
      return <p className="text-material">{material.content}</p>;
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
