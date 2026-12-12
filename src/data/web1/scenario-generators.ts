import type { QuestionGenerator } from '../../domain/types';
import { generateWeb1MockPage, WEB1_MOCK_PAGE_COUNT } from '../generate-web1-mock';
import { withScenarioDanish } from './scenario-danish';

/**
 * The items of each generated WEB1 mock page whose content changes with the
 * seed: they read the page's generated code, or vary their own values. A
 * scenario generator rebuilds them, with the page's materials, for every
 * drawn mock.
 */
export const WEB1_SCENARIO_ITEMS: Readonly<Record<string, readonly string[]>> = {
  '01': ['q01', 'q02', 'q03'],
  '02': ['q01', 'q03'],
  '03': ['q01'],
  '04': ['q01', 'q02'],
  '05': ['q01', 'q02'],
  '06': ['q01'],
  '07': ['q01'],
  '08': ['q01'],
  '09': ['q01', 'q02'],
  '10': ['q01'],
  '11': ['q01'],
  '12': ['q01'],
};

/**
 * The complete live page sets. Version 3 fills every benchmark slot with a
 * cohesive page-local question, so the drawn mock no longer needs random pool
 * fillers. The counts mirror the reconstructed benchmark:
 * [5, 5, 1, 5, 5, 3, 2, 2, 3, 1, 3, 5].
 */
export const WEB1_SCENARIO_ITEMS_V3: Readonly<Record<string, readonly string[]>> = {
  '01': ['q01', 'q02', 'q03', 'q04', 'q05'],
  '02': ['q01', 'q02', 'q03', 'q04', 'q05'],
  '03': ['q01'],
  '04': ['q01', 'q02', 'q03', 'q04', 'q05'],
  '05': ['q01', 'q02', 'q03', 'q04', 'q05'],
  '06': ['q01', 'q02', 'q03'],
  '07': ['q01', 'q02'],
  '08': ['q01', 'q02'],
  '09': ['q01', 'q02', 'q03'],
  '10': ['q01'],
  '11': ['q01', 'q02', 'q03'],
  '12': ['q01', 'q02', 'q03', 'q04', 'q05'],
};

/** The benchmark page counts, kept beside the live item lists. */
export const WEB1_SCENARIO_PAGE_COUNTS = [5, 5, 1, 5, 5, 3, 2, 2, 3, 1, 3, 5] as const;

/** The version 3 item IDs, e.g. `web1.gen.p02.q05`. */
export const WEB1_SCENARIO_QUESTION_IDS_V3 = new Set(
  Object.entries(WEB1_SCENARIO_ITEMS_V3).flatMap(([nn, items]) =>
    items.map((item) => `web1.gen.p${nn}.${item}`),
  ),
);

/** Generated-bank IDs of the scenario items, e.g. `web1.gen.p02.q01`. */
export const WEB1_SCENARIO_QUESTION_IDS = new Set(
  Object.entries(WEB1_SCENARIO_ITEMS).flatMap(([nn, items]) =>
    items.map((item) => `web1.gen.p${nn}.${item}`),
  ),
);

function rename<T>(value: T, from: string, to: string): T {
  if (typeof value === 'string') return value.replaceAll(from, to) as T;
  if (Array.isArray(value)) return value.map((item) => rename(item, from, to)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, rename(item, from, to)]),
    ) as T;
  }
  return value;
}

function scenarioGenerator(pageIndex: number, version: 1 | 2 | 3): QuestionGenerator {
  const nn = String(pageIndex + 1).padStart(2, '0');
  const prefix = `web1.gen.p${nn}.`;
  const selectedItems = version === 3 ? WEB1_SCENARIO_ITEMS_V3[nn] : WEB1_SCENARIO_ITEMS[nn];
  const items = new Set(selectedItems.map((item) => `${prefix}${item}`));
  const sample = generateWeb1MockPage('topics', pageIndex);
  return {
    id: `web1.scenario.page-${nn}@${version}`,
    topics: [...new Set(sample.questions.flatMap((question) => question.topics))],
    typeKey: 'case',
    build: (seed, instanceId) => {
      const { page, questions } = generateWeb1MockPage(seed, pageIndex, version);
      return rename(
        {
          questions: questions.filter((question) => items.has(question.id)).map(withScenarioDanish),
          materials: page.materials ?? [],
        },
        prefix,
        `${instanceId}.`,
      );
    },
  };
}

const revisedPageIndexes = new Set([0, 1, 2, 3, 5, 7, 9]);

/** Every page now uses the complete version 3 set, so no random fillers are needed. */
export const web1ScenarioGenerators = Array.from(
  { length: WEB1_MOCK_PAGE_COUNT },
  (_, index) => scenarioGenerator(index, 3),
);

/**
 * Old builds stay registered for saved attempts: the v1 page for every page,
 * and the v2 page for the pages that used it before version 3.
 */
export const archivedWeb1ScenarioGenerators = [
  ...Array.from({ length: WEB1_MOCK_PAGE_COUNT }, (_, index) => scenarioGenerator(index, 1)),
  ...[...revisedPageIndexes].map((index) => scenarioGenerator(index, 2)),
];
