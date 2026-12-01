export const QUESTION_TYPES = [
  'single-select',
  'multi-select',
  'matrix',
  'matching',
  'categorisation',
  'code-completion',
  'code-annotation',
  'visual-choice',
  'visual-completion',
] as const;

export type QuestionType = (typeof QUESTION_TYPES)[number];

export function isQuestionType(value: string): value is QuestionType {
  return (QUESTION_TYPES as readonly string[]).includes(value);
}
