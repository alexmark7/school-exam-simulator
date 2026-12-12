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
  web1Single as buildSingle,
  web1Matrix as buildMatrix,
  web1Multi as buildMulti,
  web1Matching as buildMatching,
  web1Categorisation,
  web1CodeCompletion as buildCodeCompletion,
  web1Grading,
  web1VisualChoice as buildVisualChoice,
  web1VisualCompletion as buildVisualCompletion,
} from './web1/question-builders';

/**
 * The scenario revisions carry Danish feedback. The shared builders predate
 * that field, so these thin wrappers accept it and attach it to the built
 * question without changing any shipped builder output.
 */
const web1Single = (id: string, fields: Parameters<typeof buildSingle>[1] & { explanationDa?: string }) => {
  const { explanationDa, ...rest } = fields;
  const question = buildSingle(id, rest);
  return explanationDa === undefined ? question : { ...question, explanationDa };
};
const web1Matrix = (id: string, fields: Parameters<typeof buildMatrix>[1] & { explanationDa?: string }) => {
  const { explanationDa, ...rest } = fields;
  const question = buildMatrix(id, rest);
  return explanationDa === undefined ? question : { ...question, explanationDa };
};
const web1Multi = (id: string, fields: Parameters<typeof buildMulti>[1] & { explanationDa?: string }) => {
  const { explanationDa, ...rest } = fields;
  const question = buildMulti(id, rest);
  return explanationDa === undefined ? question : { ...question, explanationDa };
};
const web1Matching = (id: string, fields: Parameters<typeof buildMatching>[1] & { explanationDa?: string }) => {
  const { explanationDa, ...rest } = fields;
  const question = buildMatching(id, rest);
  return explanationDa === undefined ? question : { ...question, explanationDa };
};
const web1CodeCompletion = (id: string, fields: Parameters<typeof buildCodeCompletion>[1] & { explanationDa?: string }) => {
  const { explanationDa, ...rest } = fields;
  const question = buildCodeCompletion(id, rest);
  return explanationDa === undefined ? question : { ...question, explanationDa };
};
const web1VisualChoice = (id: string, fields: Parameters<typeof buildVisualChoice>[1] & { explanationDa?: string }) => {
  const { explanationDa, ...rest } = fields;
  const question = buildVisualChoice(id, rest);
  return explanationDa === undefined ? question : { ...question, explanationDa };
};
const web1VisualCompletion = (id: string, fields: Parameters<typeof buildVisualCompletion>[1] & { explanationDa?: string }) => {
  const { explanationDa, ...rest } = fields;
  const question = buildVisualCompletion(id, rest);
  return explanationDa === undefined ? question : { ...question, explanationDa };
};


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
  build: (rng: Rng, version: 1 | 2 | 3) => { materials: Material[]; questions: GeneratedQuestionSpec[] };
}

const PLACEHOLDER = web1Provenance('generated');

/** Adds the worked bilingual feedback only to the live scenario revision. */
function withScenarioExplanation<T extends Question>(
  question: T,
  version: 1 | 2 | 3,
  en: string,
  da: string,
): T {
  return version === 3 ? ({ ...question, explanation: en, explanationDa: da } as T) : question;
}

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

