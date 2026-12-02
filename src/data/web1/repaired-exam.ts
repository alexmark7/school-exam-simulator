import type { Question, QuestionBank } from '../../domain/types';
import { WEB1_PAGE_TOPICS } from './topics';
import {
  option,
  tile,
  web1Bank,
  web1CodeCompletion,
  web1Matching,
  web1Provenance,
  web1Single,
  web1VisualChoice,
  web1VisualCompletion,
} from './question-builders';

/**
 * Repaired WEB1 variants and the original reconstruction archive.
 *
 * Every repaired item in the reconstructed exam is listed here with what
 * changed and why. For each repair that changed visible answer content, the
 * unrepaired original is kept as an archive question so the photographed state
 * stays distinct from the practice variant. Archive questions live in their
 * own bank and are never registered as a learner exam.
 */

export interface Web1RepairRecord {
  /** Canonical question id in the reconstructed bank. */
  canonicalId: string;
  /** Archive id holding the unrepaired original, when one is kept. */
  archiveId?: string;
  source: 'reconstructed' | 'repaired';
  /** What the repair changed, in one sentence. */
  change: string;
  /** Why the repair is needed. */
  reason: string;
}

/** The migration decisions for every repaired item in the reconstructed exam. */
export const WEB1_REPAIR_RECORDS: readonly Web1RepairRecord[] = [
  {
    canonicalId: 'web1.p01.q02',
    archiveId: 'web1.archive.p01.q02',
    source: 'repaired',
    change: 'Normalizes the malformed photographed attribute pair and infers the cropped mailto description.',
    reason: 'The original screen shows a "+" between the URL and target and omits a closing quote; the exact mailto label is cropped.',
  },
  {
    canonicalId: 'web1.p01.q05',
    archiveId: 'web1.archive.p01.q05',
    source: 'repaired',
    change: 'Adds the missing closing row token </tr> and makes the tag bank reusable.',
    reason: 'The photographed tag bank cannot complete the 2 x 2 table without a closing row tag.',
  },
  {
    canonicalId: 'web1.p03.q01',
    archiveId: 'web1.archive.p03.q01',
    source: 'repaired',
    change: 'Adds the option "1" so the question has a defensible correct answer.',
    reason: 'Only options A (3) and B (2) were visible and neither is correct at 400px.',
  },
  {
    canonicalId: 'web1.p04.q01',
    archiveId: 'web1.archive.p04.q01',
    source: 'repaired',
    change: 'Adds the reconstructed layout C as a third choice.',
    reason: 'Only layouts A and B were visible; the correct layout was cropped.',
  },
  {
    canonicalId: 'web1.p04.q03',
    archiveId: 'web1.archive.p04.q03',
    source: 'repaired',
    change: 'Adds the inferred layout D as a fourth choice.',
    reason: 'Layout C is only partially visible and the cropped C/D fragment cannot be assigned with certainty.',
  },
  {
    canonicalId: 'web1.p04.q05',
    archiveId: 'web1.archive.p04.q05',
    source: 'repaired',
    change: 'Adds option E ("fills the empty cell in the existing third row") for a valid practice question.',
    reason: 'The visible options A-D contain no defensible correct answer for the shown code.',
  },
  {
    canonicalId: 'web1.p05.q03',
    archiveId: 'web1.archive.p05.q03',
    source: 'repaired',
    change: 'Converts the photographed single-select question to multi-select.',
    reason: 'The shown textarea is optional, so both a value of at least 10 characters and the empty value can be submitted.',
  },
  {
    canonicalId: 'web1.p06.q03',
    source: 'repaired',
    change: 'Qualifies the provisional key with the Lighthouse version caveat.',
    reason: 'Automated audit classifications vary by Lighthouse version; generic link text may be reported under SEO instead.',
  },
  {
    canonicalId: 'web1.p09.q03',
    source: 'repaired',
    change: 'Converts the photographed pointer diagram into a matching table in top-to-bottom pointer order.',
    reason: 'The original is an unlabeled drag-and-drop diagram over the shared code and cannot be reproduced as-is.',
  },
  {
    canonicalId: 'web1.p10.q01',
    archiveId: 'web1.archive.p10.q01',
    source: 'repaired',
    change: 'Adds stable tile letters and structured text/colour/size tile metadata.',
    reason: 'The original drag-and-drop tiles are unlettered; practice needs stable IDs and relative font sizes.',
  },
];

