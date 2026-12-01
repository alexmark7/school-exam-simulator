import { generateWeb1Mock } from '../generate-web1-mock';

/**
 * The default generated WEB1 mock exam.
 *
 * Built from a fixed, recorded seed so the shipped bank and exam are
 * reproducible: the same seed always regenerates the same item IDs, prompts,
 * and answers. Practice attempts that want a different variation generate
 * with their own attempt seed through `generateWeb1Mock(seed)`.
 */
export const WEB1_GENERATED_MOCK_SEED = 'web1-generated-mock-v1';

const generated = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);

export const web1GeneratedMockBank = generated.bank;
export const web1GeneratedMockExam = generated.exam;
export const web1GeneratedMockBlueprint = generated.blueprint;
export const WEB1_GENERATED_MOCK_PAGE_QUESTION_IDS: string[][] = generated.exam.pages.map(
  (page) => page.questionIds,
);