function page01(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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
          withScenarioExplanation(
            web1Categorisation('web1.gen.p01.q01', {
              prompt: 'Classify the following HTML elements as semantic or non-semantic.',
              topics: ['web1.html-fundamentals'],
              provenance: PLACEHOLDER,
              tiles: tiles.map((element) => tile(`tile-${slug(element)}`, element)),
              categories: [tile('category-semantic', 'Semantic'), tile('category-non-semantic', 'Non-semantic')],
              grading: { mode: 'categorisation', maxPoints: 1, expected: expectedCategorisation },
            }),
            version,
            `${semanticPicks.join(', ')} describe the meaning of their content, so they are semantic. <div> and <span> are generic containers, so they are non-semantic.`,
            `${semanticPicks.join(', ')} beskriver betydningen af deres indhold og er derfor semantiske. <div> og <span> er generiske containere og er derfor ikke-semantiske.`,
          ),
      },
      {
         id: 'web1.gen.p01.q02',
        ...(version !== 1 ? {
          promptDa: 'Antag, at dokumentet bruger sin egen URL som base, og at mailhåndtering er konfigureret. Match hvert link med den handling, det beder om.',
        } : {}),
        baseId: 'web1.gen.p01.link-behaviour',
        topics: ['web1.html-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: links and URL forms)`],
        learningObjective: 'Predict what happens when different href forms and target attributes are clicked.',
        difficulty: 'introductory',
        create: () =>
          withScenarioExplanation(
            web1Matching('web1.gen.p01.q02', {
              prompt: version !== 1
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
                tile('target-new-tab', version !== 1 ? 'Opens in a new tab or window' : 'Opens a new browser tab'),
                tile('target-section', 'Navigates to a section on the same page'),
                tile('target-email', version !== 1 ? 'Uses the configured mail handler' : 'Opens the default email application'),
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
            version,
            `\`href="${pageFile}"\` is a relative URL for another page on the same site. \`mailto:${contactMail}\` asks the configured mail handler to compose a message. \`#${anchorId}\` jumps to the element with that id on this page. The absolute URL with \`target="_blank"\` asks for a new tab or window.`,
            `\`href="${pageFile}"\` er en relativ URL til en anden side på samme websted. \`mailto:${contactMail}\` beder den konfigurerede mailhåndtering om at oprette en meddelelse. \`#${anchorId}\` springer til elementet med det id på denne side. Den absolutte URL med \`target="_blank"\` beder om en ny fane eller et nyt vindue.`,
          ),
      },
      {
        id: 'web1.gen.p01.q03',
        promptDa: version !== 1
          ? `Omgiv teksten med disse tre elementer: ${requiredElements}. Du bestemmer rækkefølgen af starttaggene. Luk de inderste elementer først.`
          : `Placér HTML-tags, så de er korrekt indlejret. Teksten "${nestingText}" skal vises sådan: ${nestingChoice.map((element) => element.effectDa).join(', ')}.`,
        baseId: 'web1.gen.p01.nesting',
        topics: ['web1.html-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: document structure and nesting)`],
        learningObjective: 'Nest inline HTML elements correctly, closing tags in the reverse opening order.',
        difficulty: 'intermediate',
        create: () =>
          withScenarioExplanation(
            web1CodeCompletion('web1.gen.p01.q03', {
              prompt: version !== 1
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
            version,
            `The three opening tags can be nested in any order, but the closing tags must mirror the openings in reverse: the innermost element closes first. All six opening permutations are accepted.`,
            `De tre starttags kan indlejres i vilkårlig rækkefølge, men sluttaggene skal spejle starttaggene i omvendt rækkefølge: det inderste element lukkes først. Alle seks permutationer af starttaggene accepteres.`,
          ),
      },
      ...(version === 3 ? page01V3Extras(rng) : []),
    ],
  };
}

function page01V3Extras(rng: Rng): GeneratedQuestionSpec[] {
  const tableCode = `{{slot-01}}
    {{slot-02}}
        {{slot-03}}Time{{slot-04}}
        {{slot-05}}Event{{slot-06}}
    {{slot-07}}
    {{slot-08}}
        {{slot-09}}9:00 AM{{slot-10}}
        {{slot-11}}Welcome{{slot-12}}
    {{slot-13}}
{{slot-14}}`;
  const tableTokens = rng.shuffle([
    tile('tok-table-open', '<table>'),
    tile('tok-table-close', '</table>'),
    tile('tok-row-open', '<tr>'),
    tile('tok-row-close', '</tr>'),
    tile('tok-head-open', '<th>'),
    tile('tok-head-close', '</th>'),
    tile('tok-data-open', '<td>'),
    tile('tok-data-close', '</td>'),
  ]);
  const tableExpected: Record<string, string> = {
    'slot-01': 'tok-table-open',
    'slot-02': 'tok-row-open',
    'slot-03': 'tok-head-open',
    'slot-04': 'tok-head-close',
    'slot-05': 'tok-head-open',
    'slot-06': 'tok-head-close',
    'slot-07': 'tok-row-close',
    'slot-08': 'tok-row-open',
    'slot-09': 'tok-data-open',
    'slot-10': 'tok-data-close',
    'slot-11': 'tok-data-open',
    'slot-12': 'tok-data-close',
    'slot-13': 'tok-row-close',
    'slot-14': 'tok-table-close',
  };
  const urlRows = [
    { id: 'row-relative', label: '`schedule.html` is a relative URL.', labelDa: '`schedule.html` er en relativ URL.', value: 'True' },
    { id: 'row-root', label: 'A relative URL must always include the full path from the server root.', labelDa: 'En relativ URL skal altid indeholde hele stien fra serverens rod.', value: 'False' },
    { id: 'row-absolute', label: 'An absolute URL includes the protocol.', labelDa: 'En absolut URL indeholder protokollen.', value: 'True' },
    { id: 'row-current', label: 'A relative URL depends on the current page\'s location.', labelDa: 'En relativ URL afhænger af den aktuelle sides placering.', value: 'True' },
  ];
  return [
    {
      id: 'web1.gen.p01.q04',
      promptDa: 'Udfyld 2 × 2-skemaet. Den første række er en overskriftsrække med fed, centreret tekst. Genbrug tags, hvor det er nødvendigt.',
      baseId: 'web1.gen.p01.table-completion',
      topics: ['web1.html-fundamentals'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: tables and table sections)`],
      learningObjective: 'Build a 2 x 2 table with a header row and a data row using table, row, header and data tags.',
      difficulty: 'intermediate',
      create: () =>
        web1CodeCompletion('web1.gen.p01.q04', {
          prompt:
            'Complete the 2 x 2 schedule table. The first row is a header row with bold, centered text; reuse tags where needed.',
          topics: ['web1.html-fundamentals'],
          provenance: PLACEHOLDER,
          code: tableCode,
          slots: Array.from({ length: 14 }, (_, index) => ({ id: `slot-${String(index + 1).padStart(2, '0')}`, placeholder: '___' })),
          tokens: tableTokens,
          allowTokenReuse: true,
          grading: {
            mode: 'code-slots',
            maxPoints: 1,
            expected: tableExpected,
            sourceNote: 'The table, row, header and data tags are reused; a tag may fill more than one slot.',
          },
          explanation:
            'A table opens with `<table>`. Each row uses `<tr>`, header cells use `<th>` and data cells use `<td>`. The first row is `<th>Time</th><th>Event</th>`, the second is `<td>9:00 AM</td><td>Welcome</td>`, and the closing tags mirror the opens. `<tr>` is reused for the second row.',
          explanationDa:
            'En tabel åbnes med `<table>`. Hver række bruger `<tr>`, overskriftsceller bruger `<th>`, og dataceller bruger `<td>`. Den første række er `<th>Time</th><th>Event</th>`, den anden er `<td>9:00 AM</td><td>Welcome</td>`, og sluttaggene spejler starttaggene. `<tr>` genbruges til den anden række.',
        }),
    },
    {
      id: 'web1.gen.p01.q05',
      promptDa: 'Angiv for hvert udsagn, om det er sandt eller falsk.',
      baseId: 'web1.gen.p01.url-statements',
      topics: ['web1.html-fundamentals'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: relative and absolute URLs)`],
      learningObjective: 'Distinguish relative and absolute URLs and their dependence on the current page.',
      difficulty: 'introductory',
      create: () =>
        ({
          ...web1Matrix('web1.gen.p01.q05', {
            prompt: 'Classify each statement about URLs as true or false.',
            topics: ['web1.html-fundamentals'],
            provenance: PLACEHOLDER,
            rows: urlRows.map(({ id, label, labelDa }) => ({ id, label, labelDa })),
            columns: ['True', 'False'],
            grading: {
              mode: 'per-row',
              maxPoints: 4,
              expected: Object.fromEntries(urlRows.map(({ id, value }) => [id, value])),
            },
            explanation:
              '`schedule.html` is relative and resolves against the current page, so it does not need the server root. An absolute URL includes the protocol, while a relative URL depends on where the current page sits.',
            explanationDa:
              '`schedule.html` er relativ og opløses i forhold til den aktuelle side, så den behøver ikke serverens rod. En absolut URL indeholder protokollen, mens en relativ URL afhænger af, hvor den aktuelle side ligger.',
          }),
          columnsDa: ['Sandt', 'Falsk'],
        } satisfies Question),
    },
  ];
}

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

function page02(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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
        ...(version === 3 ? { promptDa: 'Hvad er den samlede bredde af hvert <div>-element, inklusive padding og kanter?' } : {}),
        baseId: 'web1.gen.p02.box-model-width',
        topics: ['web1.css-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: box model)`],
        learningObjective:
          'Compute the total rendered width of a content-box element from its width, padding, and border.',
        difficulty: 'intermediate',
        create: () =>
          withScenarioExplanation(
            web1Single('web1.gen.p02.q01', {
              prompt: version !== 1
                ? 'What is the total width of each <div>, including its padding and borders?'
                : 'What is the total width of the <div> elements?',
              topics: ['web1.css-fundamentals'],
              provenance: PLACEHOLDER,
              options: rng.shuffle(
                version === 3
                  ? [
                      option(`opt-${total}px`, `${total}px`),
                      option(`opt-${width}px`, `${width}px`),
                      option(`opt-${width + 2 * padding}px`, `${width + 2 * padding}px`),
                      option(`opt-${total + 2 * border}px`, `${total + 2 * border}px`),
                    ]
                  : [
                      option(`opt-${total}px`, `${total}px`),
                      option(`opt-${width}px`, `${width}px`),
                      option(`opt-${width + 2 * padding}px`, `${width + 2 * padding}px`),
                      option('opt-window-width', '100% of the browser window width.'),
                    ],
              ),
              grading: { mode: 'exact', maxPoints: 1, expected: `opt-${total}px` },
            }),
            version,
            `With \`box-sizing: content-box\`, the declared width ${width}px covers only the content. Add the left and right padding (2 x ${padding}px) and the left and right border (2 x ${border}px): ${width} + ${2 * padding} + ${2 * border} = ${total}px.`,
            `Med \`box-sizing: content-box\` dækker den angivne bredde på ${width}px kun indholdet. Læg venstre og højre padding (2 x ${padding}px) og venstre og højre kant (2 x ${border}px) til: ${width} + ${2 * padding} + ${2 * border} = ${total}px.`,
          ),
      },
      {
        id: 'web1.gen.p02.q02',
        ...(version === 3 ? { promptDa: 'Begge afsnit bruger den fælles side. Hvilken farve har teksten i det første og det andet afsnit?' } : {}),
        baseId: version === 3 ? 'web1.gen.p02.cascade-colour' : 'web1.gen.p02.inheritance',
        topics: ['web1.css-fundamentals'],
        sourceRefs: [
          NOTE_ANALYSIS_HTML_CSS,
          `${NOTE_ARCHIVE_HTML_CSS} (concept: cascade, specificity, and inheritance)`,
        ],
        learningObjective: version === 3
          ? 'Apply the cascade to an inline declaration and a stylesheet rule on the same shared page.'
          : 'Distinguish inherited CSS properties such as color from non-inherited layout properties such as width, padding, and border.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          version === 3
            ? web1Single('web1.gen.p02.q02', {
                prompt:
                  'Both paragraphs use the shared page. What colour is the text in the first paragraph and in the second paragraph?',
                topics: ['web1.css-fundamentals'],
                provenance: PLACEHOLDER,
                options: rng.shuffle([
                  option('opt-cascade-inline-sheet', `${inlineColor} / ${sheetColor}`),
                  option('opt-cascade-sheet-sheet', `${sheetColor} / ${sheetColor}`),
                  option('opt-cascade-inline-inline', `${inlineColor} / ${inlineColor}`),
                  option('opt-cascade-black-sheet', `black / ${sheetColor}`),
                ]),
                grading: { mode: 'exact', maxPoints: 1, expected: 'opt-cascade-inline-sheet' },
                explanation: `The first \`<p>\` has \`style="color: ${inlineColor};"\`, and an inline declaration outranks the stylesheet rule \`p { color: ${sheetColor}; }\` for a normal declaration. The second \`<p>\` has no inline colour, so the stylesheet makes it ${sheetColor}.`,
                explanationDa: `Det første \`<p>\` har \`style="color: ${inlineColor};"\`, og en inline-erklæring slår stylesheet-reglen \`p { color: ${sheetColor}; }\` for en normal erklæring. Det andet \`<p>\` har ingen inline-farve, så stylesheetet gør det ${sheetColor}.`,
              })
            : web1Single('web1.gen.p02.q02', {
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
        ...(version !== 1 ? {
          promptDa: 'Match selektorerne med deres specificitet og inline-deklarationen med dens plads i kaskaden. Antag, at alle deklarationer har samme vigtighed og stammer fra webstedet.',
        } : {}),
        baseId: 'web1.gen.p02.specificity',
        topics: ['web1.css-fundamentals'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: selectors and specificity)`],
        learningObjective: 'Order element, class, id, and inline selectors by CSS specificity.',
        difficulty: 'intermediate',
        create: () =>
          withScenarioExplanation(
            web1Matching('web1.gen.p02.q03', {
              prompt: version !== 1
                ? 'Match the selectors with their specificity and the inline declaration with its place in the cascade. Assume same-importance author declarations.'
                : 'The website uses different CSS selectors. Match the selector with its specificity level.',
              topics: ['web1.css-fundamentals'],
              provenance: PLACEHOLDER,
              fragments: [
                tile('frag-element', 'div'),
                tile('frag-class', `.${className}`),
                tile('frag-id', `#${idName}`),
                tile('frag-inline', version !== 1 ? `style="color: ${inlineColor};"` : 'style=""'),
              ],
              targets: [
                tile('target-lowest', 'Lowest specificity'),
                tile('target-medium', 'Medium specificity'),
                tile('target-high', 'High specificity'),
                tile('target-highest', version !== 1 ? 'Takes precedence over the stylesheet rules' : 'Highest specificity'),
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
            version,
            `The type selector \`div\` has the lowest specificity, the class selector \`.${className}\` outranks it, and the id selector \`#${idName}\` outranks both. The inline declaration \`style="color: ${inlineColor};"\` is not a selector, but it takes precedence over same-importance stylesheet rules.`,
            `Typeselektoren \`div\` har den laveste specificitet, klassevælgeren \`.${className}\` slår den, og id-selektoren \`#${idName}\` slår begge. Inline-erklæringen \`style="color: ${inlineColor};"\` er ikke en selektor, men den har forrang for stylesheet-regler med samme vigtighed.`,
          ),
      },
      ...(version === 3 ? page02V3Extras(rng) : []),
    ],
  };
}

function page02V3Extras(rng: Rng): GeneratedQuestionSpec[] {
  return [
    {
      id: 'web1.gen.p02.q04',
      promptDa: 'Den fælles HTML indlæser sit stilark med `<link href="css/styles.css" type="text/css" rel="stylesheet" />`. Hvad er fordelen ved at bruge dette eksterne stilark?',
      baseId: 'web1.gen.p02.external-css',
      topics: ['web1.css-fundamentals'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: external stylesheets)`],
      learningObjective: 'Explain why an external stylesheet linked from the head is reusable across pages.',
      difficulty: 'introductory',
      create: () =>
        web1Single('web1.gen.p02.q04', {
          prompt:
            'The shared HTML loads its styles with `<link href="css/styles.css" type="text/css" rel="stylesheet" />`. What is the advantage of this external stylesheet?',
          topics: ['web1.css-fundamentals'],
          provenance: PLACEHOLDER,
          options: rng.shuffle([
            { ...option('opt-external-reuse', 'One stylesheet can be reused across multiple pages.'), labelDa: 'Ét stilark kan genbruges på flere sider.' },
            { ...option('opt-external-override', 'It overrides all other styles automatically.'), labelDa: 'Det tilsidesætter automatisk alle andre styles.' },
            { ...option('opt-external-inline', 'It must be written inside the HTML document.'), labelDa: 'Det skal skrives inde i HTML-dokumentet.' },
            { ...option('opt-external-one', 'It applies only to the header element.'), labelDa: 'Det gælder kun for header-elementet.' },
          ]),
          grading: { mode: 'exact', maxPoints: 1, expected: 'opt-external-reuse' },
          explanation:
            'The `<link>` loads one external CSS file. Every page that includes the same link can reuse that file, so shared styles live in one place. The link does not override other styles by itself, it is not inline in the HTML, and its selectors can target any matching element, not only the header.',
          explanationDa:
            '`<link>` indlæser én ekstern CSS-fil. Hver side, der inkluderer det samme link, kan genbruge filen, så fælles styles ligger ét sted. Linket tilsidesætter ikke andre styles af sig selv, det er ikke inline i HTML, og dets selektorer kan ramme alle matchende elementer, ikke kun headeren.',
        }),
    },
    {
      id: 'web1.gen.p02.q05',
      promptDa: 'Hvilken CSS-selektor rammer kun `<h2>`-elementet med teksten "Mission" i den fælles HTML?',
      baseId: 'web1.gen.p02.mission-selector',
      topics: ['web1.css-fundamentals'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: selectors and descendant combinators)`],
      learningObjective: 'Choose the selector that targets one heading by its ancestor id.',
      difficulty: 'introductory',
      create: () =>
        web1Single('web1.gen.p02.q05', {
          prompt: 'Which CSS selector targets only the `<h2>` with the text "Mission" in the shared HTML?',
          topics: ['web1.css-fundamentals'],
          provenance: PLACEHOLDER,
          options: rng.shuffle([
            option('opt-mission-class', '.mission h2'),
            option('opt-mission-id', '#mission h2'),
            option('opt-main-h2', 'main h2'),
            option('opt-h2-id', 'h2#mission'),
          ]),
          grading: { mode: 'exact', maxPoints: 1, expected: 'opt-mission-id' },
          explanation:
            'The Mission heading sits inside `<div id="mission">`, so `#mission h2` selects exactly that heading. `.mission h2` needs a class named mission, which the div does not have; `main h2` also matches the Products heading; `h2#mission` would need an h2 with id mission, which does not exist.',
          explanationDa:
            'Mission-overskriften ligger inde i `<div id="mission">`, så `#mission h2` vælger præcis den overskrift. `.mission h2` kræver en klasse med navnet mission, som div-elementet ikke har; `main h2` matcher også Products-overskriften; `h2#mission` ville kræve et h2 med id mission, som ikke findes.',
        }),
    },
  ];
}

