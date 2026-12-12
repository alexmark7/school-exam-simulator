import legacyWeb1ExamData from '../../reference/web1/source/web1_exam_data.json';
import type { Question } from '../domain/types';
import { WEB1_ANSWER_KEY_NOTES } from './web1/answer-key-notes';

/**
 * Legacy WEB1 data view and migration fidelity checks.
 *
 * The supplied `web1_exam_data.json` is the legacy shape: positional keys,
 * per-page code blocks, and note strings. The canonical WEB1 bank in
 * `src/data/web1/reconstructed-exam.ts` is its migration into the stable
 * domain schema, enriched with the consolidated reconstruction (tile
 * appearance metadata, layout geometry, repair provenance) that the legacy
 * file does not carry.
 *
 * This module keeps a typed view of the legacy source and verifies that the
 * migration preserved it: the same page order and titles, the same prompts,
 * every legacy option label, the same provisional keys expressed through
 * stable IDs, and every legacy source note. The fidelity checks run in
 * `tests/data/web1-content.test.ts`; the legacy file itself is never
 * modified.
 */

export interface LegacyCodeBlock {
  lang: string;
  text: string;
}

/** Legacy layout cells are [label, span] pairs per row. */
export type LegacyLayoutRow = Array<[string, number]>;

export interface LegacyQuestion {
  type: 'match' | 'matrix' | 'single' | 'multi' | 'blanks';
  prompt: string;
  labels?: string[];
  options?: string[];
  key?: number | number[] | Array<number | null>;
  note?: string;
  template?: string;
  rule?: string;
  code?: string;
  layouts?: LegacyLayoutRow[][];
  visual?: boolean;
  codeOptions?: boolean;
}

export interface LegacyPage {
  title: string;
  code: LegacyCodeBlock[];
  questions: LegacyQuestion[];
}

export const legacyWeb1Pages: LegacyPage[] = legacyWeb1ExamData as unknown as LegacyPage[];

export interface Web1MigrationDecision {
  /** Page index (0-based) and question index (0-based) in the legacy file. */
  page: number;
  question: number;
  /** Canonical question id the legacy item migrated into. */
  canonicalId: string;
  /**
   * How the legacy labels map onto the canonical payload:
   * - 'verbatim': canonical labels equal the legacy labels.
   * - 'lettered': the consolidated reconstruction adds a leading "A. " style
   *   row letter to photographed table rows; the letter is stripped when
   *   comparing. Matrix column ids are the slug of the legacy column labels.
   * - 'structured': the legacy option labels were converted into structured
   *   tile metadata (text/colour/size); key semantics are verified separately.
   */
  labels: 'verbatim' | 'lettered' | 'structured';
}

const slugId = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const stripRowLetter = (value: string): string => value.replace(/^[A-Z]\.\s+/, '');

/** Positional map from legacy page/question order to canonical stable IDs. */
export const WEB1_MIGRATION_DECISIONS: readonly Web1MigrationDecision[] = (
  [
    ...Array.from({ length: 5 }, (_, q) => ({ page: 0, question: q })),
    ...Array.from({ length: 5 }, (_, q) => ({ page: 1, question: q })),
    { page: 2, question: 0 },
    ...Array.from({ length: 5 }, (_, q) => ({ page: 3, question: q })),
    ...Array.from({ length: 5 }, (_, q) => ({ page: 4, question: q })),
    ...Array.from({ length: 3 }, (_, q) => ({ page: 5, question: q })),
    ...Array.from({ length: 2 }, (_, q) => ({ page: 6, question: q })),
    ...Array.from({ length: 2 }, (_, q) => ({ page: 7, question: q })),
    ...Array.from({ length: 3 }, (_, q) => ({ page: 8, question: q })),
    { page: 9, question: 0 },
    ...Array.from({ length: 3 }, (_, q) => ({ page: 10, question: q })),
    ...Array.from({ length: 5 }, (_, q) => ({ page: 11, question: q })),
  ] as Array<{ page: number; question: number }>
).map(({ page, question }) => ({
  page,
  question,
  canonicalId: `web1.p${String(page + 1).padStart(2, '0')}.q${String(question + 1).padStart(2, '0')}`,
  labels:
    page === 4 && question === 4
      ? ('lettered' as const)
      : page === 6 && question === 1
        ? ('lettered' as const)
        : page === 9 && question === 0
          ? ('structured' as const)
          : ('verbatim' as const),
}));

export interface Web1MigrationFinding {
  legacyPath: string;
  message: string;
}

interface Labelled {
  id: string;
  label: string;
}

