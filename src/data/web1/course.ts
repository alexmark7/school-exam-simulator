import type { Exam, ExamBlueprint, ImportBundle, Question, QuestionBank } from '../../domain/types';
import { withNoteTag } from '../registrations';
import { withDanish } from '../danish-overlay';
import { web1AnswersDa } from './answers-da';
import { poolQuestionsFor } from '../pools';
import { reviseMockPractice } from './mock-practice-revisions';
import { WEB1_SCENARIO_QUESTION_IDS } from './scenario-generators';
import { WEB1_RECONSTRUCTED_PAGE_QUESTION_IDS, web1ReconstructedBank, web1ReconstructedExam } from './reconstructed-exam';
import { web1ReconstructionArchiveBank } from './repaired-exam';
import {
  web1GeneratedMockBank,
  web1GeneratedMockBlueprint,
  web1GeneratedMockExam,
  WEB1_GENERATED_MOCK_PAGE_QUESTION_IDS,
} from './generated-mock-exam';
import { web1Topics } from './topics';
import { web1Blueprint, web1CourseBase } from './question-builders';

/**
 * The WEB1 course manifest: 12 exam topics and 3 drill-only topics, the
 * reconstructed 12-page exam with its 40 stable questions, the unrepaired
 * archive bank kept separately, and the generated mock, drawn per attempt. Registering the bundle validates every
 * reference through the shared domain validator; nothing here branches on
 * the course ID.
 */

/** Blueprint for the reconstructed exam. The official duration is not verified; 60 minutes is a provisional practice duration. */
export const web1ReconstructedBlueprint = web1Blueprint(
  'web1.reconstructed.blueprint',
  'WEB1 reconstructed test exam',
  60,
  WEB1_RECONSTRUCTED_PAGE_QUESTION_IDS,
);

// Saved 25-question attempts carry their page layout and reference this blueprint for timing.
const earlierMockBlueprint: ExamBlueprint = {
  id: 'web1.generated.blueprint',
  courseId: 'web1',
  title: web1GeneratedMockBlueprint.title,
  durationMinutes: 45,
  language: 'en',
  scoring: { defaultPoints: 1, partialCredit: true },
};

const blueprints = [web1ReconstructedBlueprint, web1GeneratedMockBlueprint, earlierMockBlueprint];

const retire = (question: Question): Question => ({ ...question, retired: true });

const mockCopy: Readonly<Record<string, Partial<Pick<Question, 'prompt' | 'promptDa' | 'explanation' | 'explanationDa'>>>> = {
  'web1.gen.p01.q05': {
    explanation: 'The `..` moves from `/courses/web1/` to `/courses/`. The rest of the path, `assets/guide.pdf`, selects the PDF.',
  },
  'web1.gen.p02.q02': {
    explanation: 'A child inherits `color` from its parent when it has no color of its own. It does not inherit `width`, `padding`, or `border` by default.',
    explanationDa: 'Et barn arver `color` fra sin forælder, når det ikke selv har en farve. `width`, `padding` og `border` arves ikke som standard.',
  },
  'web1.gen.p03.q02': {
    explanation: '`flex-wrap: wrap` starts a new flex line for items that do not fit. `display: flex` alone keeps them on one line by default.',
    explanationDa: '`flex-wrap: wrap` starter en ny flexlinje for elementer, der ikke kan være på den første. `display: flex` alene beholder dem som standard på én linje.',
  },
  'web1.gen.p06.q02': {
    explanation: 'A native `<button>` can receive focus with Tab and activate with Enter or Space. The other elements do not have that behavior by default.',
    explanationDa: 'En almindelig `<button>` kan få fokus med Tab og aktiveres med Enter eller mellemrum. De andre elementer har ikke den adfærd som standard.',
  },
  'web1.gen.p10.q02': {
    explanation: '`textContent` displays the input as literal text. `innerHTML` parses it as markup instead.',
    explanationDa: '`textContent` viser inputtet som almindelig tekst. `innerHTML` fortolker det derimod som HTML.',
  },
  'web1.gen.p11.q02': {
    promptDa: 'Klikhåndteringen skal stoppe, når brugeren forlader afsnittet. Hvilken metode fjerner en hændelseslytter, der er registreret med `addEventListener()`?',
    explanation: 'Call `removeEventListener()` with the same event type, listener function, and capture setting used to add it.',
    explanationDa: 'Kald `removeEventListener()` med samme hændelsestype, lytterfunktion og capture-indstilling som da lytteren blev tilføjet.',
  },
  'web1.gen.p12.q02': {
    explanation: 'Check `response.ok`: it is false for a 404. Fetch still returns a response for an HTTP error, so `catch` alone is not enough.',
    explanationDa: 'Tjek `response.ok`: Den er falsk ved 404. Fetch giver stadig et svar ved en HTTP-fejl, så `catch` er ikke nok alene.',
  },
  'web1.gen.p12.q03': {
    explanation: 'The first `await` gives you the response. The second waits for `response.json()` to read the body and return the parsed value.',
    explanationDa: 'Det første `await` giver dig svaret. Det andet venter på, at `response.json()` læser indholdet og giver den fortolkede værdi.',
  },
  'web1.gen.p12.q05': {
    prompt: 'Inside an async function, which expression reads and parses the JSON body from the Fetch Response named `response`?',
    promptDa: 'Hvilket udtryk i en async-funktion læser og fortolker JSON-indholdet fra Fetch-svaret `response`?',
  },
};