/* ------------------------------------------------------------------ *
 * Page 3 - Responsive Design
 * ------------------------------------------------------------------ */

function page03(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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
        promptDa: version !== 1
          ? `Hvor mange kolonner vises, når browserens visningsområde er ${width} px bredt? Brug koden nedenfor.`
          : `Hvor mange kolonner vises ved en skærmbredde på ${width}px? Brug koden nedenfor.`,
        baseId: 'web1.gen.p03.media-query-columns',
        topics: ['web1.responsive-design'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: responsive design and media queries)`],
        learningObjective: 'Apply media-query precedence to decide how many columns render at a given width.',
        difficulty: 'intermediate',
        create: () =>
          withScenarioExplanation(
            web1Single('web1.gen.p03.q01', {
              prompt: version !== 1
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
            version,
            columns === 1
              ? `At ${width}px the viewport is at or below ${t2}px, so both \`max-width\` queries match. The later rule for ${t2}px wins and sets one column.`
              : columns === 2
                ? `At ${width}px the viewport is above ${t2}px but at or below ${t1}px, so only the ${t1}px query matches and sets two columns.`
                : `At ${width}px the viewport is above ${t1}px, so neither \`max-width\` query matches and the base rule keeps three columns.`,
            columns === 1
              ? `Ved ${width}px er viewporten på eller under ${t2}px, så begge \`max-width\`-queries matcher. Den senere regel for ${t2}px vinder og sætter én kolonne.`
              : columns === 2
                ? `Ved ${width}px er viewporten over ${t2}px, men på eller under ${t1}px, så kun queryen for ${t1}px matcher og sætter to kolonner.`
                : `Ved ${width}px er viewporten over ${t1}px, så ingen af \`max-width\`-queries matcher, og basisreglen beholder tre kolonner.`,
          ),
      },
      ...(version === 3 ? [] : [{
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
      }]),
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

function page04(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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
          return withScenarioExplanation(
            {
              ...web1VisualChoice('web1.gen.p04.q01', {
                prompt: 'How will the items be placed in the grid?',
                topics: ['web1.css-grid'],
                provenance: PLACEHOLDER,
                choices: version >= 2
                  ? choices.map((choice, index) => ({ ...choice, label: `Layout ${index + 1}`, labelDa: `Layout ${index + 1}` }))
                  : choices,
                grading: { mode: 'visual-choice', maxPoints: 1, expected: 'choice-spanning' },
              }),
              // These choices were already shuffled before assigning their display numbers.
              ...(version >= 2 ? { fixedOrder: true } : {}),
            },
            version,
            `Item A spans every column through \`grid-column: 1 / ${columns + 1}\`, so it fills the first row. B and C fill the next row,${columns === 2 ? ` and D starts the third row with an empty cell beside it.` : ` and D fills the last cell of the second row.`}`,
            `Element A spænder over alle kolonner via \`grid-column: 1 / ${columns + 1}\`, så det fylder den første række. B og C fylder den næste række,${columns === 2 ? ` og D starter den tredje række med en tom celle ved siden af.` : ` og D fylder den sidste celle i den anden række.`}`,
          );
        },
      },
      {
        id: 'web1.gen.p04.q02',
        ...(version === 3 ? { promptDa: 'Hvad sker der, hvis der tilføjes et femte element?' } : {}),
        baseId: 'web1.gen.p04.fifth-item',
        topics: ['web1.css-grid'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: Grid auto-placement)`],
        learningObjective: 'Trace where auto-placement puts a fifth item after a full-width first row.',
        difficulty: 'intermediate',
        create: () =>
          version === 3
            ? web1Single('web1.gen.p04.q02', {
                prompt: 'A fifth item is added after D. What happens to it?',
                topics: ['web1.css-grid'],
                provenance: PLACEHOLDER,
                options: rng.shuffle([
                  {
                    ...option(
                      fillsExistingRow ? 'opt-fill-existing-row' : 'opt-create-new-row',
                      fillsExistingRow
                        ? `It fills the empty cell next to D in the existing row ${fourth.row + 1}`
                        : `It creates a new row (row ${fifth.row + 1}) automatically`,
                    ),
                    labelDa: fillsExistingRow
                      ? `Det udfylder den tomme celle ved siden af D i den eksisterende række ${fourth.row + 1}`
                      : `Det opretter automatisk en ny række (række ${fifth.row + 1})`,
                  },
                  { ...option('opt-hidden', 'It is hidden because every grid cell is already full'), labelDa: 'Det er skjult, fordi hver gittercelle allerede er fyldt' },
                  { ...option('opt-new-column', 'It creates a new column'), labelDa: 'Det opretter en ny kolonne' },
                  { ...option('opt-overlaps', 'It overlaps the item in the last row'), labelDa: 'Det overlapper elementet i den sidste række' },
                ]),
                grading: {
                  mode: 'exact',
                  maxPoints: 1,
                  expected: fillsExistingRow ? 'opt-fill-existing-row' : 'opt-create-new-row',
                },
                explanation: fillsExistingRow
                  ? `A spans both columns of the first row, B and C fill the second row, and D sits in the third row with one empty cell beside it. The fifth item auto-places into that empty cell, so it stays in row ${fourth.row + 1}.`
                  : `A spans all ${columns} columns of the first row, B, C and D fill the second row, and the grid has no empty cell left there. The fifth item starts a new row ${fifth.row + 1} in the first column.`,
                explanationDa: fillsExistingRow
                  ? `A spænder over begge kolonner i første række, B og C fylder anden række, og D står i tredje række med én tom celle ved siden af. Det femte element placeres automatisk i den tomme celle og bliver i række ${fourth.row + 1}.`
                  : `A spænder over alle ${columns} kolonner i første række, B, C og D fylder anden række, og der er ingen ledig celle der. Det femte element starter en ny række ${fifth.row + 1} i første kolonne.`,
              })
            : web1Single('web1.gen.p04.q02', {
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
      ...(version === 3 ? page04V3Extras(rng, columns, gap, plain, doubled, spanned) : []),
    ],
  };
}

function page04V3Extras(
  rng: Rng,
  columns: number,
  gap: number,
  plain: PlacedCell[],
  doubled: PlacedCell[],
  spanned: PlacedCell[],
): GeneratedQuestionSpec[] {
  const layoutChoices = rng.shuffle([
    { id: 'choice-plain', label: 'Layout 1', layout: layoutCells('choice-plain', plain) },
    { id: 'choice-spanning', label: 'Layout 2', layout: layoutCells('choice-spanning', spanned) },
    { id: 'choice-doubled', label: 'Layout 3', layout: layoutCells('choice-doubled', doubled) },
  ]);
  return [
    {
      id: 'web1.gen.p04.q03',
      promptDa: `Hvad gør CSS-reglen \`.a { grid-column: 1 / ${columns + 1}; }\`?`,
      baseId: 'web1.gen.p04.column-span',
      topics: ['web1.css-grid'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: Grid placement)`],
      learningObjective: 'Interpret a grid-column line range that spans every explicit column.',
      difficulty: 'intermediate',
      create: () =>
        web1Single('web1.gen.p04.q03', {
          prompt: `What does the rule \`.a { grid-column: 1 / ${columns + 1}; }\` do in this grid?`,
          topics: ['web1.css-grid'],
          provenance: PLACEHOLDER,
          options: rng.shuffle([
            { ...option('opt-span-all', `Spans all ${columns} columns in the grid`), labelDa: `Spænder over alle ${columns} kolonner i gitteret` },
            { ...option('opt-column-one', 'Places the item in column 1 only'), labelDa: 'Placerer elementet kun i kolonne 1' },
            { ...option('opt-row-two', 'Moves the item to the second row'), labelDa: 'Flytter elementet til anden række' },
            { ...option('opt-new-column', 'Creates a new column'), labelDa: 'Opretter en ny kolonne' },
          ]),
          grading: { mode: 'exact', maxPoints: 1, expected: 'opt-span-all' },
          explanation: `The grid has ${columns} columns and therefore ${columns + 1} column lines. \`1 / ${columns + 1}\` starts at line 1 and ends at line ${columns + 1}, so the item covers all ${columns} columns.`,
          explanationDa: `Gridet har ${columns} kolonner og derfor ${columns + 1} kolonnelinjer. \`1 / ${columns + 1}\` starter ved linje 1 og slutter ved linje ${columns + 1}, så elementet dækker alle ${columns} kolonner.`,
        }),
    },
    {
      id: 'web1.gen.p04.q04',
      promptDa: 'Hvordan ser layoutet ud, hvis reglen for `.a` fjernes?',
      baseId: 'web1.gen.p04.remove-span',
      topics: ['web1.css-grid'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: Grid auto-placement)`],
      learningObjective: 'Predict auto-placement when the only explicit grid-column rule is removed.',
      difficulty: 'intermediate',
      create: () => ({
        ...web1VisualChoice('web1.gen.p04.q04', {
          prompt: 'What layout results if the `.a` rule is removed?',
          topics: ['web1.css-grid'],
          provenance: PLACEHOLDER,
          choices: layoutChoices.map((choice, index) => ({
            ...choice,
            label: `Layout ${index + 1}`,
            labelDa: `Layout ${index + 1}`,
          })),
          grading: { mode: 'visual-choice', maxPoints: 1, expected: 'choice-plain' },
          explanation: `Without the \`.a\` rule, all four items auto-place in source order. ${columns === 2 ? 'A and B fill the first row, and C and D fill the second row.' : 'A, B and C fill the first row, and D starts the second row.'}`,
          explanationDa: `Uden reglen for \`.a\` placeres alle fire elementer automatisk i kildeorden. ${columns === 2 ? 'A og B fylder første række, og C og D fylder anden række.' : 'A, B og C fylder første række, og D starter anden række.'}`,
        }),
        fixedOrder: true,
      }),
    },
    {
      id: 'web1.gen.p04.q05',
      promptDa: `Hvilken virkning har \`gap: ${gap}px\` i dette layout?`,
      baseId: 'web1.gen.p04.gap',
      topics: ['web1.css-grid'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: Grid gutters)`],
      learningObjective: 'Distinguish a grid gap from padding and outer margins.',
      difficulty: 'introductory',
      create: () =>
        web1Single('web1.gen.p04.q05', {
          prompt: `What is the effect of \`gap: ${gap}px\` in this layout?`,
          topics: ['web1.css-grid'],
          provenance: PLACEHOLDER,
          options: rng.shuffle([
            { ...option('opt-gap-between', `Adds ${gap}px between rows and columns`), labelDa: `Tilføjer ${gap}px mellem rækker og kolonner` },
            { ...option('opt-gap-padding', `Adds ${gap}px of padding inside every item`), labelDa: `Tilføjer ${gap}px padding inde i hvert element` },
            { ...option('opt-gap-margin', `Adds ${gap}px of margin around the container`), labelDa: `Tilføjer ${gap}px margin omkring containeren` },
            { ...option('opt-gap-column', 'Creates a new column'), labelDa: 'Opretter en ny kolonne' },
          ]),
          grading: { mode: 'exact', maxPoints: 1, expected: 'opt-gap-between' },
          explanation: `\`gap: ${gap}px\` is the gutter between grid tracks: ${gap}px between adjacent columns and between adjacent rows. It is not padding inside an item or margin around the container.`,
          explanationDa: `\`gap: ${gap}px\` er mellemrummet mellem gridspor: ${gap}px mellem tilstødende kolonner og mellem tilstødende rækker. Det er ikke padding inde i et element eller margin omkring containeren.`,
        }),
    },
  ];
}