function labelledCollections(question: Question): Labelled[][] {
  const collections: Labelled[][] = [];
  const push = (values: unknown) => {
    if (Array.isArray(values) && values.every((value) => typeof value === 'object' && value !== null && 'id' in value && 'label' in value)) {
      collections.push(values as Labelled[]);
    }
  };
  if ('options' in question) push(question.options);
  if ('rows' in question) push(question.rows);
  if ('fragments' in question) push(question.fragments);
  if ('targets' in question) push(question.targets);
  if ('tiles' in question) push(question.tiles);
  if ('categories' in question) push(question.categories);
  if ('tokens' in question) push(question.tokens);
  if ('annotations' in question) push(question.annotations);
  if ('choices' in question) push(question.choices);
  if ('cells' in question) push(question.cells);
  return collections;
}

/** Stable id -> label across every labelled collection of a question. */
function labelOwners(question: Question): Map<string, string> {
  const owners = new Map<string, string>();
  labelledCollections(question).forEach((collection) => {
    collection.forEach((value) => owners.set(value.id, value.label));
  });
  return owners;
}

function idForLegacyLabel(
  question: Question,
  legacyLabel: string,
  kind: Web1MigrationDecision['labels'],
): string | undefined {
  for (const [id, owned] of labelOwners(question)) {
    if (owned === undefined) continue;
    if (owned === legacyLabel) return id;
    if (kind === 'lettered' && stripRowLetter(owned) === legacyLabel) return id;
  }
  return undefined;
}

function expectedLabelMap(question: Question): Map<string, string[]> {
  /** Expected answer ids resolved to the labels they must point at, keyed by element id (or the question id). */
  const owners = labelOwners(question);
  const expected = question.grading.expected;
  const result = new Map<string, string[]>();
  const resolve = (id: string): string => owners.get(id) ?? id;
  if (expected === undefined) return result;
  if (typeof expected === 'string') {
    result.set(question.id, [resolve(expected)]);
  } else if (Array.isArray(expected) && expected.every((value) => typeof value === 'string')) {
    result.set(question.id, (expected as string[]).map(resolve));
  } else if (typeof expected === 'object') {
    for (const [key, value] of Object.entries(expected as Record<string, unknown>)) {
      if (typeof value === 'string') result.set(key, [resolve(value)]);
    }
  }
  return result;
}

/** Slot ids in canonical marker order, extracted from the {{id}} markers in the code. */
function slotIdsInOrder(question: Question): string[] {
  if (question.type !== 'code-completion') return [];
  return Array.from(question.code.matchAll(/\{\{([^}]+)\}\}/g), (match) => match[1]);
}

/**
 * Verifies that the canonical bank preserved the legacy source:
 * - pages and questions in the same order, with only documented prompt clarifications;
 * - every legacy option label present on the canonical question (unless the
 *   decision records that the labels became structured tile metadata);
 * - every legacy positional key resolving to the same answer through stable IDs;
 * - every legacy note preserved somewhere on the canonical question.
 */