/**
 * The reconstructed exam stays a fixed, unseen benchmark: its questions are
 * never drawn into drills or the generated mock.
 */
const reconstructedBank: QuestionBank = {
  ...web1ReconstructedBank,
  questions: web1ReconstructedBank.questions.map(retire),
};

/**
 * Seed-dependent items now come fresh from the scenario generators; the
 * stable items join their notes' pools. Every ID stays for saved attempts.
 */
const generatedMockBank: QuestionBank = {
  ...web1GeneratedMockBank,
  questions: web1GeneratedMockBank.questions.map((question) =>
    WEB1_SCENARIO_QUESTION_IDS.has(question.id) ? retire(question) : withNoteTag(question),
  ),
};

/** Drawn on start from `web1.generated.draw`; the page here is only a placeholder. */
const generatedMockExam: Exam = {
  ...web1GeneratedMockExam,
  version: 4,
  draw: { kind: 'blueprint', blueprintId: 'web1.generated.draw' },
  pages: [{ id: 'web1.generated.drawn', title: 'Drawn on start', questionIds: [] }],
};

/** The note pools for topic practice. */
const poolBank: QuestionBank = {
  id: 'web1.pools.bank',
  courseId: 'web1',
  version: 1,
  questions: poolQuestionsFor('web1'),
};

export const web1CourseBundle: ImportBundle = {
  schemaVersion: 1,
  course: web1CourseBase(
    blueprints.map(({ id }) => id),
    ['web1.reconstructed.exam', 'web1.generated.mock.exam'],
    web1Topics,
  ),
  blueprints,
  questionBanks: [
    ...[reconstructedBank, web1ReconstructionArchiveBank].map((bank) => ({
      ...bank,
      questions: bank.questions.map((question) => ({ ...withDanish(question, web1AnswersDa), ...mockCopy[question.id] })),
    })),
    {
      ...generatedMockBank,
      questions: generatedMockBank.questions.flatMap((question) =>
        reviseMockPractice({ ...withDanish(question, web1AnswersDa), ...mockCopy[question.id] }),
      ),
    },
    ...(poolBank.questions.length > 0 ? [poolBank] : []),
  ],
  exams: [web1ReconstructedExam, generatedMockExam],
};

export const WEB1_RECONSTRUCTED_PAGE_QUESTION_COUNTS = WEB1_RECONSTRUCTED_PAGE_QUESTION_IDS.map(
  (page) => page.length,
);

export const WEB1_GENERATED_PAGE_QUESTION_COUNTS = WEB1_GENERATED_MOCK_PAGE_QUESTION_IDS.map(
  (page) => page.length,
);