/* ------------------------------------------------------------------ *
 * Page 5 - HTML Forms and Validation
 * ------------------------------------------------------------------ */

const digits = (count: number, rng: Rng): string =>
  Array.from({ length: count }, () => rng.int(10)).join('');

function page05(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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
            required>${version === 3 ? `

        <label for="comment">Comment</label>
        <textarea
            id="comment"
            name="comment"
            required
            minlength="10"></textarea>

        <input type="submit" value="Submit">` : ''}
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
          withScenarioExplanation(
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
            version,
            `The pattern requires ${groupSizes[0]}, ${groupSizes[1]} and ${groupSizes[2]} digits separated by hyphens. \`${validPhone}\` has exactly those groups. \`${oversizedPhone}\` has an extra digit in the first group, \`${lettersPhone}\` contains a letter, and \`${flatPhone}\` has no hyphens.`,
            `Mønsteret kræver ${groupSizes[0]}, ${groupSizes[1]} og ${groupSizes[2]} cifre adskilt af bindestreger. \`${validPhone}\` har præcis disse grupper. \`${oversizedPhone}\` har et ekstra ciffer i første gruppe, \`${lettersPhone}\` indeholder et bogstav, og \`${flatPhone}\` har ingen bindestreger.`,
          ),
      },
      {
        id: 'web1.gen.p05.q02',
        baseId: 'web1.gen.p05.age-validity-matrix',
        topics: ['web1.html-forms'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: native validation)`],
        learningObjective: 'Classify age values against the min and max attributes of a number input.',
        difficulty: 'intermediate',
        create: () => {
          const matrix = web1Matrix('web1.gen.p05.q02', {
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
          });
          return withScenarioExplanation(
            version === 3
              ? { ...matrix, columnsDa: ageColumns.map((column) => (column === 'valid' ? 'gyldig' : 'ugyldig')) }
              : matrix,
            version,
            `The Age field accepts numbers from ${minAge} to ${maxAge}, inclusive. ${minAge - 1} is below the minimum and ${maxAge + 1} is above the maximum, so both are invalid; ${minAge} and ${maxAge} are valid.`,
            `Alder-feltet accepterer tal fra ${minAge} til ${maxAge}, begge inklusive. ${minAge - 1} er under minimum, og ${maxAge + 1} er over maksimum, så begge er ugyldige; ${minAge} og ${maxAge} er gyldige.`,
          );
        },
      },
      ...(version === 3 ? page05V3Extras(rng, minAge, maxAge, validPhone, flatPhone) : []),
    ],
  };
}

function page05V3Extras(
  rng: Rng,
  minAge: number,
  maxAge: number,
  validPhone: string,
  flatPhone: string,
): GeneratedQuestionSpec[] {
  const commentLong = 'This is the WEB1 exam';
  const commentLongDa = 'Dette er WEB1-eksamen';
  const commentShort = 'Hi';
  const validationCss: Material = {
    id: 'web1.gen.p05.q05.mat.css',
    type: 'code',
    language: 'css',
    title: 'Validation styling',
    content: `input:invalid,\ntextarea:invalid {\n    border: 2px solid red;\n}\n\ninput:valid,\ntextarea:valid {\n    border: 2px solid green;\n}`,
  };
  const fieldRows = [
    { id: 'row-age-low', label: `Age: ${minAge - 1}`, labelDa: `Alder: ${minAge - 1}`, key: 'invalid' },
    { id: 'row-age-high', label: `Age: ${maxAge}`, labelDa: `Alder: ${maxAge}`, key: 'valid' },
    { id: 'row-phone-valid', label: `Phone: ${validPhone}`, labelDa: `Telefon: ${validPhone}`, key: 'valid' },
    { id: 'row-phone-flat', label: `Phone: ${flatPhone}`, labelDa: `Telefon: ${flatPhone}`, key: 'invalid' },
    { id: 'row-comment-short', label: `Comment: "${commentShort}"`, labelDa: `Kommentar: "${commentShort}"`, key: 'invalid' },
    { id: 'row-comment-long', label: `Comment: "${commentLong}"`, labelDa: `Kommentar: "${commentLongDa}"`, key: 'valid' },
  ];
  return [
    {
      id: 'web1.gen.p05.q03',
      promptDa: 'Hvilken tekst kan indsendes i kommentarfeltet? Feltet er påkrævet og har minlength="10".',
      baseId: 'web1.gen.p05.textarea-validation',
      topics: ['web1.html-forms'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: textarea validation)`],
      learningObjective: 'Apply required and minlength validation to a textarea value.',
      difficulty: 'intermediate',
      create: () =>
        web1Single('web1.gen.p05.q03', {
          prompt: 'Which text can be submitted in the Comment field? The field is required and has `minlength="10"`.',
          topics: ['web1.html-forms'],
          provenance: PLACEHOLDER,
          options: rng.shuffle([
            option('opt-comment-hello', 'Hello'),
            { ...option('opt-comment-long', commentLong), labelDa: commentLongDa },
            option('opt-comment-hi', commentShort),
            { ...option('opt-comment-empty', '(empty text)'), labelDa: '(tom tekst)' },
          ]),
          grading: { mode: 'exact', maxPoints: 1, expected: 'opt-comment-long' },
          explanation: `The textarea is required, so the empty value fails. \`minlength="10"\` rejects "Hello" (5 characters) and "Hi" (2 characters). "${commentLong}" has ${commentLong.length} characters and passes both checks.`,
          explanationDa: `Textarea-feltet er påkrævet, så den tomme værdi fejler. \`minlength="10"\` afviser "Hello" (5 tegn) og "Hi" (2 tegn). "${commentLongDa}" har ${commentLongDa.length} tegn og består begge tjek.`,
        }),
    },
    {
      id: 'web1.gen.p05.q04',
      promptDa: 'Formularen har ingen method-attribut. Brugeren udfylder alle felter korrekt og klikker på Submit. Hvilke udsagn er korrekte? Vælg alle relevante svar.',
      baseId: 'web1.gen.p05.form-submission',
      topics: ['web1.html-forms'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: form submission)`],
      learningObjective: 'Explain the default GET submission, name/value pairs and the role of fieldset.',
      difficulty: 'intermediate',
      create: () =>
        web1Multi('web1.gen.p05.q04', {
          prompt:
            'The form has no `method` attribute. The user fills every field correctly and clicks Submit. Which statements are correct? Select all that apply.',
          topics: ['web1.html-forms'],
          provenance: PLACEHOLDER,
          options: rng.shuffle([
            { ...option('opt-submit-names', 'Each control is sent as a name/value pair, for example `age=24`.'), labelDa: 'Hvert felt sendes som et navn/værdi-par, for eksempel `age=24`.' },
            { ...option('opt-submit-address', 'The submitted data appears in the browser address bar.'), labelDa: 'De indsendte data vises i browserens adresselinje.' },
            { ...option('opt-submit-get', 'With no `method` attribute, the browser uses GET.'), labelDa: 'Uden en `method`-attribut bruger browseren GET.' },
            { ...option('opt-submit-id', 'Each control is sent under its `id` attribute.'), labelDa: 'Hvert felt sendes under sin `id`-attribut.' },
            { ...option('opt-submit-fieldset', 'The fieldset combines every field into one submitted value.'), labelDa: 'Fieldsettet kombinerer alle felter til én indsendt værdi.' },
          ]),
          grading: {
            mode: 'all',
            maxPoints: 1,
            expected: ['opt-submit-names', 'opt-submit-address', 'opt-submit-get'],
          },
          explanation:
            'A successful control contributes its `name` and current value; the browser does not use `id` for submission. With no `method`, the form uses GET and appends the name/value pairs to the URL, so they appear in the address bar. A `fieldset` groups controls but does not combine their values.',
          explanationDa:
            'Et gyldigt felt bidrager med sit `name` og sin aktuelle værdi; browseren bruger ikke `id` til indsendelsen. Uden `method` bruger formularen GET og føjer navn/værdi-parrene til URL\'en, så de vises i adresselinjen. Et `fieldset` grupperer felterne, men kombinerer ikke deres værdier.',
        }),
    },
    {
      id: 'web1.gen.p05.q05',
      promptDa: 'CSS-koden nedenfor tilføjes til den fælles formular. Inddel hver feltværdi efter, om den får en grøn kant (:valid) eller en rød kant (:invalid).',
      baseId: 'web1.gen.p05.validity-matrix',
      topics: ['web1.html-forms'],
      sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: :valid and :invalid)`],
      learningObjective: 'Classify form values against the native validity pseudo-classes.',
      difficulty: 'intermediate',
      create: () =>
        ({
          ...web1Matrix('web1.gen.p05.q05', {
            prompt:
              'The CSS below is added to the shared form. Does each field value get a green border (`:valid`) or a red border (`:invalid`)?',
            topics: ['web1.html-forms'],
            provenance: PLACEHOLDER,
            material: validationCss,
            rows: fieldRows.map(({ id, label, labelDa }) => ({ id, label, labelDa })),
            columns: ['Green border (:valid)', 'Red border (:invalid)'],
            grading: {
              mode: 'per-row',
              maxPoints: fieldRows.length,
              expected: Object.fromEntries(
                fieldRows.map(({ id, key }) => [id, key === 'valid' ? 'Green border (:valid)' : 'Red border (:invalid)']),
              ),
            },
            explanation:
              `The Age field accepts ${minAge}-${maxAge}, so ${minAge - 1} is invalid and ${maxAge} is valid. The phone value must match the digit pattern: ${validPhone} is valid and ${flatPhone} is not. The Comment field is required with at least 10 characters, so "Hi" is invalid and "${commentLong}" is valid.`,
            explanationDa:
              `Alder-feltet accepterer ${minAge}-${maxAge}, så ${minAge - 1} er ugyldig og ${maxAge} er gyldig. Telefonværdien skal matche ciffermønsteret: ${validPhone} er gyldig, og ${flatPhone} er ikke. Kommentarfeltet er påkrævet med mindst 10 tegn, så "Hi" er ugyldig, og "${commentLongDa}" er gyldig.`,
          }),
          columnsDa: ['Grøn kant (:valid)', 'Rød kant (:invalid)'],
        } satisfies Question),
    },
  ];
}