const RECONSTRUCTED = 'reconstructed' as const;

/** The unrepaired originals of every repaired item with changed answer content. */
const archiveQuestions: Question[] = [
  web1Matching('web1.archive.p01.q02', {
    prompt: 'Match each HTML <a> element with what happens when it is clicked.',
    topics: [...WEB1_PAGE_TOPICS[0]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Unrepaired original of web1.p01.q02. The photographed attribute pair is malformed: a "+" appears between the URL and target and a closing quote is missing after the URL.',
    ),
    difficulty: 'introductory',
    fragments: [
      tile('frag-schedule', 'href="schedule.html"'),
      tile('frag-mailto', 'href="mailto:info@webdevsummit.com"'),
      tile('frag-registration', 'href="#registration"'),
      tile('frag-external', 'href="https://www.webdevsummit.com + target="_blank"'),
    ],
    targets: [
      tile('target-new-tab', 'Opens a new browser tab'),
      tile('target-section', 'Navigates to a section on the same page'),
      tile('target-email', 'Opens the default email application'),
      tile('target-page', 'Navigates to another page on the same website'),
    ],
    oneToOne: true,
    grading: {
      mode: 'matching',
      maxPoints: 1,
      expected: {
        'frag-schedule': 'target-page',
        'frag-mailto': 'target-email',
        'frag-registration': 'target-section',
        'frag-external': 'target-new-tab',
      },
    },
  }),
  web1CodeCompletion('web1.archive.p01.q05', {
    prompt:
      'You have to add a table to the website with some information about the schedule. Complete the HTML code below by selecting and drag and drop the correct tags into the empty containers. The completed code should create a 2 \u00d7 2 table where text in the first row is bold and centered.',
    topics: [...WEB1_PAGE_TOPICS[0]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Unrepaired original of web1.p01.q05, showing the photographed seven-token bank without the closing row tag.',
    ),
    difficulty: 'intermediate',
    code: '{{slot-01}}\n    {{slot-02}}\n        {{slot-03}}Time{{slot-04}}\n        {{slot-05}}Event{{slot-06}}\n    {{slot-07}}\n    {{slot-08}}\n        {{slot-09}}9:00 AM{{slot-10}}\n        {{slot-11}}Welcome Reception{{slot-12}}\n    {{slot-13}}\n{{slot-14}}',
    slots: [
      { id: 'slot-01', placeholder: '___' },
      { id: 'slot-02', placeholder: '___' },
      { id: 'slot-03', placeholder: '___' },
      { id: 'slot-04', placeholder: '___' },
      { id: 'slot-05', placeholder: '___' },
      { id: 'slot-06', placeholder: '___' },
      { id: 'slot-07', placeholder: '___' },
      { id: 'slot-08', placeholder: '___' },
      { id: 'slot-09', placeholder: '___' },
      { id: 'slot-10', placeholder: '___' },
      { id: 'slot-11', placeholder: '___' },
      { id: 'slot-12', placeholder: '___' },
      { id: 'slot-13', placeholder: '___' },
      { id: 'slot-14', placeholder: '___' },
    ],
    tokens: [
      tile('token-table-close', '</table>'),
      tile('token-td-open', '<td>'),
      tile('token-th-close', '</th>'),
      tile('token-td-close', '</td>'),
      tile('token-tr-open', '<tr>'),
      tile('token-table-open', '<table>'),
      tile('token-th-open', '<th>'),
    ],
    allowTokenReuse: true,
    grading: {
      mode: 'ungraded',
      maxPoints: 0,
      sourceNote:
        'The visible tag bank omits a closing row tag, so the photographed bank cannot complete the table. The repaired variant adds </tr>.',
    },
  }),
  web1Single('web1.archive.p03.q01', {
    prompt: 'How many columns are shown at 400px screen width (see code below)?',
    topics: [...WEB1_PAGE_TOPICS[2]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Unrepaired original of web1.p03.q01 with only the two visible options.',
    ),
    difficulty: 'intermediate',
    material: {
      id: 'web1.archive.p03.q01.mat.css',
      type: 'code',
      language: 'css',
      title: 'CSS',
      content: `.container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
}

@media (max-width: 800px) {
    .container {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 500px) {
    .container {
        grid-template-columns: 1fr;
    }
}`,
    },
    options: [option('opt-3-columns', '3'), option('opt-2-columns', '2')],
    grading: {
      mode: 'ungraded',
      maxPoints: 0,
      sourceNote:
        'Only options A (3) and B (2) were visible; the correct answer was among the cropped choices, so no provisional key is recorded.',
    },
  }),
  web1VisualChoice('web1.archive.p04.q01', {
    prompt: 'How will the items be placed in the grid?',
    topics: [...WEB1_PAGE_TOPICS[3]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Unrepaired original of web1.p04.q01 with only the two fully visible layouts.',
    ),
    difficulty: 'intermediate',
    choices: [
      {
        id: 'choice-a',
        label: 'Layout A',
        layout: [
          { id: 'choice-a-r0c0', row: 0, column: 0, label: 'A' },
          { id: 'choice-a-r0c1', row: 0, column: 1, label: 'B' },
          { id: 'choice-a-r1c0', row: 1, column: 0, label: 'C' },
          { id: 'choice-a-r1c1', row: 1, column: 1, label: 'D' },
        ],
      },
      {
        id: 'choice-b',
        label: 'Layout B',
        layout: [
          { id: 'choice-b-r0c0', row: 0, column: 0, label: 'A' },
          { id: 'choice-b-r0c1', row: 0, column: 1, label: 'A' },
          { id: 'choice-b-r1c0', row: 1, column: 0, label: 'B' },
          { id: 'choice-b-r1c1', row: 1, column: 1, label: 'C' },
          { id: 'choice-b-r2c0', row: 2, column: 0, label: 'D' },
          { id: 'choice-b-r2c1', row: 2, column: 1, label: '' },
        ],
      },
    ],
    grading: {
      mode: 'ungraded',
      maxPoints: 0,
      sourceNote:
        'Only layouts A and B were fully visible; the correct layout was cropped and is reconstructed in the repaired variant.',
    },
  }),
  web1VisualChoice('web1.archive.p04.q03', {
    prompt: 'What would the layout look like if the .a rule was removed?',
    topics: [...WEB1_PAGE_TOPICS[3]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Unrepaired original of web1.p04.q03 with only the two fully visible layouts; layout C was partially visible and a further fragment could not be assigned.',
    ),
    difficulty: 'intermediate',
    choices: [
      {
        id: 'choice-a',
        label: 'Layout A',
        layout: [
          { id: 'choice-a-r0c0', row: 0, column: 0, label: 'A' },
          { id: 'choice-a-r0c1', row: 0, column: 1, label: '' },
          { id: 'choice-a-r1c0', row: 1, column: 0, label: 'B' },
          { id: 'choice-a-r1c1', row: 1, column: 1, label: 'C' },
          { id: 'choice-a-r2c0', row: 2, column: 0, label: 'D' },
          { id: 'choice-a-r2c1', row: 2, column: 1, label: '' },
        ],
      },
      {
        id: 'choice-b',
        label: 'Layout B',
        layout: [
          { id: 'choice-b-r0c0', row: 0, column: 0, label: 'A' },
          { id: 'choice-b-r0c1', row: 0, column: 1, label: 'B' },
          { id: 'choice-b-r0c2', row: 0, column: 2, label: 'C' },
          { id: 'choice-b-r0c3', row: 0, column: 3, label: 'D' },
        ],
      },
    ],
    grading: {
      mode: 'ungraded',
      maxPoints: 0,
      sourceNote:
        'Layout C is only partially visible and the cropped C/D fragment cannot be assigned to an option with certainty, so no provisional key is recorded.',
    },
  }),
  web1Single('web1.archive.p04.q05', {
    prompt: 'What happens if a fifth element is added?',
    topics: [...WEB1_PAGE_TOPICS[3]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Unrepaired original of web1.p04.q05 with the four visible options.',
    ),
    difficulty: 'intermediate',
    options: [
      option('opt-new-column', 'It creates a new column'),
      option('opt-overlaps', 'It overlaps existing items'),
      option('opt-disappears', 'It disappears'),
      option('opt-new-row', 'It creates a new row automatically'),
    ],
    grading: {
      mode: 'ungraded',
      maxPoints: 0,
      sourceNote:
        'The visible options contain no defensible correct answer for the shown code and the original wording may be ambiguous; the repaired variant adds a fifth option.',
    },
  }),
  web1Single('web1.archive.p05.q03', {
    prompt: 'Based on the code above, which text input in the <textarea> field can be submitted?',
    topics: [...WEB1_PAGE_TOPICS[4]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Unrepaired single-select original of web1.p05.q03. The photographed exam expected one answer; the repaired variant is multi-select and also accepts the empty value.',
      { confidence: 'inferred' },
    ),
    difficulty: 'intermediate',
    options: [
      option('opt-hello', '"Hello"'),
      option('opt-web1-exam', '"This is the WEB1 exam"'),
      option('opt-hi', '"Hi"'),
      option('opt-empty', '"" (empty text)'),
    ],
    grading: { mode: 'exact', maxPoints: 1, expected: 'opt-web1-exam' },
  }),
  web1VisualCompletion('web1.archive.p10.q01', {
    prompt: 'How will the output in the browser window look after executing the JavaScript?',
    topics: [...WEB1_PAGE_TOPICS[9]],
    provenance: web1Provenance(
      RECONSTRUCTED,
      'Unrepaired original of web1.p10.q01. The photographed drag-and-drop tiles are unlettered, so the tile labels carry the tile text itself.',
    ),
    difficulty: 'intermediate',
    tiles: [
      tile('tile-welcome-red', 'Welcome', { text: 'Welcome', color: 'red', size: 'large' }),
      tile('tile-web1-exam-black', 'WEB1 Exam', { text: 'WEB1 Exam', color: 'black', size: 'large' }),
      tile('tile-ready-red', 'Ready', { text: 'Ready', color: 'red', size: 'small' }),
      tile('tile-not-started-red', 'Not started', { text: 'Not started', color: 'red', size: 'small' }),
      tile('tile-ready-black', 'Ready', { text: 'Ready', color: 'black', size: 'small' }),
      tile('tile-not-started-black', 'Not started', {
        text: 'Not started',
        color: 'black',
        size: 'small',
      }),
      tile('tile-web1-exam-red', 'WEB1 Exam', { text: 'WEB1 Exam', color: 'red', size: 'large' }),
      tile('tile-welcome-black', 'Welcome', { text: 'Welcome', color: 'black', size: 'large' }),
    ],
    cells: [
      { id: 'cell-heading', row: 0, column: 0, label: 'Heading' },
      { id: 'cell-paragraph', row: 1, column: 0, label: 'Paragraph' },
    ],
    grading: {
      mode: 'visual-completion',
      maxPoints: 2,
      expected: { 'cell-heading': 'tile-web1-exam-black', 'cell-paragraph': 'tile-ready-red' },
    },
  }),
];

/** Archive bank: the unrepaired originals, kept so old attempts resolve; never drawn. */
export const web1ReconstructionArchiveBank: QuestionBank = web1Bank(
  'web1-reconstruction-archive-v1',
  archiveQuestions.map((question) => ({ ...question, retired: true })),
);
