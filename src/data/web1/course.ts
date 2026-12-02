import type { ExamBlueprint, ImportBundle } from '../../domain/types';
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
 * The WEB1 course manifest: 12 topics, the reconstructed 12-page exam with
 * its 40 stable questions, the unrepaired archive bank kept separately, and
 * the seeded generated mock exam. Registering the bundle validates every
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

export const web1CourseBundle: ImportBundle = {
  schemaVersion: 1,
  course: web1CourseBase(
    blueprints.map(({ id }) => id),
    ['web1.reconstructed.exam', 'web1.generated.mock.exam'],
    web1Topics,
  ),
  blueprints,
  questionBanks: [web1ReconstructedBank, web1ReconstructionArchiveBank, web1GeneratedMockBank],
  exams: [web1ReconstructedExam, web1GeneratedMockExam],
};

export const WEB1_RECONSTRUCTED_PAGE_QUESTION_COUNTS = WEB1_RECONSTRUCTED_PAGE_QUESTION_IDS.map(
  (page) => page.length,
);

export const WEB1_GENERATED_PAGE_QUESTION_COUNTS = WEB1_GENERATED_MOCK_PAGE_QUESTION_IDS.map(
  (page) => page.length,
);