/* ------------------------------------------------------------------ *
 * Page 6 - Web Accessibility
 * ------------------------------------------------------------------ */

function page06(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const photos = [
    ['harbour.jpg', 'Fishing boats in the harbour at sunset', 'Fiskerbåde i havnen ved solnedgang'],
    ['reading-room.jpg', 'Students reading at long wooden tables', 'Studerende læser ved lange træborde'],
    ['pottery.jpg', 'A potter shaping a clay bowl', 'En keramiker former en lerskål'],
  ] as const;
  const [photo, matchedDescription, matchedDescriptionDa] = rng.pick(photos);
  const [, description, descriptionDa] = version === 1
    ? rng.pick(photos)
    : [photo, matchedDescription, matchedDescriptionDa];

  const accessibilityPage: Material = {
    id: 'web1.gen.p06.mat.html',
    type: 'code',
    language: 'html',
    title: 'Shared HTML',
    content: `<body>
    <a href="#main-content">Skip to main content</a>

    <header>
        <h1>VIA Travel</h1>
    </header>

    <nav>
        <a href="index.html">Home</a>
        <a href="destinations.html">Read more</a>
    </nav>

    <main id="main-content">
        <h2>Paris</h2>
        <img src="paris.jpg">
        <p style="color: #cccccc; background: #ffffff;">
            Visit Paris this summer.
        </p>
        <a href="booking.html">Click here</a>
    </main>
</body>`,
  };
  const principleRows = [
    { id: 'row-blind-only', label: 'Accessibility is only relevant for blind users.', labelDa: 'Tilgængelighed er kun relevant for blinde brugere.', value: 'False' },
    { id: 'row-source-order', label: 'Screen readers read content in the HTML source order.', labelDa: 'Skærmlæsere læser indhold i HTML-kildens rækkefølge.', value: 'True' },
    { id: 'row-contrast', label: 'Good colour contrast improves readability.', labelDa: 'God farvekontrast forbedrer læsbarheden.', value: 'True' },
    { id: 'row-remove-css', label: 'Removing CSS can help evaluate accessibility.', labelDa: 'At fjerne CSS kan hjælpe med at vurdere tilgængelighed.', value: 'True' },
  ];
  return {
    materials: version === 3 ? [accessibilityPage] : [],
    questions: [
      {
        id: 'web1.gen.p06.q01',
        promptDa: version === 3
          ? 'Hvad er det primære formål med springlinket øverst på siden?'
          : `Siden viser ${photo}, et billede der formidler information og har motivet "${descriptionDa}". Hvilket billedelement er det mest tilgængelige valg?`,
        baseId: version === 3 ? 'web1.gen.p06.skip-link' : 'web1.gen.p06.alt-text',
        topics: ['web1.web-accessibility'],
        sourceRefs: [
          NOTE_ANALYSIS_HTML_CSS,
          `${NOTE_ARCHIVE_HTML_CSS} (concept: accessible link and image text)`,
        ],
        learningObjective: version === 3
          ? 'Explain the purpose of a skip link for keyboard and screen-reader users.'
          : 'Choose meaningful alt text for an informative image and reject generic or missing alt values.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          version === 3
            ? web1Single('web1.gen.p06.q01', {
                prompt: 'What is the primary purpose of the skip link at the top of the page?',
                topics: ['web1.web-accessibility'],
                provenance: PLACEHOLDER,
                options: rng.shuffle([
                  { ...option('opt-skip-main', 'Jump directly to the main content'), labelDa: 'Spring direkte til hovedindholdet' },
                  { ...option('opt-skip-validate', 'Validate the form'), labelDa: 'Validere formularen' },
                  { ...option('opt-skip-size', 'Change the text size'), labelDa: 'Ændre tekststørrelsen' },
                  { ...option('opt-skip-tab', 'Open a new browser tab'), labelDa: 'Åbne en ny fane i browseren' },
                ]),
                grading: { mode: 'exact', maxPoints: 1, expected: 'opt-skip-main' },
                explanation:
                  'The skip link points to `#main-content`, the id of the `<main>` element. Keyboard and screen-reader users can bypass the repeated navigation and reach the page content directly.',
                explanationDa:
                  'Springlinket peger på `#main-content`, som er id\'et på `<main>`-elementet. Brugere med tastatur eller skærmlæser kan springe den gentagne navigation over og nå direkte til sidens indhold.',
              })
            : web1Single('web1.gen.p06.q01', {
                prompt: `The page shows ${photo}, a meaningful photo described as "${description}". Which image element is the most accessible choice?`,
                topics: ['web1.web-accessibility'],
                provenance: PLACEHOLDER,
                options: rng.shuffle([
                  {
                    ...option('opt-descriptive-alt', `<img src="${photo}" alt="${description}">`),
                    ...(version !== 1 ? { labelDa: `<img src="${photo}" alt="${descriptionDa}">` } : {}),
                  },
                  option('opt-missing-alt', `<img src="${photo}">`),
                  {
                    ...option('opt-generic-alt', `<img src="${photo}" alt="image">`),
                    ...(version !== 1 ? { labelDa: `<img src="${photo}" alt="billede">` } : {}),
                  },
                  option('opt-empty-alt', `<img src="${photo}" alt="">`),
                ]),
                grading: { mode: 'exact', maxPoints: 1, expected: 'opt-descriptive-alt' },
                ...(description !== matchedDescription ? {
                  explanation: 'The saved key uses the description supplied in the question. This older mock paired the filename with a description of a different photo. In a real page, `alt` should convey the actual image’s meaning in context.',
                  explanationDa: 'Det gemte facit bruger beskrivelsen i spørgsmålet. Denne ældre prøve parrede filnavnet med beskrivelsen af et andet billede. På en rigtig side skal `alt` formidle det viste billedes betydning i sammenhængen.',
                } : {}),
              }),
      },
      {
        id: 'web1.gen.p06.q02',
        ...(version === 3 ? { promptDa: 'Angiv for hvert udsagn, om det er sandt eller falsk.' } : {}),
        baseId: version === 3 ? 'web1.gen.p06.principles' : 'web1.gen.p06.keyboard-focus',
        topics: ['web1.web-accessibility'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: keyboard focus)`],
        learningObjective: version === 3
          ? 'Evaluate common accessibility principles about users, source order, contrast and CSS.'
          : 'Identify elements that receive keyboard focus by default, without extra attributes or scripts.',
        difficulty: 'introductory',
        note: beyondExamNote,
        create: () =>
          version === 3
            ? ({
                ...web1Matrix('web1.gen.p06.q02', {
                  prompt: 'Classify each statement about accessibility as true or false.',
                  topics: ['web1.web-accessibility'],
                  provenance: PLACEHOLDER,
                  rows: principleRows.map(({ id, label, labelDa }) => ({ id, label, labelDa })),
                  columns: ['True', 'False'],
                  grading: {
                    mode: 'per-row',
                    maxPoints: 4,
                    expected: Object.fromEntries(principleRows.map(({ id, value }) => [id, value])),
                  },
                  explanation:
                    'Accessibility affects users with visual, motor, cognitive and temporary impairments, not only blind users. Screen readers follow source order, contrast affects readability, and removing CSS exposes the document structure for review.',
                  explanationDa:
                    'Tilgængelighed påvirker brugere med visuelle, motoriske, kognitive og midlertidige funktionsnedsættelser, ikke kun blinde. Skærmlæsere følger kildeordenen, kontrast påvirker læsbarheden, og fjernelse af CSS blotlægger dokumentets struktur.',
                }),
                columnsDa: ['Sandt', 'Falsk'],
              } satisfies Question)
            : web1Single('web1.gen.p06.q02', {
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
      ...(version === 3 ? [{
        id: 'web1.gen.p06.q03',
        promptDa: 'En tilgængelighedsgennemgang kører Lighthouse og et manuelt tjek af linktekster på denne side. Hvilke problemer vil den rapportere? Vælg alle relevante svar.',
        baseId: 'web1.gen.p06.audit',
        topics: ['web1.web-accessibility'],
        sourceRefs: [NOTE_ANALYSIS_HTML_CSS, `${NOTE_ARCHIVE_HTML_CSS} (concept: accessibility audits)`],
        learningObjective: 'Identify missing alt text, low contrast and generic link text in a page audit.',
        difficulty: 'intermediate',
        create: () =>
          web1Multi('web1.gen.p06.q03', {
            prompt:
              'An accessibility review runs Lighthouse and a manual link-text check on this page. Which issues would it report? Select all that apply.',
            topics: ['web1.web-accessibility'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              { ...option('opt-audit-alt', 'The image has no alternative text.'), labelDa: 'Billedet har ingen alternativ tekst.' },
              { ...option('opt-audit-contrast', 'The paragraph text has insufficient colour contrast.'), labelDa: 'Afsnitsteksten har utilstrækkelig farvekontrast.' },
              { ...option('opt-audit-link', 'The "Click here" link text does not describe its destination.'), labelDa: 'Linkteksten "Click here" beskriver ikke sin destination.' },
              { ...option('opt-audit-skip', 'The skip link does not reach the main content.'), labelDa: 'Springlinket når ikke hovedindholdet.' },
              { ...option('opt-audit-h1', 'The page has no `<h1>` heading.'), labelDa: 'Siden har ingen `<h1>`-overskrift.' },
              { ...option('opt-audit-relative', 'The navigation uses relative URLs.'), labelDa: 'Navigationen bruger relative URL\'er.' },
            ]),
            grading: {
              mode: 'all',
              maxPoints: 1,
              expected: ['opt-audit-alt', 'opt-audit-contrast', 'opt-audit-link'],
            },
            explanation:
              'The `<img>` has no `alt`; `#cccccc` on `#ffffff` is about 1.6:1, below 4.5:1; and "Click here" is not descriptive. The skip link targets `#main-content`, which exists, the page has an `<h1>`, and relative URLs are not an accessibility failure. Lighthouse places descriptive link text under SEO, so the manual check catches it.',
            explanationDa:
              '`<img>` har ingen `alt`; `#cccccc` på `#ffffff` er ca. 1,6:1, under 4,5:1; og "Click here" beskriver ikke målet. Springlinket peger på `#main-content`, som findes, siden har en `<h1>`, og relative URL\'er er ikke en tilgængelighedsfejl. Lighthouse placerer beskrivende linktekst under SEO, så det manuelle tjek fanger det.',
          }),
      } satisfies GeneratedQuestionSpec] : []),
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 7 - JavaScript Variable Scope
 * ------------------------------------------------------------------ */

