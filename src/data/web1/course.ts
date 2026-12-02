import type { Exam, ExamBlueprint, ImportBundle, Question, QuestionBank } from '../../domain/types';
import { withNoteTag } from '../registrations';
import { withDanish } from '../danish-overlay';
import { web1AnswersDa } from './answers-da';
import { poolQuestionsFor } from '../pools';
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
  version: 3,
  draw: { kind: 'blueprint', blueprintId: 'web1.generated.draw' },
  pages: [{ id: 'web1.generated.drawn', title: 'Drawn on start', questionIds: [] }],
};

/** The note pools: drawn by drills and, for exam topics, by the generated mock. */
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
    ...[reconstructedBank, web1ReconstructionArchiveBank, generatedMockBank].map((bank) => ({
      ...bank,
      questions: bank.questions.map((question) => withDanish(question, web1AnswersDa)),
    })),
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
