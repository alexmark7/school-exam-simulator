import { generateWeb1Mock } from '../generate-web1-mock';

/**
 * A reproducible WEB1 bank and page layout from a recorded seed.
 * Saved legacy attempts and the note pools still reference its question IDs.
 */
export const WEB1_GENERATED_MOCK_SEED = 'web1-generated-mock-v1';

const generated = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);

export const web1GeneratedMockBank = generated.bank;
export const web1GeneratedMockExam = generated.exam;
export const web1GeneratedMockBlueprint = generated.blueprint;
export const WEB1_GENERATED_MOCK_PAGE_QUESTION_IDS: string[][] = generated.exam.pages.map(
  (page) => page.questionIds,
);