function page07(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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
          withScenarioExplanation(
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
            version,
            `${functionName} declares a new local \`${variable}\` set to "${inner}", which shadows the outer "${outer}". The first console.log() runs inside ${functionName}(), so it prints "${inner}".`,
            `${functionName} erklærer en ny lokal \`${variable}\` med værdien "${inner}", som skygger for den ydre "${outer}". Den første console.log() kører inde i ${functionName}(), så den udskriver "${inner}".`,
          ),
      },
      ...(version === 3 ? [{
        id: 'web1.gen.p07.q02',
        promptDa: 'Angiv for hvert udsagn om den fælles kode, om det er sandt eller falsk.',
        baseId: 'web1.gen.p07.scope-statements',
        topics: ['web1.js-variables-scope'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: global and local scope)`],
        learningObjective: 'Evaluate statements about a shadowed local variable and the unchanged global variable.',
        difficulty: 'introductory',
        create: () =>
          ({
            ...web1Matrix('web1.gen.p07.q02', {
              prompt: 'Classify each statement about the shared code as true or false.',
              topics: ['web1.js-variables-scope'],
              provenance: PLACEHOLDER,
              rows: [
                { id: 'row-global-changed', label: 'The global variable is changed by the function.', labelDa: 'Den globale variabel ændres af funktionen.' },
                { id: 'row-local-scope', label: `The variable inside ${functionName}() has local scope.`, labelDa: `Variablen inde i ${functionName}() har lokalt scope.` },
                { id: 'row-two-variables', label: `Two different variables named ${variable} exist.`, labelDa: `Der findes to forskellige variabler med navnet ${variable}.` },
              ],
              columns: ['True', 'False'],
              grading: {
                mode: 'per-row',
                maxPoints: 3,
                expected: { 'row-global-changed': 'False', 'row-local-scope': 'True', 'row-two-variables': 'True' },
              },
              explanation:
                `The \`let ${variable} = "${inner}"\` inside ${functionName}() is a new local binding. It does not assign to the outer \`let ${variable} = "${outer}"\`, so the global value stays "${outer}" and the final console.log() prints it.`,
              explanationDa:
                `\`let ${variable} = "${inner}"\` inde i ${functionName}() er en ny lokal binding. Den tildeler ikke den ydre \`let ${variable} = "${outer}"\`, så den globale værdi forbliver "${outer}", og den sidste console.log() udskriver den.`,
            }),
            columnsDa: ['Sandt', 'Falsk'],
          } satisfies Question),
      } satisfies GeneratedQuestionSpec] : []),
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

function page08(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const statements = rng.shuffle([...DECLARATION_STATEMENTS]).slice(0, 3);
  const keywords = version === 3
    ? ['const', 'let', 'var']
    : [...new Set(statements.map((statement) => statement.keyword))];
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
          withScenarioExplanation(
            web1Matching('web1.gen.p08.q01', {
              prompt:
                'Classify each statement according to whether it applies to const, let, or var. (Answer options can be reused.)',
              topics: ['web1.js-variables-scope'],
              provenance: PLACEHOLDER,
              fragments: statements.map(({ id, text }) =>
                tile(id, version !== 1 ? DECLARATION_STATEMENTS_V2[id] ?? text : text),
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
            version,
            statements
              .map((statement) => `"${DECLARATION_STATEMENTS_V2[statement.id] ?? statement.text}" describes ${statement.keyword}.`)
              .join(' ') +
              ' `const` cannot be reassigned, `var` is function-scoped, and `let` is block-scoped with a temporal dead zone.',
            statements
              .map((statement) => `"${DECLARATION_STATEMENTS_V2[statement.id] ?? statement.text}" beskriver ${statement.keyword}.`)
              .join(' ') +
              ' `const` kan ikke tildeles en ny værdi, `var` har funktionsscope, og `let` har blokscope med en midlertidig død zone.',
          ),
      },
      ...(version === 3 ? [{
        id: 'web1.gen.p08.q02',
        promptDa: 'Hvad udskriver denne kode?',
        baseId: 'web1.gen.p08.const-reassignment',
        topics: ['web1.js-variables-scope'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: const reassignment)`],
        learningObjective: 'Predict the effect of assigning a new value to a const binding.',
        difficulty: 'intermediate',
        create: () =>
          web1Single('web1.gen.p08.q02', {
            prompt: 'What is printed by this code?',
            topics: ['web1.js-variables-scope'],
            provenance: PLACEHOLDER,
            material: {
              id: 'web1.gen.p08.q02.mat.js',
              type: 'code',
              language: 'javascript',
              title: 'JavaScript',
              content: `const age = 20;\nage = 21;\n\nconsole.log(age);`,
            },
            options: rng.shuffle([
              { ...option('opt-const-21', '21'), labelDa: '21' },
              { ...option('opt-const-20', '20'), labelDa: '20' },
              { ...option('opt-const-error', 'A TypeError is thrown before anything is printed.'), labelDa: 'Der kastes en TypeError, før noget udskrives.' },
              { ...option('opt-const-undefined', 'undefined'), labelDa: 'undefined' },
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: 'opt-const-error' },
            explanation:
              '`const` prevents reassignment of the binding. The line `age = 21;` throws a TypeError, so execution stops before `console.log(age)` and nothing is printed.',
            explanationDa:
              '`const` forhindrer, at bindingen tildeles en ny værdi. Linjen `age = 21;` kaster en TypeError, så udførelsen stopper før `console.log(age)`, og der udskrives intet.',
          }),
      } satisfies GeneratedQuestionSpec] : []),
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 9 - JavaScript Functions
 * ------------------------------------------------------------------ */

function page09(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
  const scaleName = rng.pick(['double', 'multiply', 'scale']);
  const formatName = rng.pick(['describe', 'label', 'format']);
  const factor = rng.pick([2, 3]);
  const input = 3 + rng.int(7);
  const scaled = input * factor;
  const counterStart = rng.int(5);

  const code = `function ${scaleName}(n) {
    return n * ${factor};
}

function ${formatName}(value) {
    return "Result: " + value;
}

console.log(${formatName}(${scaleName}(${input})));`;
  const jsMaterial: Material = {
    id: 'web1.gen.p09.mat.js',
    type: 'code',
    language: 'javascript',
    title: 'Shared JavaScript',
    content: code,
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
        ...(version === 3 ? { promptDa: 'Hvilken linje bliver udskrevet i konsollen, når programmet kører?' } : {}),
        create: () => ({
          ...web1Single('web1.gen.p09.q01', {
            prompt: version === 3
              ? 'What line does this program log to the console?'
              : 'What is printed by the console.log()?',
            topics: ['web1.js-functions'],
            provenance: PLACEHOLDER,
            options: rng.shuffle([
              option(`opt-result-${scaled}`, `Result: ${scaled}`),
              option(`opt-result-${input}`, `Result: ${input}`),
              option(`opt-${scaled}`, `${scaled}`),
              option(`opt-${input}`, `${input}`),
            ]),
            grading: { mode: 'exact', maxPoints: 1, expected: `opt-result-${scaled}` },
            ...(version === 3 ? {
              explanation: `\`${scaleName}(${input})\` returns ${input} × ${factor}, which is ${scaled}. \`${formatName}(${scaled})\` then returns \`"Result: ${scaled}"\`, and that is what the console displays.`,
            } : {}),
          }),
          ...(version === 3 ? {
            explanationDa: `\`${scaleName}(${input})\` returnerer ${input} × ${factor}, som er ${scaled}. \`${formatName}(${scaled})\` returnerer derefter \`"Result: ${scaled}"\`, og det er den tekst, konsollen viser.`,
          } : {}),
        }),
      },
      ...(version === 3 ? page09ScopeAndRoles(code, scaleName, formatName, factor, input) : [{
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
      } satisfies GeneratedQuestionSpec]),
    ],
  };
}

