import { createRng, hashString, type Rng } from '../core/random';
import type { Exam, ExamBlueprint, ExamPage, Material, Question, QuestionBank } from '../domain/types';
import { additionalMockQuestions } from './web1/additional-mock-questions';
import { generatedPromptsDa } from './web1/prompts-da';
import {
  option,
  tile,
  web1Bank,
  web1Blueprint,
  web1Exam,
  web1Page,
  web1Provenance,
  web1Single,
  web1Matrix,
  web1Matching,
  web1Categorisation,
  web1CodeCompletion,
  web1VisualChoice,
  web1VisualCompletion,
} from './web1/question-builders';

/**
 * Seeded generation for the WEB1 mock exam.
 *
 * The generated mock mirrors the 12-page exam structure with new scenarios,
 * grouped around shared page materials, and pulls in note-backed concepts the
 * photographed exam does not cover. Everything a learner sees is derived from
 * a single attempt seed:
 *
 * - `deriveQuestionSeed(attemptSeed, baseQuestionId)` produces the per-item
 *   seed string `web1:v1:<attemptSeed>:<baseQuestionId>`.
 * - The same seed always reproduces the same item IDs, prompts, and answers.
 * - A different seed produces a changed but valid variation: option and
 *   target order, matrix column order, token-bank order, product values and
 *   indexes, CSS values, viewport thresholds, Grid dimensions, form
 *   patterns and candidate values, JavaScript names and values, click
 *   counts, DOM text, and JSON records.
 * - Every answer is recomputed from the generated scenario; no key is ever
 *   copied from a previous variation.
 *
 * Answer option IDs are derived from option content (never from
 * "correct/valid" wording), so shuffling option order can never change which
 * ID is expected.
 */

/* ------------------------------------------------------------------ *
 * Deterministic randomness
 * ------------------------------------------------------------------ */

export { createRng, hashString };
export type { Rng };

/** Per-item deterministic seed, per the WEB1 migration map. */
export function deriveQuestionSeed(attemptSeed: string, baseQuestionId: string): string {
  return `web1:v1:${attemptSeed}:${baseQuestionId}`;
}

const slug = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const NOTE_ANALYSIS_HTML_CSS = 'reports/web1-note-analysis.md#html-css-and-accessibility';
const NOTE_ARCHIVE_HTML_CSS =
  '/home/alex/Documents/Web Notes Research Archive/2026-11-09-before-simplification/HTML, CSS, and Web Design/';
const NOTE_ANALYSIS_JS = 'reports/web1-note-analysis.md#javascript';
const NOTE_ARCHIVE_JS =
  '/home/alex/Documents/Web Notes Research Archive/2026-11-09-before-simplification/JavaScript/';
const NOTE_REVISED_SNAPSHOT =
  '/home/alex/Documents/Web Notes Research Archive/2026-11-09/ (revised topic/session material; preferred snapshot)';

const beyondExamNote =
  'Generated from the course note archive; this concept may exceed the photographed WEB1 exam scope.';

/* ------------------------------------------------------------------ *
 * Generated question specs
 * ------------------------------------------------------------------ */

export interface GeneratedQuestionSpec {
  promptDa?: string;
  id: string;
  /** Stable family id recorded in provenance and used to derive the seed. */
  baseId: string;
  topics: string[];
  sourceRefs: string[];
  learningObjective: string;
  note?: string;
  difficulty?: Question['difficulty'];
  /** Produces the question draft; provenance is filled by the assembler. */
  create: (rng: Rng) => Question;
}

export interface GeneratedPageSpec {
  id: string;
  title: string;
  baseId: string;
  /** Builds the shared page materials and returns this page's question specs. */
  build: (rng: Rng, version: 1 | 2) => { materials: Material[]; questions: GeneratedQuestionSpec[] };
}

const PLACEHOLDER = web1Provenance('generated');

/* ------------------------------------------------------------------ *
 * Page 1 - HTML Fundamentals
 * ------------------------------------------------------------------ */

const SEMANTIC_ELEMENTS = ['<nav>', '<main>', '<header>', '<section>', '<article>', '<footer>'] as const;
const NON_SEMANTIC_ELEMENTS = ['<div>', '<span>'] as const;
const NESTING_TEXTS = [
  'Registration closes on 1 October.',
  'Doors open at 9:00 AM.',
  'Seats are limited this year.',
  'The workshop starts on Friday.',
] as const;
const NESTING_ELEMENTS = [
  { open: '<b>', close: '</b>', effect: 'bold', effectDa: 'med fed skrift', id: 'b' },
  { open: '<i>', close: '</i>', effect: 'italic', effectDa: 'med kursiv', id: 'i' },
  { open: '<u>', close: '</u>', effect: 'underlined', effectDa: 'understreget', id: 'u' },
  { open: '<em>', close: '</em>', effect: 'emphasized', effectDa: 'betonet', id: 'em' },
  { open: '<strong>', close: '</strong>', effect: 'strongly important', effectDa: 'markeret som særlig vigtig', id: 'strong' },
  { open: '<mark>', close: '</mark>', effect: 'highlighted', effectDa: 'fremhævet med markering', id: 'mark' },
] as const;

