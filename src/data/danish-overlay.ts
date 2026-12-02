import type { Question } from '../domain/types';

/**
 * Danish for questions written before the bilingual builders, keyed by
 * question ID, then by the field path the Danish gate reports: `promptDa`,
 * `explanationDa`, `options.<id>`, `rows.<id>`, `columns.<English column>`,
 * `fragments.<id>`, `targets.<id>`, `tiles.<id>`, `categories.<id>`,
 * `annotations.<id>` or `choices.<id>`. Display-only: English text, IDs and
 * answer keys never change.
 */
export type DanishOverlay = Readonly<Record<string, Readonly<Record<string, string>>>>;

const withLabels = <Item extends { id: string; labelDa?: string }>(
  items: readonly Item[],
  kind: string,
  fields: Readonly<Record<string, string>>,
): Item[] => items.map((item) => (fields[`${kind}.${item.id}`] ? { ...item, labelDa: fields[`${kind}.${item.id}`] } : item));

export function withDanish<Q extends Question>(question: Q, overlay: DanishOverlay): Q {
  const entry = overlay[question.id];
  if (!entry) return question;
  // Untranslated placeholders never count as Danish.
  const fields = Object.fromEntries(Object.entries(entry).filter(([, value]) => value.trim() !== '' && value.trim() !== 'TODO'));
  const next = { ...question } as Question;
  if (fields.promptDa) next.promptDa = fields.promptDa;
  if (fields.explanationDa) next.explanationDa = fields.explanationDa;
  switch (next.type) {
    case 'single-select':
    case 'multi-select':
      next.options = withLabels(next.options, 'options', fields);
      break;
    case 'matrix':
      next.rows = withLabels(next.rows, 'rows', fields);
      if (next.columns.some((column) => fields[`columns.${column}`])) {
        next.columnsDa = next.columns.map((column, index) => fields[`columns.${column}`] ?? next.columnsDa?.[index] ?? column);
      }
      break;
    case 'matching':
      next.fragments = withLabels(next.fragments, 'fragments', fields);
      next.targets = withLabels(next.targets, 'targets', fields);
      break;
    case 'categorisation':
      next.tiles = withLabels(next.tiles, 'tiles', fields);
      next.categories = withLabels(next.categories, 'categories', fields);
      break;
    case 'code-annotation':
      next.annotations = withLabels(next.annotations, 'annotations', fields);
      break;
    case 'visual-choice':
      next.choices = withLabels(next.choices, 'choices', fields);
      break;
    default:
      break;
  }
  return next as Q;
}