function page09ScopeAndRoles(code: string, scaleName: string, formatName: string, factor: number, input: number): GeneratedQuestionSpec[] {
  const call = `${scaleName}(${input})`;
  const returnStatement = `return n * ${factor};`;
  const topics = ['web1.js-functions'];
  const sourceRefs = [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (function scope, parameters and arguments)`];
  const roles = [
    { id: 'function-name', label: 'Function name', labelDa: 'Funktionsnavn', text: scaleName, start: 'function '.length },
    { id: 'return-statement', label: 'Return statement', labelDa: 'Return-sætning', text: returnStatement, start: code.indexOf(returnStatement) },
    { id: 'parameter', label: 'Parameter', labelDa: 'Parameter', text: 'value', start: code.indexOf(`${formatName}(value)`) + formatName.length + 1 },
    { id: 'function-call', label: 'Function call', labelDa: 'Funktionskald', targetLabel: call, text: scaleName, start: code.indexOf(call) },
    { id: 'argument', label: 'Argument', labelDa: 'Argument', text: String(input), start: code.indexOf(call) + scaleName.length + 1 },
  ];
  return [
    {
      id: 'web1.gen.p09.q02',
      baseId: 'web1.gen.p09.parameter-scope',
      topics,
      sourceRefs,
      learningObjective: 'Determine whether a function parameter is available outside the function.',
      promptDa: 'Antag, at programmet kører alene. Hvilken værdi giver `typeof n`, hvis udtrykket tilføjes efter den sidste linje?',
      create: (rng) => ({
        ...web1Single('web1.gen.p09.q02', {
          prompt: 'Assume this program runs on its own. What value does `typeof n` produce if you add it after the last line?',
          topics,
          provenance: PLACEHOLDER,
          options: rng.shuffle([
            option('opt-undefined-string', '`"undefined"`'),
            option('opt-number-string', '`"number"`'),
            option('opt-undefined-value', '`undefined`'),
            { ...option('opt-reference-error', 'It throws a `ReferenceError`'), labelDa: 'Udtrykket kaster en `ReferenceError`' },
          ]),
          grading: web1Grading('exact', 1, { expected: 'opt-undefined-string' }),
          explanation: `\`n\` is a parameter of \`${scaleName}\` and is available only inside that function. Outside it, \`typeof n\` returns the string \`"undefined"\` for the undeclared name.`,
        }),
        explanationDa: `\`n\` er en parameter til \`${scaleName}\` og findes kun inde i funktionen. Uden for funktionen returnerer \`typeof n\` strengen \`"undefined"\`, fordi navnet ikke er deklareret dér.`,
      }),
    },
    {
      id: 'web1.gen.p09.q03',
      baseId: 'web1.gen.p09.function-roles',
      topics,
      sourceRefs,
      learningObjective: 'Distinguish function names, return statements, parameters, calls and arguments in JavaScript.',
      promptDa: 'Sæt den passende betegnelse på hver af de fem markerede dele af programmet.',
      create: () => ({
        id: 'web1.gen.p09.q03',
        courseId: 'web1',
        type: 'code-annotation',
        prompt: 'Label each of the five marked parts of the program with its role.',
        topics,
        provenance: PLACEHOLDER,
        language: 'javascript',
        code,
        targets: roles.map((role) => ({
          id: `part-${role.id}`,
          label: 'targetLabel' in role ? role.targetLabel : role.text,
          start: role.start,
          end: role.start + role.text.length,
        })),
        annotations: roles.map(({ id, label, labelDa }) => ({ id: `role-${id}`, label, labelDa })),
        grading: web1Grading('annotation', 1, {
          expected: Object.fromEntries(roles.map(({ id }) => [`part-${id}`, `role-${id}`])),
        }),
        explanation: `The declaration names the function \`${scaleName}\`. \`${returnStatement}\` sends a value back. \`value\` is the parameter of \`${formatName}\`. \`${call}\` calls \`${scaleName}\` with the argument \`${input}\`.`,
        explanationDa: `Deklarationen giver funktionen navnet \`${scaleName}\`. \`${returnStatement}\` sender en værdi tilbage. \`value\` er parameteren til \`${formatName}\`. \`${call}\` kalder \`${scaleName}\` med argumentet \`${input}\`.`,
      }),
    },
  ];
}

/* ------------------------------------------------------------------ *
 * Page 10 - DOM Manipulation
 * ------------------------------------------------------------------ */

function page10(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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
    ...(version !== 1 ? { titleDa: 'Browservindue før JavaScript' } : {}),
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
          withScenarioExplanation(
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
                  ...(version >= 2 ? { labelDa: 'Overskrift' } : {}),
                },
                {
                  id: 'cell-paragraph',
                  row: 1,
                  column: 0,
                  label: 'Paragraph',
                  ...(version >= 2 ? { labelDa: 'Afsnit' } : {}),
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
            version,
            `\`heading.textContent = "${newHeading}"\` changes the h1 text to "${newHeading}" and leaves it black. \`status.style.color = "${statusColor}"\` and \`status.textContent = "${newStatus}"\` make the paragraph "${newStatus}" in ${statusColor}.`,
            `\`heading.textContent = "${newHeading}"\` ændrer h1-teksten til "${newHeading}" og lader den være sort. \`status.style.color = "${statusColor}"\` og \`status.textContent = "${newStatus}"\` gør afsnittet "${newStatus}" i ${statusColor}.`,
          ),
      },
      ...(version === 3 ? [] : [{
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
      }]),
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 11 - JavaScript Event Handling
 * ------------------------------------------------------------------ */

function page11(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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
    titleDa: 'Browservindue (starttilstand)',
    tiles: [
      { id: 'web1.gen.p11.preview.button', text: buttonLabel, control: 'button' },
      { id: 'web1.gen.p11.preview.message', text: stateA },
    ],
    viewport: { width: 360, height: 160 },
  };

  const clickOptions = () => rng.shuffle([
    option(`opt-${slug(stateA)}`, stateA),
    option(`opt-${slug(stateB)}`, stateB),
    option('opt-text', 'text'),
    option('opt-empty', 'Nothing (the <p> element is empty)'),
  ]);

  return {
    materials: [htmlMaterial, jsMaterial, previewMaterial],
    questions: [
      {
        id: 'web1.gen.p11.q01',
        promptDa: version === 3 ? 'Hvad vises efter det første klik?' : `Hvad vises efter det ${clicks}. klik?`,
        baseId: 'web1.gen.p11.toggle-clicks',
        topics: ['web1.js-events'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: event registration)`],
        learningObjective: version === 3
          ? 'Trace the first click through the toggle handler.'
          : 'Simulate repeated click handling to predict the toggled message text.',
        difficulty: 'intermediate',
        create: () =>
          version === 3
            ? web1Single('web1.gen.p11.q01', {
                prompt: 'What is shown after the first click?',
                topics: ['web1.js-events'],
                provenance: PLACEHOLDER,
                options: clickOptions(),
                grading: { mode: 'exact', maxPoints: 1, expected: `opt-${slug(stateB)}` },
                explanation: `\`text\` starts as "${stateA}". On the first click the condition is true, so the handler assigns "${stateB}" and writes it into the paragraph.`,
                explanationDa: `\`text\` starter som "${stateA}". Ved første klik er betingelsen sand, så håndteringen tildeler "${stateB}" og skriver det ind i afsnittet.`,
              })
            : web1Single('web1.gen.p11.q01', {
                prompt: `What is shown after the ${ordinal} click?`,
                topics: ['web1.js-events'],
                provenance: PLACEHOLDER,
                options: clickOptions(),
                grading: { mode: 'exact', maxPoints: 1, expected: `opt-${slug(shown)}` },
              }),
      },
      {
        id: 'web1.gen.p11.q02',
        ...(version === 3 ? { promptDa: 'Hvad vises efter det fjerde klik?' } : {}),
        baseId: version === 3 ? 'web1.gen.p11.fourth-click' : 'web1.gen.p11.remove-event-listener',
        topics: ['web1.js-events'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: registering and removing event handlers)`],
        learningObjective: version === 3
          ? 'Trace an even number of clicks through the toggle handler.'
          : 'Name the method that removes a handler registered with addEventListener.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          version === 3
            ? web1Single('web1.gen.p11.q02', {
                prompt: 'What is shown after the fourth click?',
                topics: ['web1.js-events'],
                provenance: PLACEHOLDER,
                options: clickOptions(),
                grading: { mode: 'exact', maxPoints: 1, expected: `opt-${slug(stateA)}` },
                explanation: `The handler toggles on every click: first "${stateB}", second "${stateA}", third "${stateB}", fourth "${stateA}". An even click count returns the paragraph to "${stateA}".`,
                explanationDa: `Håndteringen skifter ved hvert klik: først "${stateB}", derefter "${stateA}", tredje "${stateB}" og fjerde "${stateA}". Et lige antal klik bringer afsnittet tilbage til "${stateA}".`,
              })
            : web1Single('web1.gen.p11.q02', {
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
      ...(version === 3 ? [{
        id: 'web1.gen.p11.q03',
        promptDa: 'Match hvert kodestykke med dets rolle i hændelseshåndteringen.',
        baseId: 'web1.gen.p11.event-roles',
        topics: ['web1.js-events'],
        sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: event handler terminology)`],
        learningObjective: 'Match handler, registration, event type and content update to their code fragments.',
        difficulty: 'intermediate',
        create: () =>
          web1Matching('web1.gen.p11.q03', {
            prompt: 'Match each code fragment with its role in the event handling.',
            topics: ['web1.js-events'],
            provenance: PLACEHOLDER,
            fragments: [
              { ...tile('frag-handler', 'function () { ... }'), labelDa: 'function () { ... }' },
              { ...tile('frag-register', 'addEventListener()'), labelDa: 'addEventListener()' },
              { ...tile('frag-type', '"click"'), labelDa: '"click"' },
              { ...tile('frag-update', 'document.getElementById("message").textContent = text'), labelDa: 'document.getElementById("message").textContent = text' },
            ],
            targets: [
              { ...tile('target-handler', 'Event handler'), labelDa: 'Hændelseshåndtering' },
              { ...tile('target-register', 'Registers an event listener'), labelDa: 'Registrerer en hændelseslytter' },
              { ...tile('target-type', 'Event type'), labelDa: 'Hændelsestype' },
              { ...tile('target-update', 'Updates content on the page'), labelDa: 'Opdaterer indhold på siden' },
            ],
            oneToOne: true,
            grading: {
              mode: 'matching',
              maxPoints: 1,
              expected: {
                'frag-handler': 'target-handler',
                'frag-register': 'target-register',
                'frag-type': 'target-type',
                'frag-update': 'target-update',
              },
            },
            explanation:
              'The function passed to `addEventListener("click", ...)` is the event handler. `addEventListener()` registers it, `"click"` is the event type, and the `textContent` assignment updates the paragraph.',
            explanationDa:
              'Funktionen, der sendes til `addEventListener("click", ...)`, er hændelseshåndteringen. `addEventListener()` registrerer den, `"click"` er hændelsestypen, og tildelingen til `textContent` opdaterer afsnittet.',
          }),
      } satisfies GeneratedQuestionSpec] : []),
    ],
  };
}

/* ------------------------------------------------------------------ *
 * Page 12 - JSON and Fetch API
 * ------------------------------------------------------------------ */