function page01(rng: Rng, version: 1 | 2): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const semanticPicks = rng.shuffle(SEMANTIC_ELEMENTS).slice(0, 3);
  const tiles = rng.shuffle([...semanticPicks, ...NON_SEMANTIC_ELEMENTS]);
  const expectedCategorisation: Record<string, string> = {};
  tiles.forEach((element) => {
    expectedCategorisation[`tile-${slug(element)}`] = (SEMANTIC_ELEMENTS as readonly string[]).includes(element)
      ? 'category-semantic'
      : 'category-non-semantic';
  });

  const pageFile = rng.pick(['schedule.html', 'program.html', 'speakers.html']);
  const contactMail = rng.pick(['info@webdevsummit.com', 'team@devharbor.io', 'hello@codecamp.dk']);
  const anchorId = rng.pick(['registration', 'tickets', 'venue']);
  const externalSite = rng.pick(['https://www.webdevsummit.com', 'https://devharbor.io', 'https://codecamp.dk']);

  const nestingChoice = rng.shuffle([...NESTING_ELEMENTS]).slice(0, 3);
  const nestingText = rng.pick(NESTING_TEXTS);
  const distractorTokens = rng
    .shuffle(NESTING_ELEMENTS.filter((element) => !nestingChoice.includes(element)))
    .slice(0, 2);
  const requiredElements = nestingChoice.map((element) => element.open).sort().join(', ');

  return {
    materials: [],
    questions: [
      {
        id: 'web1.gen.p01.q01',
        baseId: 'web1.gen.p01.semantic-elements',
        topics: ['web1.html-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: semantic HTML)`],
        learningObjective: 'Classify HTML elements as semantic or non-semantic by the meaning they convey.',
        difficulty: 'introductory',
        create: () =>
          web1Categorisation('web1.gen.p01.q01', {
            prompt: 'Classify the following HTML elements as semantic or non-semantic.',
            topics: ['web1.html-fundamentals'],
            provenance: PLACEHOLDER,
            tiles: tiles.map((element) => tile(`tile-${slug(element)}`, element)),
            categories: [tile('category-semantic', 'Semantic'), tile('category-non-semantic', 'Non-semantic')],
            grading: { mode: 'categorisation', maxPoints: 1, expected: expectedCategorisation },
          }),
      },
      {
         id: 'web1.gen.p01.q02',
        ...(version === 2 ? {
          promptDa: 'Antag, at dokumentet bruger sin egen URL som base, og at mailhåndtering er konfigureret. Match hvert link med den handling, det beder om.',
        } : {}),
        baseId: 'web1.gen.p01.link-behaviour',
        topics: ['web1.html-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: links and URL forms)`],
        learningObjective: 'Predict what happens when different href forms and target attributes are clicked.',
        difficulty: 'introductory',
        create: () =>
          web1Matching('web1.gen.p01.q02', {
            prompt: version === 2
              ? 'Assume the document uses its own URL as its base and has a mail handler configured. Match each link with the behavior it requests.'
              : 'Match each HTML <a> element with what happens when it is clicked.',
            topics: ['web1.html-fundamentals'],
            provenance: PLACEHOLDER,
            fragments: [
              tile(`frag-page`, `href="${pageFile}"`),
              tile(`frag-mailto`, `href="mailto:${contactMail}"`),
              tile(`frag-anchor`, `href="#${anchorId}"`),
              tile(
                'frag-external',
                `href="${externalSite}" target="_blank"`,
              ),
            ],
            targets: [
              tile('target-new-tab', version === 2 ? 'Opens in a new tab or window' : 'Opens a new browser tab'),
              tile('target-section', 'Navigates to a section on the same page'),
              tile('target-email', version === 2 ? 'Uses the configured mail handler' : 'Opens the default email application'),
              tile('target-page', 'Navigates to another page on the same website'),
            ],
            oneToOne: true,
            grading: {
              mode: 'matching',
              maxPoints: 1,
              expected: {
                'frag-page': 'target-page',
                'frag-mailto': 'target-email',
                'frag-anchor': 'target-section',
                'frag-external': 'target-new-tab',
              },
            },
          }),
      },
      {
        id: 'web1.gen.p01.q03',
        promptDa: version === 2
          ? `Omgiv teksten med disse tre elementer: ${requiredElements}. Du bestemmer rækkefølgen af starttaggene. Luk de inderste elementer først.`
          : `Placér HTML-tags, så de er korrekt indlejret. Teksten "${nestingText}" skal vises sådan: ${nestingChoice.map((element) => element.effectDa).join(', ')}.`,
        baseId: 'web1.gen.p01.nesting',
        topics: ['web1.html-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: document structure and nesting)`],
        learningObjective: 'Nest inline HTML elements correctly, closing tags in the reverse opening order.',
        difficulty: 'intermediate',
        create: () =>
          web1CodeCompletion('web1.gen.p01.q03', {
            prompt: version === 2
              ? `Wrap the text in these three elements: ${requiredElements}. Choose any opening order and close the innermost elements first.`
              : `Arrange the HTML tags so that they are nested correctly. The text "${nestingText}" should be ${nestingChoice
                .map((element) => element.effect)
                .join(', ')}.`,
            topics: ['web1.html-fundamentals'],
            provenance: PLACEHOLDER,
            code: `<p>\n    {{slot-01}}{{slot-02}}{{slot-03}}${nestingText}{{slot-04}}{{slot-05}}{{slot-06}}\n</p>`,
            slots: [
              { id: 'slot-01', placeholder: '___' },
              { id: 'slot-02', placeholder: '___' },
              { id: 'slot-03', placeholder: '___' },
              { id: 'slot-04', placeholder: '___' },
              { id: 'slot-05', placeholder: '___' },
              { id: 'slot-06', placeholder: '___' },
            ],
            tokens: rng.shuffle([
              ...nestingChoice.flatMap((element) => [
                tile(`token-${element.id}-open`, element.open),
                tile(`token-${element.id}-close`, element.close),
              ]),
              ...distractorTokens.flatMap((element) => [
                tile(`token-${element.id}-open`, element.open),
                tile(`token-${element.id}-close`, element.close),
              ]),
            ]),
            grading: {
              mode: 'code-slots',
              maxPoints: 1,
              expected: nestingExpected(nestingChoice, 0),
              acceptedAlternatives: [1, 2, 3, 4, 5].map((permutation) =>
                nestingExpected(nestingChoice, permutation),
              ),
              sourceNote:
                'Any nesting order of the three opening tags is accepted as long as the closing tags appear in the reverse order.',
            },
          }),
      },
    ],
  };
}

/** Slot map for the given opening-order permutation of the chosen elements. */
function nestingExpected(
  elements: ReadonlyArray<{ open: string; close: string; id: string }>,
  permutation: number,
): Record<string, string> {
  const order = permutations(elements.length)[permutation];
  const result: Record<string, string> = {};
  order.forEach((elementIndex, position) => {
    result[`slot-0${position + 1}`] = `token-${elements[elementIndex].id}-open`;
  });
  [...order].reverse().forEach((elementIndex, position) => {
    result[`slot-0${position + 4}`] = `token-${elements[elementIndex].id}-close`;
  });
  return result;
}

/** All permutations of indexes 0..count-1, in a deterministic order. */
function permutations(count: number): number[][] {
  const results: number[][] = [];
  const current: number[] = [];
  const used = new Set<number>();
  const walk = () => {
    if (current.length === count) {
      results.push([...current]);
      return;
    }
    for (let index = 0; index < count; index += 1) {
      if (used.has(index)) continue;
      used.add(index);
      current.push(index);
      walk();
      current.pop();
      used.delete(index);
    }
  };
  walk();
  return results;
}

/* ------------------------------------------------------------------ *
 * Page 2 - CSS Fundamentals
 * ------------------------------------------------------------------ */

function page02(rng: Rng, version: 1 | 2): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const siteName = rng.pick(['Harbor Cafe', 'Northside Books', 'Copper Kettle', 'Maple Studio']);
  const className = rng.pick(['content', 'card', 'panel']);
  const idName = rng.pick(['products', 'gallery', 'menu']);
  const width = rng.pick([80, 100, 120, 140]);
  const padding = rng.pick([5, 10, 15, 20]);
  const border = rng.pick([1, 2, 5, 10]);
  const sheetColor = rng.pick(['blue', 'green', 'purple', 'teal']);
  const inlineColor = rng.pick(['red', 'crimson', 'orange']);
  const missionText = rng.pick([
    'We carefully select every product we sell.',
    'Our mission is quality first, always.',
    'Good tools make good work.',
  ]);
  const total = width + 2 * padding + 2 * border;

  const htmlMaterial: Material = {
    id: 'web1.gen.p02.mat.html',
    type: 'code',
    language: 'html',
    title: 'Shared HTML',
    content: `<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>${siteName}</title>
    <link href="css/styles.css" type="text/css" rel="stylesheet" />
</head>

<body>
    <header>
        <h1>${siteName}</h1>
    </header>

    <main>
        <div id="${idName}" class="${className}">
            <h2>Products</h2>
            <p style="color: ${inlineColor};">
                Browse the current ${siteName} catalogue and find your favourites.
            </p>
        </div>

        <div id="mission" class="${className}">
            <h2>Mission</h2>
            <p>
                ${missionText}
            </p>
        </div>
    </main>
</body>
</html>`,
  };

  const cssMaterial: Material = {
    id: 'web1.gen.p02.mat.css',
    type: 'code',
    language: 'css',
    title: 'css/styles.css',
    content: `div {
    width: ${width}px;
    padding: ${padding}px;
    border: ${border}px solid black;
    box-sizing: content-box;
}

p {
    color: ${sheetColor};
}`,
  };

  return {
    materials: [htmlMaterial, cssMaterial],
    questions: [
      {
        id: 'web1.gen.p02.q01',
        ...(version === 2 ? { promptDa: 'Hvad er den samlede bredde af hvert <div>-element?' } : {}),
        baseId: 'web1.gen.p02.box-model-width',
        topics: ['web1.css-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: box model)`],
        learningObjective:
          'Compute the total rendered width of a content-box element from its width, padding, and border.',
        difficulty: 'intermediate',
        create: () =>
          web1Single('web1.gen.p02.q01', {
            prompt: version === 2
              ? 'What is the total width of each <div>, including its padding and borders?'
              : 'What is the total width of the <div> elements?',
            topics: ['web1.css-fundamentals'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(`opt-${total}px`, `${total}px`),
              option(`opt-${width}px`, `${width}px`),
              option(`opt-${width + 2 * padding}px`, `${width + 2 * padding}px`),
              option('opt-window-width', '100% of the browser window width.'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: `opt-${total}px` },
          }),
      },
      {
        id: 'web1.gen.p02.q02',
        baseId: 'web1.gen.p02.inheritance',
        topics: ['web1.css-fundamentals'],
        sourceRefs: [
          NOTE_ANALYSIS_HTML_CSS,
          `${NOTE_ARCHIVE_HTML_CSS} (concept: cascade, specificity, and inheritance)`,
        ],
        learningObjective:
          'Distinguish inherited CSS properties such as color from non-inherited layout properties such as width, padding, and border.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p02.q02', {
            prompt:
              'The stylesheet styles paragraphs but never sets a width on them. Which property, set on a parent element, is inherited by child elements that have no rule of their own?',
            topics: ['web1.css-fundamentals'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option('opt-color', 'color'),
              option('opt-width', 'width'),
              option('opt-padding', 'padding'),
              option('opt-border', 'border'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-color' },
          }),
      },
      {
        id: 'web1.gen.p02.q03',
        ...(version === 2 ? {
          promptDa: 'Match selektorerne med deres specificitet og inline-deklarationen med dens plads i kaskaden. Antag, at alle deklarationer har samme vigtighed og stammer fra webstedet.',
        } : {}),
        baseId: 'web1.gen.p02.specificity',
        topics: ['web1.css-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: selectors and specificity)`],
        learningObjective: 'Order element, class, id, and inline selectors by CSS specificity.',
        difficulty: 'intermediate',
        create: () =>
          web1Matching('web1.gen.p02.q03', {
            prompt: version === 2
              ? 'Match the selectors with their specificity and the inline declaration with its place in the cascade. Assume same-importance author declarations.'
              : 'The website uses different CSS selectors. Match the selector with its specificity level.',
            topics: ['web1.css-fundamentals'],
            provenance: PLACEHOLDER,
            fragments: [
              tile('frag-element', 'div'),
              tile('frag-class', `.${className}`),
              tile('frag-id', `#${idName}`),
              tile('frag-inline', version === 2 ? `style="color: ${inlineColor};"` : 'style=""'),
            ],
            targets: [
              tile('target-lowest', 'Lowest specificity'),
              tile('target-medium', 'Medium specificity'),
              tile('target-high', 'High specificity'),
              tile('target-highest', version === 2 ? 'Takes precedence over the stylesheet rules' : 'Highest specificity'),
            ],
            oneToOne: true,
            grading: {
              mode: 'matching',
              maxPoints: 1,
              expected: {
                'frag-element': 'target-lowest',
                'frag-class': 'target-medium',
                'frag-id': 'target-high',
                'frag-inline': 'target-highest',
              },
            },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 3 - Responsive Design
 * ------------------------------------------------------------------ */

function page03(rng: Rng, version: 1 | 2): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const t1 = rng.pick([700, 750, 800, 850, 900]);
  const t2 = rng.pick([400, 450, 500, 550]);
  const band = rng.int(3);
  const width = band === 0 ? 200 + rng.int(t2 - 250) : band === 1 ? t2 + 50 + rng.int(t1 - t2 - 100) : t1 + 50 + rng.int(150);
  const columns = width <= t2 ? 1 : width <= t1 ? 2 : 3;

  const mediaCssMaterial: Material = {
    id: 'web1.gen.p03.mat.css',
    type: 'code',
    language: 'css',
    title: 'CSS',
    content: `.cards {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
}

@media (max-width: ${t1}px) {
    .cards {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: ${t2}px) {
    .cards {
        grid-template-columns: 1fr;
    }
}`,
  };

  return {
    materials: [mediaCssMaterial],
    questions: [
      {
        id: 'web1.gen.p03.q01',
        promptDa: version === 2
          ? `Hvor mange kolonner vises, når browserens visningsområde er ${width} px bredt? Brug koden nedenfor.`
          : `Hvor mange kolonner vises ved en skærmbredde på ${width}px? Brug koden nedenfor.`,
        baseId: 'web1.gen.p03.media-query-columns',
        topics: ['web1.responsive-design'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: responsive design and media queries)`],
        learningObjective: 'Apply media-query precedence to decide how many columns render at a given width.',
        difficulty: 'intermediate',
        create: () =>
          web1Single('web1.gen.p03.q01', {
            prompt: version === 2
              ? `How many columns are displayed at a viewport width of ${width}px? Use the code below.`
              : `How many columns are shown at ${width}px screen width (see code below)?`,
            topics: ['web1.responsive-design'],
            provenance: PLACEHOLDER,
            options: [
              option('opt-1-column', '1'),
              option('opt-2-columns', '2'),
              option('opt-3-columns', '3'),
            ],
            grading: {
              mode: 'exact',
              maxPoints: 1,
              expected: columns === 1 ? 'opt-1-column' : `opt-${columns}-columns`,
            },
          }),
      },
      {
        id: 'web1.gen.p03.q02',
        baseId: 'web1.gen.p03.flexbox-wrap',
        topics: ['web1.responsive-design'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: Flexbox)`],
        learningObjective: 'Explain how flex-wrap moves overflowing items onto new lines in a flex container.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p03.q02', {
            prompt:
              'A photo gallery uses the CSS below. What happens when the items no longer fit on one line?',
            topics: ['web1.responsive-design'],
            provenance: PLACEHOLDER,
            material: {
              id: 'web1.gen.p03.q02.mat.css',
              type: 'code',
              language: 'css',
              title: 'CSS',
              content: `.gallery {\n    display: flex;\n    flex-wrap: wrap;\n}`,
            },
            options: rng.shuffle([
              option('opt-wrap-new-lines', 'The items wrap onto new lines'),
              option('opt-overflow-one-line', 'The items overflow the container on a single line'),
              option('opt-shrink-to-zero', 'The items shrink until they disappear'),
              option('opt-stack-like-blocks', 'The items stack vertically like block elements'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-wrap-new-lines' },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 4 - CSS Grid
 * ------------------------------------------------------------------ */

interface PlacedCell {
  row: number;
  column: number;
  label: string;
  columnSpan: number;
}

/** Sparse auto-placement: `spanFirst` spans the whole first row, the rest fill in order. */
function placeGridItems(columns: number, spanFirst: boolean, labels: string[]): PlacedCell[] {
  const placed: PlacedCell[] = [];
  if (spanFirst && labels.length > 0) {
    placed.push({ row: 0, column: 0, label: labels[0], columnSpan: columns });
  }
  let row = spanFirst ? 1 : 0;
  let column = 0;
  for (const label of spanFirst ? labels.slice(1) : labels) {
    if (column >= columns) {
      row += 1;
      column = 0;
    }
    placed.push({ row, column, label, columnSpan: 1 });
    column += 1;
  }
  return placed;
}

/** Adds explicit empty cells so every present row is filled to the grid width. */
function fillEmptyCells(cells: PlacedCell[], columns: number): PlacedCell[] {
  const filled = [...cells];
  const maxRow = Math.max(...cells.map((cell) => cell.row));
  for (let row = 0; row <= maxRow; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const covered = cells.some(
        (cell) =>
          cell.row === row && column >= cell.column && column < cell.column + cell.columnSpan,
      );
      if (!covered) {
        filled.push({ row, column, label: '', columnSpan: 1 });
      }
    }
  }
  return filled.sort((a, b) => a.row - b.row || a.column - b.column);
}

function layoutCells(choiceId: string, cells: PlacedCell[]): {
  id: string;
  row: number;
  column: number;
  columnSpan?: number;
  label: string;
}[] {
  return cells.map((placed) => ({
    id: `${choiceId}-r${placed.row}c${placed.column}`,
    row: placed.row,
    column: placed.column,
    columnSpan: placed.columnSpan === 1 ? undefined : placed.columnSpan,
    label: placed.label,
  }));
}

function page04(rng: Rng, version: 1 | 2): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const columns = rng.pick([2, 3]);
  const gap = rng.pick([8, 10, 12]);
  const labels = ['A', 'B', 'C', 'D'];

  const gridHtmlMaterial: Material = {
    id: 'web1.gen.p04.mat.html',
    type: 'code',
    language: 'html',
    title: 'Shared HTML and CSS',
    content: `<head>
    <meta charset="utf-8">
    <title>WEB1 Practice</title>
    <style>
        .container {
            display: grid;
            grid-template-columns: ${Array.from({ length: columns }, () => '1fr').join(' ')};
            gap: ${gap}px;
        }

        .item {
            background-color: lightblue;
            padding: 20px;
            text-align: center;
        }

        .a {
            grid-column: 1 / ${columns + 1};
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="item a">A</div>
        <div class="item b">B</div>
        <div class="item c">C</div>
        <div class="item d">D</div>
    </div>`,
  };

  const spanned = fillEmptyCells(placeGridItems(columns, true, labels), columns);
  const plain = fillEmptyCells(placeGridItems(columns, false, labels), columns);
  const doubledCells: PlacedCell[] = Array.from({ length: columns }, (_, column) => ({
    row: 0,
    column,
    label: 'A',
    columnSpan: 1,
  }));
  placeGridItems(columns, false, ['B', 'C', 'D']).forEach((cell) => {
    doubledCells.push({ ...cell, row: cell.row + 1 });
  });
  const doubled = fillEmptyCells(doubledCells, columns);

  const fifth = placeGridItems(columns, true, ['A', 'B', 'C', 'D', 'E'])[4];
  const fourth = spanned.filter((cell) => cell.label === 'D')[0];
  const fillsExistingRow = fifth.row === fourth.row;

  return {
    materials: [gridHtmlMaterial],
    questions: [
      {
        id: 'web1.gen.p04.q01',
        baseId: 'web1.gen.p04.grid-layout-choice',
        topics: ['web1.css-grid'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: Grid)`],
        learningObjective: 'Predict how auto-placement arranges items when one item spans every column.',
        difficulty: 'intermediate',
        create: () => {
          const choices = rng.shuffle([
              {
                id: 'choice-spanning',
                label: 'Layout 1',
                layout: layoutCells('choice-spanning', spanned),
              },
              {
                id: 'choice-plain',
                label: 'Layout 2',
                layout: layoutCells('choice-plain', plain),
              },
              {
                id: 'choice-doubled',
                label: 'Layout 3',
                layout: layoutCells('choice-doubled', doubled),
              },
          ]);
          return {
            ...web1VisualChoice('web1.gen.p04.q01', {
              prompt: 'How will the items be placed in the grid?',
              topics: ['web1.css-grid'],
              provenance: PLACEHOLDER,
              choices: version === 2
                ? choices.map((choice, index) => ({ ...choice, label: `Layout ${index + 1}`, labelDa: `Gitter ${index + 1}` }))
                : choices,
              grading: { mode: 'visual-choice', maxPoints: 1, expected: 'choice-spanning' },
            }),
            // These choices were already shuffled before assigning their display numbers.
            ...(version === 2 ? { fixedOrder: true } : {}),
          };
        },
      },
      {
        id: 'web1.gen.p04.q02',
        baseId: 'web1.gen.p04.fifth-item',
        topics: ['web1.css-grid'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: Grid auto-placement)`],
        learningObjective: 'Trace where auto-placement puts a fifth item after a full-width first row.',
        difficulty: 'intermediate',
        create: () =>
          web1Single('web1.gen.p04.q02', {
            prompt: 'What happens if a fifth element is added?',
            topics: ['web1.css-grid'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(
                'opt-fill-existing-row',
                `It fills the empty cell next to D in the existing row ${fourth.row + 1}`,
              ),
              option('opt-create-new-row', `It creates a new row (row ${fifth.row + 1}) automatically`),
              option('opt-new-column', 'It creates a new column'),
              option('opt-overlaps', 'It overlaps existing items'),
            ]),
            grading: {
              mode: 'exact',
              maxPoints: 1,
              expected: fillsExistingRow ? 'opt-fill-existing-row' : 'opt-create-new-row',
            },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 5 - HTML Forms and Validation
 * ------------------------------------------------------------------ */

const digits = (count: number, rng: Rng): string =>
  Array.from({ length: count }, () => rng.int(10)).join('');

function page05(rng: Rng): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const groupSizes = [rng.pick([2, 3]), rng.pick([2, 3]), rng.pick([3, 4])] as const;
  const minAge = 16 + rng.int(6);
  const maxAge = 60 + rng.int(10);
  const pattern = `[0-9]{${groupSizes[0]}}-[0-9]{${groupSizes[1]}}-[0-9]{${groupSizes[2]}}`;

  const validPhone = `${digits(groupSizes[0], rng)}-${digits(groupSizes[1], rng)}-${digits(groupSizes[2], rng)}`;
  const oversizedPhone = `${digits(groupSizes[0] + 1, rng)}-${digits(groupSizes[1], rng)}-${digits(groupSizes[2], rng)}`;
  const lettersPhone = `${['A', 'B', 'C'][rng.int(3)]}${digits(groupSizes[0] - 1, rng)}-${digits(groupSizes[1], rng)}-${digits(groupSizes[2], rng)}`;
  const flatPhone = `${digits(groupSizes[0] + groupSizes[1] + groupSizes[2], rng)}`;

  const formMaterial: Material = {
    id: 'web1.gen.p05.mat.html',
    type: 'code',
    language: 'html',
    title: 'Shared HTML',
    content: `<form>
    <fieldset>
        <label for="age">Age</label>
        <input
            type="number"
            id="age"
            name="age"
            min="${minAge}"
            max="${maxAge}">

        <label for="phone">Phone Number</label>
        <input
            type="tel"
            id="phone"
            name="phone"
            pattern="${pattern}"
            required>
    </fieldset>
</form>`,
  };

  const candidateAges = [minAge - 1, minAge, maxAge, maxAge + 1];
  const ageColumns = rng.shuffle(['valid', 'invalid']);

  return {
    materials: [formMaterial],
    questions: [
      {
        id: 'web1.gen.p05.q01',
        baseId: 'web1.gen.p05.phone-pattern',
        topics: ['web1.html-forms'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: forms and native validation)`],
        learningObjective: 'Check candidate phone numbers against a digit-group pattern attribute.',
        difficulty: 'intermediate',
        create: () =>
          web1Single('web1.gen.p05.q01', {
            prompt:
              'Based on the code above, which of the following telephone number formats would be considered valid?',
            topics: ['web1.html-forms'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(`opt-${slug(validPhone)}`, validPhone),
              option(`opt-${slug(oversizedPhone)}`, oversizedPhone),
              option(`opt-${slug(lettersPhone)}`, lettersPhone),
              option(`opt-${slug(flatPhone)}`, flatPhone),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: `opt-${slug(validPhone)}` },
          }),
      },
      {
        id: 'web1.gen.p05.q02',
        baseId: 'web1.gen.p05.age-validity-matrix',
        topics: ['web1.html-forms'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: native validation)`],
        learningObjective: 'Classify age values against the min and max attributes of a number input.',
        difficulty: 'intermediate',
        create: () =>
          web1Matrix('web1.gen.p05.q02', {
            prompt:
              'Classify each candidate Age value according to whether it will pass the Age field validation.',
            topics: ['web1.html-forms'],
            provenance: PLACEHOLDER,
            rows: candidateAges.map((age) => ({ id: `row-age-${age}`, label: `Age: ${age}` })),
            columns: ageColumns,
            grading: {
              mode: 'per-row',
              maxPoints: 4,
              expected: Object.fromEntries(
                candidateAges.map((age) => [
                  `row-age-${age}`,
                  age >= minAge && age <= maxAge ? 'valid' : 'invalid',
                ]),
              ),
            },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 6 - Web Accessibility
 * ------------------------------------------------------------------ */

function page06(rng: Rng, version: 1 | 2): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const photos = [
    ['harbour.jpg', 'Fishing boats in the harbour at sunset', 'Fiskerbåde i havnen ved solnedgang'],
    ['reading-room.jpg', 'Students reading at long wooden tables', 'Studerende læser ved lange træborde'],
    ['pottery.jpg', 'A potter shaping a clay bowl', 'En keramiker former en lerskål'],
  ] as const;
  const [photo, matchedDescription, matchedDescriptionDa] = rng.pick(photos);
  const [, description, descriptionDa] = version === 1
    ? rng.pick(photos)
    : [photo, matchedDescription, matchedDescriptionDa];
  return {
    materials: [],
    questions: [
      {
        id: 'web1.gen.p06.q01',
        promptDa: `Siden viser ${photo}, et billede der formidler information og har motivet "${descriptionDa}". Hvilket billedelement er det mest tilgængelige valg?`,
        baseId: 'web1.gen.p06.alt-text',
        topics: ['web1.web-accessibility'],
        sourceRefs: [
          NOTE_ANALYSIS_HTML_CSS,
          `${NOTE_ARCHIVE_HTML_CSS} (concept: accessible link and image text)`,
        ],
        learningObjective: 'Choose meaningful alt text for an informative image and reject generic or missing alt values.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p06.q01', {
            prompt: `The page shows ${photo}, a meaningful photo described as "${description}". Which image element is the most accessible choice?`,
            topics: ['web1.web-accessibility'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              {
                ...option('opt-descriptive-alt', `<img src="${photo}" alt="${description}">`),
                ...(version === 2 ? { labelDa: `<img src="${photo}" alt="${descriptionDa}">` } : {}),
              },
              option('opt-missing-alt', `<img src="${photo}">`),
              {
                ...option('opt-generic-alt', `<img src="${photo}" alt="image">`),
                ...(version === 2 ? { labelDa: `<img src="${photo}" alt="billede">` } : {}),
              },
              option('opt-empty-alt', `<img src="${photo}" alt="">`),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-descriptive-alt' },
          }),
      },
      {
        id: 'web1.gen.p06.q02',
        baseId: 'web1.gen.p06.keyboard-focus',
        topics: ['web1.web-accessibility'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: keyboard focus)`],
        learningObjective: 'Identify elements that receive keyboard focus by default, without extra attributes or scripts.',
        difficulty: 'introductory',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p06.q02', {
            prompt:
              'Which of these elements is focusable and activatable with the keyboard by default, without any extra attributes or scripts?',
            topics: ['web1.web-accessibility'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option('opt-button', '<button>'),
              option('opt-div', '<div>'),
              option('opt-span', '<span>'),
              option('opt-h2', '<h2>'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-button' },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 7 - JavaScript Variable Scope
 * ------------------------------------------------------------------ */

function page07(rng: Rng): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const variable = rng.pick(['message', 'status', 'label']);
  const functionName = rng.pick(['greet', 'update', 'refresh']);
  const [outer, inner] = rng.pick([
    ['Hello', 'Hi'],
    ['Online', 'Busy'],
    ['Open', 'Closed'],
    ['Start', 'Stop'],
  ] as const);

  const jsMaterial: Material = {
    id: 'web1.gen.p07.mat.js',
    type: 'code',
    language: 'javascript',
    title: 'Shared JavaScript',
    content: `let ${variable} = "${outer}";
function ${functionName}() {
    let ${variable} = "${inner}";
    console.log(${variable});
}

${functionName}();
console.log(${variable});`,
  };

  return {
    materials: [jsMaterial],
    questions: [
      {
        id: 'web1.gen.p07.q01',
        baseId: 'web1.gen.p07.shadowed-output',
        topics: ['web1.js-variables-scope'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: scope and shadowing)`],
        learningObjective: 'Trace a shadowed local variable to predict the first console output.',
        difficulty: 'intermediate',
        create: () =>
          web1Single('web1.gen.p07.q01', {
            prompt: 'What is printed first?',
            topics: ['web1.js-variables-scope'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(`opt-${slug(inner)}`, inner),
              option(`opt-${slug(outer)}`, outer),
              option('opt-undefined', 'undefined'),
              option('opt-error', 'Error'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: `opt-${slug(inner)}` },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 8 - JavaScript Variable Declarations
 * ------------------------------------------------------------------ */

const DECLARATION_STATEMENTS = [
  { id: 'stmt-cannot-reassign', text: 'Cannot be reassigned after initialization', keyword: 'const' },
  { id: 'stmt-function-scope', text: 'Has function scope rather than block scope', keyword: 'var' },
  { id: 'stmt-reassign-block', text: 'Can be reassigned, but is block-scoped', keyword: 'let' },
  { id: 'stmt-initial-value', text: 'Must be given a value when it is declared', keyword: 'const' },
  { id: 'stmt-hoisted-undefined', text: 'Is hoisted with the value undefined', keyword: 'var' },
  { id: 'stmt-tdz', text: 'Throws a ReferenceError before its declaration inside the block', keyword: 'let' },
] as const;

const DECLARATION_STATEMENTS_V2: Readonly<Record<string, string>> = {
  'stmt-function-scope': 'Has function scope rather than block scope when declared inside a function',
  'stmt-initial-value': 'Requires an initializer in a standalone declaration',
  'stmt-hoisted-undefined': 'Can be read as undefined before the declaration inside a function',
  'stmt-tdz': 'Can be reassigned, but reading it before its declaration within the same block throws ReferenceError',
};

function page08(rng: Rng, version: 1 | 2): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const statements = rng.shuffle([...DECLARATION_STATEMENTS]).slice(0, 3);
  const keywords = [...new Set(statements.map((statement) => statement.keyword))];
  const targets = rng.shuffle(keywords.map((keyword) => tile(`target-${keyword}`, keyword)));

  return {
    materials: [],
    questions: [
      {
        id: 'web1.gen.p08.q01',
        baseId: 'web1.gen.p08.declaration-matching',
        topics: ['web1.js-variables-scope'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: const and let, var, scope)`],
        learningObjective: 'Map declaration statements to the const, let, or var keyword they describe.',
        difficulty: 'intermediate',
        create: () =>
          web1Matching('web1.gen.p08.q01', {
            prompt:
              'Classify each statement according to whether it applies to const, let, or var. (Answer options can be reused.)',
            topics: ['web1.js-variables-scope'],
            provenance: PLACEHOLDER,
            fragments: statements.map(({ id, text }) =>
              tile(id, version === 2 ? DECLARATION_STATEMENTS_V2[id] ?? text : text),
            ),
            targets,
            allowReuse: true,
            grading: {
              mode: 'matching',
              maxPoints: 1,
              expected: Object.fromEntries(
                statements.map((statement) => [statement.id, `target-${statement.keyword}`]),
              ),
            },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 9 - JavaScript Functions
 * ------------------------------------------------------------------ */

function page09(rng: Rng): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const scaleName = rng.pick(['double', 'multiply', 'scale']);
  const formatName = rng.pick(['describe', 'label', 'format']);
  const factor = rng.pick([2, 3]);
  const input = 3 + rng.int(7);
  const scaled = input * factor;
  const counterStart = rng.int(5);

  const jsMaterial: Material = {
    id: 'web1.gen.p09.mat.js',
    type: 'code',
    language: 'javascript',
    title: 'Shared JavaScript',
    content: `function ${scaleName}(n) {
    return n * ${factor};
}

function ${formatName}(value) {
    return "Result: " + value;
}

console.log(${formatName}(${scaleName}(${input})));`,
  };

  return {
    materials: [jsMaterial],
    questions: [
      {
        id: 'web1.gen.p09.q01',
        baseId: 'web1.gen.p09.nested-call-output',
        topics: ['web1.js-functions'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: function parameters and arguments)`],
        learningObjective: 'Evaluate a nested function call and predict the formatted console output.',
        difficulty: 'intermediate',
        create: () =>
          web1Single('web1.gen.p09.q01', {
            prompt: 'What is printed by the console.log()?',
            topics: ['web1.js-functions'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(`opt-result-${scaled}`, `Result: ${scaled}`),
              option(`opt-result-${input}`, `Result: ${input}`),
              option(`opt-${scaled}`, `${scaled}`),
              option(`opt-${input}`, `${input}`),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: `opt-result-${scaled}` },
          }),
      },
      {
        id: 'web1.gen.p09.q02',
        baseId: 'web1.gen.p09.closure-counter',
        topics: ['web1.js-functions'],
        sourceRefs: [
          NOTE_ANALYSIS_JS,
          `${NOTE_ARCHIVE_JS} (concept: closures)`,
          NOTE_REVISED_SNAPSHOT,
        ],
        learningObjective: 'Trace a counter closure to predict the value returned by the third call.',
        difficulty: 'advanced',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p09.q02', {
            prompt: 'What does the third next() call return?',
            topics: ['web1.js-functions'],
            provenance: PLACEHOLDER,
            material: {
              id: 'web1.gen.p09.q02.mat.js',
              type: 'code',
              language: 'javascript',
              title: 'JavaScript',
              content: `function makeCounter() {
    let count = ${counterStart};
    return function () {
        count += 1;
        return count;
    };
}

const next = makeCounter();
next();
next();
next();`,
            },
            options: rng.shuffle([
              option(`opt-${counterStart + 3}`, `${counterStart + 3}`),
              option(`opt-${counterStart + 2}`, `${counterStart + 2}`),
              option(`opt-${counterStart + 4}`, `${counterStart + 4}`),
              option(`opt-${counterStart}`, `${counterStart}`),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: `opt-${counterStart + 3}` },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 10 - DOM Manipulation
 * ------------------------------------------------------------------ */

function page10(rng: Rng, version: 1 | 2): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const oldHeading = rng.pick(['Welcome', 'Hello there', 'Good day']);
  const newHeading = rng.pick(['WEB1 Practice', 'Exam Day', 'Chapter Two']);
  const oldStatus = rng.pick(['Not started', 'Waiting', 'Standby']);
  const newStatus = rng.pick(['Ready', 'Running', 'All set']);
  const statusColor = rng.pick(['red', 'crimson', 'orange']);

  const htmlMaterial: Material = {
    id: 'web1.gen.p10.mat.html',
    type: 'code',
    language: 'html',
    title: 'HTML',
    content: `<h1 id="title">${oldHeading}</h1>\n\n<p id="status">${oldStatus}</p>`,
  };

  const jsMaterial: Material = {
    id: 'web1.gen.p10.mat.js',
    type: 'code',
    language: 'javascript',
    title: 'JavaScript',
    content: `let heading = document.getElementById("title");

let status = document.getElementById("status");

heading.textContent = "${newHeading}";

status.style.color = "${statusColor}";

status.textContent = "${newStatus}";`,
  };

  const previewMaterial: Material = {
    id: 'web1.gen.p10.mat.preview',
    type: 'browser-preview',
    title: 'Browser window before JavaScript',
    ...(version === 2 ? { titleDa: 'Browservindue før JavaScript' } : {}),
    tiles: [
      { id: 'web1.gen.p10.preview.heading', text: oldHeading, color: 'black', size: 'large' },
      { id: 'web1.gen.p10.preview.paragraph', text: oldStatus, color: 'black', size: 'small' },
    ],
    viewport: { width: 360, height: 160 },
  };

  const domTiles = [
    tile(`tile-${slug(newHeading)}-black`, newHeading, { text: newHeading, color: 'black', size: 'large' }),
    tile(`tile-${slug(oldHeading)}-black`, oldHeading, { text: oldHeading, color: 'black', size: 'large' }),
    tile(`tile-${slug(newHeading)}-${statusColor}`, newHeading, { text: newHeading, color: statusColor, size: 'large' }),
    tile(`tile-${slug(oldHeading)}-${statusColor}`, oldHeading, { text: oldHeading, color: statusColor, size: 'large' }),
    tile(`tile-${slug(newStatus)}-${statusColor}`, newStatus, { text: newStatus, color: statusColor, size: 'small' }),
    tile(`tile-${slug(oldStatus)}-${statusColor}`, oldStatus, { text: oldStatus, color: statusColor, size: 'small' }),
    tile(`tile-${slug(newStatus)}-black`, newStatus, { text: newStatus, color: 'black', size: 'small' }),
    tile(`tile-${slug(oldStatus)}-black`, oldStatus, { text: oldStatus, color: 'black', size: 'small' }),
  ];

  return {
    materials: [htmlMaterial, jsMaterial, previewMaterial],
    questions: [
      {
        id: 'web1.gen.p10.q01',
        baseId: 'web1.gen.p10.browser-output',
        topics: ['web1.dom-manipulation'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: DOM selection and mutation)`],
        learningObjective: 'Predict the browser window after textContent and style.color updates run.',
        difficulty: 'intermediate',
        create: () =>
          web1VisualCompletion('web1.gen.p10.q01', {
            prompt: 'How will the output in the browser window look after executing the JavaScript?',
            topics: ['web1.dom-manipulation'],
            provenance: PLACEHOLDER,
            tiles: rng.shuffle(domTiles),
            cells: [
              {
                id: 'cell-heading',
                row: 0,
                column: 0,
                label: 'Heading',
                ...(version === 2 ? { labelDa: 'Overskrift' } : {}),
              },
              {
                id: 'cell-paragraph',
                row: 1,
                column: 0,
                label: 'Paragraph',
                ...(version === 2 ? { labelDa: 'Afsnit' } : {}),
              },
            ],
            grading: {
              mode: 'visual-completion',
              maxPoints: 2,
              expected: {
                'cell-heading': `tile-${slug(newHeading)}-black`,
                'cell-paragraph': `tile-${slug(newStatus)}-${statusColor}`,
              },
            },
          }),
      },
      {
        id: 'web1.gen.p10.q02',
        baseId: 'web1.gen.p10.textcontent-vs-innerhtml',
        topics: ['web1.dom-manipulation'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: textContent versus innerHTML)`],
        learningObjective: 'Choose textContent over innerHTML when learner-supplied text must never be parsed as HTML.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p10.q02', {
            prompt:
              'A script writes learner-supplied text into a paragraph. Which element property shows the text as plain text and never parses embedded tags?',
            topics: ['web1.dom-manipulation'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option('opt-textcontent', 'textContent'),
              option('opt-innerhtml', 'innerHTML'),
              option('opt-outerhtml', 'outerHTML'),
              option('opt-value', 'value'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-textcontent' },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 11 - JavaScript Event Handling
 * ------------------------------------------------------------------ */

function page11(rng: Rng): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const [stateA, stateB] = rng.pick([
    ['Ready', 'Running'],
    ['Open', 'Closed'],
    ['On', 'Off'],
    ['Idle', 'Busy'],
  ] as const);
  const buttonLabel = rng.pick(['Change', 'Toggle', 'Switch']);
  const clicks = 2 + rng.int(7);
  const shown = clicks % 2 === 1 ? stateB : stateA;
  const ordinal = `${clicks}${clicks === 2 ? 'nd' : clicks === 3 ? 'rd' : 'th'}`;

  const htmlMaterial: Material = {
    id: 'web1.gen.p11.mat.html',
    type: 'code',
    language: 'html',
    title: 'HTML',
    content: `<button id="btn">${buttonLabel}</button>\n\n<p id="message">${stateA}</p>`,
  };

  const jsMaterial: Material = {
    id: 'web1.gen.p11.mat.js',
    type: 'code',
    language: 'javascript',
    title: 'JavaScript',
    content: `let text = "${stateA}";

document.getElementById("btn")
    .addEventListener("click", function () {

        if (text === "${stateA}") {
            text = "${stateB}";
        }
        else {
            text = "${stateA}";
        }

        document.getElementById("message")
            .textContent = text;
    });`,
  };

  const previewMaterial: Material = {
    id: 'web1.gen.p11.mat.preview',
    type: 'browser-preview',
    title: 'Browser window (initial state)',
    tiles: [
      { id: 'web1.gen.p11.preview.button', text: buttonLabel, control: 'button' },
      { id: 'web1.gen.p11.preview.message', text: stateA },
    ],
    viewport: { width: 360, height: 160 },
  };

  return {
    materials: [htmlMaterial, jsMaterial, previewMaterial],
    questions: [
      {
        id: 'web1.gen.p11.q01',
        promptDa: `Hvad vises efter det ${clicks}. klik?`,
        baseId: 'web1.gen.p11.toggle-clicks',
        topics: ['web1.js-events'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: event registration)`],
        learningObjective: 'Simulate repeated click handling to predict the toggled message text.',
        difficulty: 'intermediate',
        create: () =>
          web1Single('web1.gen.p11.q01', {
            prompt: `What is shown after the ${ordinal} click?`,
            topics: ['web1.js-events'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(`opt-${slug(stateA)}`, stateA),
              option(`opt-${slug(stateB)}`, stateB),
              option('opt-text', 'text'),
              option('opt-empty', 'Nothing (the <p> element is empty)'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: `opt-${slug(shown)}` },
          }),
      },
      {
        id: 'web1.gen.p11.q02',
        baseId: 'web1.gen.p11.remove-event-listener',
        topics: ['web1.js-events'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: registering and removing event handlers)`],
        learningObjective: 'Name the method that removes a handler registered with addEventListener.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p11.q02', {
            prompt:
              'The click handler should stop running when the user leaves the page section. Which method removes a handler that was registered with addEventListener()?',
            topics: ['web1.js-events'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option('opt-removeeventlistener', 'removeEventListener()'),
              option('opt-detachevent', 'detachEvent()'),
              option('opt-off', 'off()'),
              option('opt-unbind', 'unbind()'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-removeeventlistener' },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 12 - JSON and Fetch API
 * ------------------------------------------------------------------ */

function page12(rng: Rng): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const names = rng.shuffle(['Keyboard', 'Mouse', 'Monitor', 'Cable', 'Webcam', 'Headset', 'Dock']);
  const pricePool = [49, 99, 149, 199, 249, 299, 349, 399, 449, 499, 549, 599, 649, 699, 749, 799, 849, 899];
  const count = 3 + rng.int(2);
  const prices = rng.shuffle(pricePool).slice(0, count);
  const records = names.slice(0, count).map((name, index) => ({ name, price: prices[index] }));
  const askedIndex = rng.int(count);
  const asked = records[askedIndex];

  const jsonMaterial: Material = {
    id: 'web1.gen.p12.mat.json',
    type: 'code',
    language: 'json',
    title: 'products.json',
    content: `[${records
      .map((record) => `\n    {\n        "name": "${record.name}",\n        "price": ${record.price}\n    }`)
      .join(',')}\n]`,
  };

  const jsMaterial: Material = {
    id: 'web1.gen.p12.mat.js',
    type: 'code',
    language: 'javascript',
    title: 'JavaScript',
    content: `fetch("products.json")
    .then(response => response.json())
    .then(data => {
        console.log(data[${askedIndex}].price);
    });`,
  };

  return {
    materials: [jsonMaterial, jsMaterial],
    questions: [
      {
        id: 'web1.gen.p12.q01',
        baseId: 'web1.gen.p12.json-indexing',
        topics: ['web1.json'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: JSON parsing and indexing)`],
        learningObjective: 'Read a JSON array by index and access a property of the selected record.',
        difficulty: 'introductory',
        create: () =>
          web1Single('web1.gen.p12.q01', {
            prompt: 'What does the console.log() print?',
            topics: ['web1.json'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(`opt-${asked.price}`, `${asked.price}`),
              option(`opt-${records[(askedIndex + 1) % count].price}`, `${records[(askedIndex + 1) % count].price}`),
              option(`opt-${records[(askedIndex + 2) % count].price}`, `${records[(askedIndex + 2) % count].price}`),
              option('opt-undefined', 'undefined'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: `opt-${asked.price}` },
          }),
      },
      {
        id: 'web1.gen.p12.q02',
        baseId: 'web1.gen.p12.fetch-status-check',
        topics: ['web1.fetch-api'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: Fetch response and HTTP error handling)`],
        learningObjective:
          'Distinguish rejected fetch promises from resolved HTTP errors and check response.ok for the latter.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p12.q02', {
            prompt:
              'The fetch call finishes, but the server answers 404 Not Found. The promise is not rejected. What must the code check to detect this?',
            topics: ['web1.fetch-api'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option('opt-response-ok', 'response.ok'),
              option('opt-response-rejected', 'response.rejected'),
              option('opt-promise-status', 'promise.status'),
              option('opt-catch-covers-http', 'Nothing: .catch already covers HTTP errors'),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-response-ok' },
          }),
      },
      {
        id: 'web1.gen.p12.q03',
        baseId: 'web1.gen.p12.async-await',
        topics: ['web1.fetch-api'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: promises and async/await)`, NOTE_REVISED_SNAPSHOT],
        learningObjective: 'Rewrite a .then fetch chain as an equivalent async/await sequence.',
        difficulty: 'advanced',
        note: beyondExamNote,
        create: () =>
          web1Single('web1.gen.p12.q03', {
            prompt:
              'The expression fetch("products.json").then(response => response.json()) resolves to parsed JSON on success. Which snippet fetches the same URL and stores the parsed value in data inside an async function?',
            topics: ['web1.fetch-api'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(
                'opt-await-both',
                'const response = await fetch("products.json");\nconst data = await response.json();',
              ),
              option(
                'opt-await-fetch-only',
                'const data = await fetch("products.json");',
              ),
              option(
                'opt-await-json-only',
                'const data = await response.json();',
              ),
              option(
                'opt-no-await',
                'const data = response.json();',
              ),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-await-both' },
          }),
      },
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Assembly
 * ------------------------------------------------------------------ */

const WEB1_MOCK_PAGE_SPECS: GeneratedPageSpec[] = [
  { id: 'web1.generated.page-01', title: 'HTML Fundamentals', baseId: 'web1.gen.page-01', build: page01 },
  { id: 'web1.generated.page-02', title: 'CSS Fundamentals', baseId: 'web1.gen.page-02', build: page02 },
  { id: 'web1.generated.page-03', title: 'Responsive Design', baseId: 'web1.gen.page-03', build: page03 },
  { id: 'web1.generated.page-04', title: 'CSS Grid', baseId: 'web1.gen.page-04', build: page04 },
  { id: 'web1.generated.page-05', title: 'HTML Forms and Validation', baseId: 'web1.gen.page-05', build: page05 },
  { id: 'web1.generated.page-06', title: 'Web Accessibility', baseId: 'web1.gen.page-06', build: page06 },
  { id: 'web1.generated.page-07', title: 'JavaScript Variable Scope', baseId: 'web1.gen.page-07', build: page07 },
  {
    id: 'web1.generated.page-08',
    title: 'JavaScript Variable Declarations',
    baseId: 'web1.gen.page-08',
    build: page08,
  },
  { id: 'web1.generated.page-09', title: 'JavaScript Functions', baseId: 'web1.gen.page-09', build: page09 },
  { id: 'web1.generated.page-10', title: 'DOM Manipulation', baseId: 'web1.gen.page-10', build: page10 },
  { id: 'web1.generated.page-11', title: 'JavaScript Event Handling', baseId: 'web1.gen.page-11', build: page11 },
  { id: 'web1.generated.page-12', title: 'JSON and Fetch API', baseId: 'web1.gen.page-12', build: page12 },
];

export interface GeneratedWeb1Mock {
  bank: QuestionBank;
  blueprint: ExamBlueprint;
  exam: Exam;
}

export const WEB1_MOCK_PAGE_COUNT = WEB1_MOCK_PAGE_SPECS.length;

/** Builds one page of the generated WEB1 mock for a seed; pages are independent of each other. */
export function generateWeb1MockPage(seed: string, pageIndex: number, version: 1 | 2 = 1): { page: ExamPage; questions: Question[] } {
  const pageSpec = WEB1_MOCK_PAGE_SPECS[pageIndex];
  if (!pageSpec) throw new Error(`The generated WEB1 mock has no page ${pageIndex + 1}.`);
  const pageRng = createRng(hashString(deriveQuestionSeed(seed, pageSpec.baseId)));
  const built = pageSpec.build(pageRng, version);
  const additions: GeneratedQuestionSpec[] = (additionalMockQuestions[pageIndex + 1] ?? []).map(
    ([topic, prompt, expected, distractors, explanation], index) => {
      const id = `${pageSpec.baseId.replace('.page-', '.p')}.q${String(built.questions.length + index + 1).padStart(2, '0')}`;
      const isFrontend = pageIndex < 6;
      const options = [expected, ...distractors].map((label) => option(`opt-${hashString(label)}`, label));
      return {
        id,
        baseId: id,
        topics: [`web1.${topic}`],
        sourceRefs: isFrontend
          ? [NOTE_ANALYSIS_HTML_CSS, NOTE_ARCHIVE_HTML_CSS]
          : [NOTE_ANALYSIS_JS, NOTE_ARCHIVE_JS],
        learningObjective: explanation,
        create: (rng) => web1Single(id, {
          prompt,
          topics: [`web1.${topic}`],
          provenance: PLACEHOLDER,
          options: rng.shuffle(options),
          grading: { mode: 'exact', maxPoints: 1, expected: options[0].id },
          explanation,
        }),
      };
    },
  );
  const questions: Question[] = [...built.questions, ...additions].map((spec) => {
    const questionSeed = deriveQuestionSeed(seed, spec.baseId);
    const questionRng = createRng(hashString(questionSeed));
    const draft = spec.create(questionRng);
    const note = [spec.note, `Generated practice item from base ${spec.baseId}.`]
      .filter(Boolean)
      .join(' ');
    return {
      ...draft,
      promptDa: spec.promptDa ?? generatedPromptsDa[spec.id.slice('web1.gen.'.length)],
      provenance: web1Provenance('generated', note, { sourceRefs: spec.sourceRefs }),
      learningObjective: spec.learningObjective,
      generationSeed: questionSeed,
    } as Question;
  });
  return {
    page: web1Page(
      pageSpec.id,
      pageSpec.title,
      questions.map((question) => question.id),
      built.materials,
    ),
    questions,
  };
}

/** Builds the complete generated WEB1 mock exam for one attempt seed. */
export function generateWeb1Mock(seed: string): GeneratedWeb1Mock {
  const pages = WEB1_MOCK_PAGE_SPECS.map((_, pageIndex) => generateWeb1MockPage(seed, pageIndex));

  const bank = web1Bank(
    'web1-generated-mock-v1',
    pages.flatMap((entry) => entry.questions),
  );
  bank.version = 2;

  const blueprint = web1Blueprint(
    'web1.generated.blueprint.v2',
    'WEB1 generated mock exam',
    60,
    pages.map((entry) => entry.page.questionIds),
  );

  const exam = web1Exam(
    'web1.generated.mock.exam',
    blueprint.id,
    'WEB1 generated mock exam',
    pages.map((entry) => entry.page),
  );
  exam.version = 2;

  return { bank, blueprint, exam };
}