export function checkWeb1MigrationFidelity(canonicalQuestions: Question[]): Web1MigrationFinding[] {
  const findings: Web1MigrationFinding[] = [];
  const byId = new Map(canonicalQuestions.map((question) => [question.id, question]));

  legacyWeb1Pages.forEach((page, pageIndex) => {
    page.questions.forEach((legacy, questionIndex) => {
      const decision = WEB1_MIGRATION_DECISIONS.find(
        (entry) => entry.page === pageIndex && entry.question === questionIndex,
      );
      const legacyPath = `legacy[${pageIndex}].questions[${questionIndex}]`;
      if (!decision) {
        findings.push({ legacyPath, message: 'No migration decision recorded for this legacy question.' });
        return;
      }
      const canonical = byId.get(decision.canonicalId);
      if (!canonical) {
        findings.push({ legacyPath, message: `Canonical question ${decision.canonicalId} is missing.` });
        return;
      }

      const expectedPrompt = WEB1_ANSWER_KEY_NOTES[canonical.id]?.prompt ?? legacy.prompt;
      if (canonical.prompt !== expectedPrompt) {
        findings.push({
          legacyPath,
          message: `Prompt wording changed: legacy "${legacy.prompt}" vs canonical "${canonical.prompt}".`,
        });
      }

      if (decision.labels !== 'structured') {
        const canonicalLabels = labelledCollections(canonical).flatMap((collection) =>
          collection.map((value) => value.label),
        );
        const matchesLegacyLabel = (legacyLabel: string): boolean =>
          decision.labels === 'lettered'
            ? canonicalLabels.some(
                (label) => label === legacyLabel || stripRowLetter(label) === legacyLabel,
              )
            : canonicalLabels.includes(legacyLabel);
        (legacy.options ?? []).forEach((legacyLabel, optionIndex) => {
          if ('columns' in canonical) {
            // Matrix columns are stable ids derived from the legacy labels.
            if (!canonical.columns.includes(slugId(legacyLabel))) {
              findings.push({
                legacyPath: `${legacyPath}.options[${optionIndex}]`,
                message: `Legacy column label "${legacyLabel}" is not preserved as column id "${slugId(legacyLabel)}".`,
              });
            }
          } else if (!matchesLegacyLabel(legacyLabel)) {
            findings.push({
              legacyPath: `${legacyPath}.options[${optionIndex}]`,
              message: `Legacy option label "${legacyLabel}" is not preserved.`,
            });
          }
        });
        (legacy.labels ?? []).forEach((legacyLabel, labelIndex) => {
          if (!matchesLegacyLabel(legacyLabel)) {
            findings.push({
              legacyPath: `${legacyPath}.labels[${labelIndex}]`,
              message: `Legacy label "${legacyLabel}" is not preserved.`,
            });
          }
        });
      }

      if (legacy.note) {
        const haystack = [
          canonical.provenance.note ?? '',
          canonical.grading.sourceNote ?? '',
          ...('rows' in canonical ? canonical.rows.map((row) => row.sourceNote ?? '') : []),
        ].join('\n');
        if (!haystack.includes(legacy.note)) {
          findings.push({
            legacyPath: `${legacyPath}.note`,
            message: `Legacy note "${legacy.note}" is not preserved.`,
          });
        }
      }

      if (canonical.grading.mode === 'ungraded') return;
      const expectedLabels = expectedLabelMap(canonical);

      if (legacy.type === 'single' && typeof legacy.key === 'number' && legacy.options) {
        const legacyLabel = legacy.options[legacy.key];
        const actual = expectedLabels.get(canonical.id)?.[0];
        if (actual !== undefined && actual !== legacyLabel) {
          findings.push({
            legacyPath,
            message: `Key mismatch: legacy expects "${legacyLabel}", canonical resolves to "${actual}".`,
          });
        }
      }

      if (legacy.type === 'multi' && Array.isArray(legacy.key) && legacy.options) {
        const legacyKeys = legacy.key as number[];
        const legacyLabels = legacyKeys.map((index) => legacy.options?.[index]).sort();
        const actual = (expectedLabels.get(canonical.id) ?? []).slice().sort();
        if (JSON.stringify(legacyLabels) !== JSON.stringify(actual)) {
          findings.push({
            legacyPath,
            message: `Multi-select key mismatch: legacy expects [${legacyLabels.join(', ')}], canonical resolves to [${actual.join(', ')}].`,
          });
        }
      }

      if (
        legacy.type === 'match' &&
        decision.labels !== 'structured' &&
        legacy.labels &&
        legacy.options &&
        Array.isArray(legacy.key)
      ) {
        const legacyKeys = legacy.key as Array<number | null>;
        legacy.labels.forEach((label, labelIndex) => {
          const legacyKey = legacyKeys[labelIndex];
          if (typeof legacyKey !== 'number') return;
          const legacyTarget = legacy.options?.[legacyKey] ?? '';
          const fragmentId = idForLegacyLabel(canonical, label, decision.labels);
          const resolved = fragmentId === undefined ? undefined : expectedLabels.get(fragmentId)?.[0];
          if (resolved !== undefined && resolved !== legacyTarget) {
            findings.push({
              legacyPath: `${legacyPath}.labels[${labelIndex}]`,
              message: `Matching key mismatch: legacy expects "${legacyTarget}", canonical resolves to "${resolved}".`,
            });
          }
        });
      }

      if (legacy.type === 'matrix' && legacy.labels && legacy.options && Array.isArray(legacy.key)) {
        const legacyKeys = legacy.key as Array<number | null>;
        legacy.labels.forEach((label, labelIndex) => {
          const legacyKey = legacyKeys[labelIndex];
          if (typeof legacyKey !== 'number') return;
          const legacyColumn = slugId(legacy.options?.[legacyKey] ?? '');
          const rowId = idForLegacyLabel(canonical, label, decision.labels);
          const resolved = rowId === undefined ? undefined : expectedLabels.get(rowId)?.[0];
          if (resolved !== undefined && resolved !== legacyColumn) {
            findings.push({
              legacyPath: `${legacyPath}.labels[${labelIndex}]`,
              message: `Matrix key mismatch: legacy expects "${legacyColumn}", canonical resolves to "${resolved}".`,
            });
          }
        });
      }

      if (legacy.type === 'blanks' && legacy.options && Array.isArray(legacy.key) && legacy.template) {
        const legacyKeys = legacy.key as number[];
        const slotIds = slotIdsInOrder(canonical);
        legacyKeys.forEach((tokenIndex, slotIndex) => {
          if (typeof tokenIndex !== 'number' || slotIndex >= slotIds.length) return;
          const legacyToken = legacy.options?.[tokenIndex] ?? '';
          const slotId = slotIds[slotIndex];
          const resolved = expectedLabels.get(slotId)?.[0];
          if (resolved !== undefined && resolved !== legacyToken) {
            findings.push({
              legacyPath: `${legacyPath}.key[${slotIndex}]`,
              message: `Token key mismatch at slot ${slotIndex + 1}: legacy expects "${legacyToken}", canonical resolves to "${resolved}".`,
            });
          }
        });
      }
    });
  });

  return findings;
}