function page12(rng: Rng, version: 1 | 2 | 3): { materials: Material[]; questions: GeneratedQuestionSpec[] } {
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

  const stringified = JSON.stringify(records);
  const matchingFragments = [
    { id: 'frag-fetch', label: 'fetch("products.json")', labelDa: 'fetch("products.json")' },
    { id: 'frag-json', label: 'response.json()', labelDa: 'response.json()' },
    { id: 'frag-second', label: 'data[1]', labelDa: 'data[1]' },
    { id: 'frag-name', label: 'data[1].name', labelDa: 'data[1].name' },
  ];
  const matchingTargets = [
    { id: 'target-request', label: 'Requests the JSON file', labelDa: 'Anmoder om JSON-filen' },
    { id: 'target-convert', label: 'Converts the response to a JavaScript value', labelDa: 'Konverterer svaret til en JavaScript-værdi' },
    { id: 'target-second', label: 'Accesses the second object in the array', labelDa: 'Tilgår det andet objekt i arrayet' },
    { id: 'target-name', label: 'Accesses the product name', labelDa: 'Tilgår produktnavnet' },
  ];
  const catchOptions = [
    { id: 'opt-catch-then', label: '.then(error => {\n    console.log("Error loading data");\n})' },
    { id: 'opt-catch-finally', label: '.finally(error => {\n    console.log("Error loading data");\n})' },
    { id: 'opt-catch-error', label: '.error(error => {\n    console.log("Error loading data");\n})' },
    { id: 'opt-catch-catch', label: '.catch(error => {\n    console.log("Error loading data");\n})' },
  ];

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
          withScenarioExplanation(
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
            version,
            `JSON array indexes start at 0. \`data[${askedIndex}]\` is the ${askedIndex + 1}. record, "${asked.name}", so \`.price\` reads ${asked.price}.`,
            `JSON-arrayindeks starter ved 0. \`data[${askedIndex}]\` er det ${askedIndex + 1}. element, "${asked.name}", så \`.price\` læser ${asked.price}.`,
          ),
      },
      {
        id: 'web1.gen.p12.q02',
        ...(version === 3 ? { promptDa: 'Hvad udskriver `console.log(JSON.stringify(data))`, når `data` er det fortolkede products.json?' } : {}),
        baseId: version === 3 ? 'web1.gen.p12.stringify' : 'web1.gen.p12.fetch-status-check',
        topics: version === 3 ? ['web1.json'] : ['web1.fetch-api'],
        sourceRefs: version === 3
          ? [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: JSON serialization)`]
          : [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: Fetch response and HTTP error handling)`],
        learningObjective: version === 3
          ? 'Predict the JSON text produced by JSON.stringify for an array of objects.'
          : 'Distinguish rejected fetch promises from resolved HTTP errors and check response.ok for the latter.',
        difficulty: 'intermediate',
        note: beyondExamNote,
        create: () =>
          version === 3
            ? web1Single('web1.gen.p12.q02', {
                prompt: 'What does `console.log(JSON.stringify(data))` print when `data` is the parsed products.json?',
                topics: ['web1.json'],
                provenance: PLACEHOLDER,
                material: {
                  id: 'web1.gen.p12.q02.mat.js',
                  type: 'code',
                  language: 'javascript',
                  title: 'JavaScript',
                  content: `fetch("products.json")\n    .then(response => response.json())\n    .then(data => {\n        console.log(JSON.stringify(data));\n    });`,
                },
                options: rng.shuffle([
                  option('opt-stringify-prices', records.map((record) => record.price).join(' ')),
                  option('opt-stringify-json', stringified),
                  option('opt-stringify-pairs', records.map((record) => `${record.name}: ${record.price}`).join('\n')),
                  option('opt-stringify-names', records.map((record) => record.name).join(' ')),
                ]),
                grading: { mode: 'exact', maxPoints: 1, expected: 'opt-stringify-json' },
                explanation: `\`JSON.stringify\` serializes the array as compact JSON. The console prints the string without adding quotes around it: \`${stringified}\`.`,
                explanationDa: `\`JSON.stringify\` omdanner arrayet til kompakt JSON. Konsollen udskriver strengen uden at sætte anførselstegn omkring den: \`${stringified}\`.`,
              })
            : web1Single('web1.gen.p12.q02', {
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
        ...(version === 3 ? { promptDa: 'Match hvert kodestykke med dets formål.' } : {}),
        baseId: version === 3 ? 'web1.gen.p12.fetch-roles' : 'web1.gen.p12.async-await',
        topics: version === 3 ? ['web1.fetch-api'] : ['web1.fetch-api'],
        sourceRefs: version === 3
          ? [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: promises and fetch)`]
          : [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: promises and async/await)`, NOTE_REVISED_SNAPSHOT],
        learningObjective: version === 3
          ? 'Map each fetch-chain fragment to its purpose.'
          : 'Rewrite a .then fetch chain as an equivalent async/await sequence.',
        difficulty: 'advanced',
        note: beyondExamNote,
        create: () =>
          version === 3
            ? web1Matching('web1.gen.p12.q03', {
                prompt: 'Match each code fragment with its purpose.',
                topics: ['web1.fetch-api'],
                provenance: PLACEHOLDER,
                fragments: matchingFragments.map(({ id, label, labelDa }) => ({ id, label, labelDa })),
                targets: matchingTargets.map(({ id, label, labelDa }) => ({ id, label, labelDa })),
                oneToOne: true,
                grading: {
                  mode: 'matching',
                  maxPoints: 1,
                  expected: {
                    'frag-fetch': 'target-request',
                    'frag-json': 'target-convert',
                    'frag-second': 'target-second',
                    'frag-name': 'target-name',
                  },
                },
                explanation:
                  '`fetch` requests the file. `response.json()` reads the body and converts it to a JavaScript value. `data[1]` selects the second object, and `data[1].name` reads that object\'s name.',
                explanationDa:
                  '`fetch` anmoder om filen. `response.json()` læser indholdet og konverterer det til en JavaScript-værdi. `data[1]` vælger det andet objekt, og `data[1].name` læser det objekts navn.',
              })
            : web1Single('web1.gen.p12.q03', {
                prompt:
                  'The expression fetch("products.json").then(response => response.json()) resolves to parsed JSON on success. Which snippet fetches the same URL and stores the parsed value in data inside an async function?',
                topics: ['web1.fetch-api'],
                provenance: PLACEHOLDER,
                options: rng.shuffle([
                  option(
                    'opt-await-both',
                    'const response = await fetch("products.json");\nconst data = await response.json();',
                  ),
                  option('opt-await-fetch-only', 'const data = await fetch("products.json");'),
                  option('opt-await-json-only', 'const data = await response.json();'),
                  option('opt-no-await', 'const data = response.json();'),
                ]),
                grading: { mode: 'exact', maxPoints: 1, expected: 'opt-await-both' },
              }),
      },
      ...(version === 3 ? [
        {
          id: 'web1.gen.p12.q04',
          promptDa: 'Du vil udskrive "Error loading data", hvis products.json ikke kan indlæses, fordi anmodningen afvises. Hvilken kode skal tilføjes?',
          baseId: 'web1.gen.p12.catch',
          topics: ['web1.fetch-api'],
          sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: promise rejection)`],
          learningObjective: 'Choose the promise method that handles a rejected fetch request.',
          difficulty: 'intermediate',
          create: () =>
            web1Single('web1.gen.p12.q04', {
              prompt: 'You want to print "Error loading data" when products.json cannot be loaded because the request is rejected. Which code should be added?',
              topics: ['web1.fetch-api'],
              provenance: PLACEHOLDER,
              material: {
                id: 'web1.gen.p12.q04.mat.js',
                type: 'code',
                language: 'javascript',
                title: 'JavaScript',
                content: `fetch("products.json")\n    .then(response => response.json())\n    .then(data => {\n        console.log(data.length);\n    });`,
              },
              options: rng.shuffle(catchOptions.map(({ id, label }) => option(id, label))),
              grading: { mode: 'exact', maxPoints: 1, expected: 'opt-catch-catch' },
              explanation:
                '`.catch()` handles a rejected promise, including a network failure. `.finally()` runs on both success and failure, `.then(error => ...)` is the fulfilment handler, and `.error()` does not exist. An HTTP 404 still resolves; that case needs `response.ok`.',
              explanationDa:
                '`.catch()` håndterer et afvist promise, herunder en netværksfejl. `.finally()` kører både ved succes og fejl, `.then(error => ...)` er succes-håndteringen, og `.error()` findes ikke. En HTTP 404 giver stadig et svar; det tilfælde kræver `response.ok`.',
            }),
        },
        {
          id: 'web1.gen.p12.q05',
          promptDa: 'Hvor mange objekter er der i JSON-arrayet?',
          baseId: 'web1.gen.p12.object-count',
          topics: ['web1.json'],
          sourceRefs: [NOTE_ANALYSIS_JS, `${NOTE_ARCHIVE_JS} (concept: JSON arrays)`],
          learningObjective: 'Count the objects in a JSON array.',
          difficulty: 'introductory',
          create: () =>
            web1Single('web1.gen.p12.q05', {
              prompt: 'How many objects are stored in the JSON array?',
              topics: ['web1.json'],
              provenance: PLACEHOLDER,
              options: rng.shuffle([
                option('opt-count-zero', '0'),
                option('opt-count-one', '1'),
                option(`opt-count-${count}`, `${count}`),
                option(`opt-count-${count + 1}`, `${count + 1}`),
              ]),
              grading: { mode: 'exact', maxPoints: 1, expected: `opt-count-${count}` },
              explanation: `The array has ${count} records. Each \`{ "name": ..., "price": ... }\` block is one object, so the array length is ${count}.`,
              explanationDa: `Arrayet har ${count} poster. Hver \`{ "name": ..., "price": ... }\`-blok er ét objekt, så arrayets længde er ${count}.`,
            }),
        },
      ] : []),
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
export function generateWeb1MockPage(seed: string, pageIndex: number, version: 1 | 2 | 3 = 1): { page: ExamPage; questions: Question[] } {
  const pageSpec = WEB1_MOCK_PAGE_SPECS[pageIndex];
  if (!pageSpec) throw new Error(`The generated WEB1 mock has no page ${pageIndex + 1}.`);
  const pageRng = createRng(hashString(deriveQuestionSeed(seed, pageSpec.baseId)));
  const built = pageSpec.build(pageRng, version);
  const additions: GeneratedQuestionSpec[] = (version === 3 ? [] : additionalMockQuestions[pageIndex + 1] ?? []).map(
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
