import type { Exam, GeneratedRef, Question, QuestionOrder } from './types';

export type OrderKey = keyof QuestionOrder;
type IdOrderKey = Exclude<OrderKey, 'columns'>;

/** The ID collections of one question that a drawn exam may shuffle. */
export function orderableIds(question: Question): Partial<Record<IdOrderKey, string[]>> {
  const ids = (items: ReadonlyArray<{ id: string }> | undefined) => items?.map((item) => item.id);
  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      return { options: ids(question.options) };
    case 'matrix':
      return { rows: ids(question.rows) };
    case 'matching':
      return { fragments: ids(question.fragments), targets: ids(question.targets) };
    case 'categorisation':
      return { tiles: ids(question.tiles), categories: ids(question.categories) };
    case 'code-completion':
      return question.tokens ? { tokens: ids(question.tokens) } : {};
    case 'code-annotation':
      return { annotations: ids(question.annotations) };
    case 'visual-choice':
      return { choices: ids(question.choices) };
    case 'visual-completion':
      return { tiles: ids(question.tiles) };
  }
}

export function columnCount(question: Question): number | undefined {
  return question.type === 'matrix' ? question.columns.length : undefined;
}

export function isPermutation<T>(candidate: readonly T[], original: readonly T[]): boolean {
  if (candidate.length !== original.length) return false;
  const remaining = new Set(original);
  if (remaining.size !== original.length) return false;
  return candidate.every((value) => remaining.delete(value));
}

/** Returns the keys of `order` that are not a valid permutation for `question`. */
export function invalidOrderKeys(question: Question, order: QuestionOrder): OrderKey[] {
  const ids = orderableIds(question);
  const invalid: OrderKey[] = [];
  for (const key of Object.keys(order) as OrderKey[]) {
    const value = order[key];
    if (value === undefined) continue;
    if (key === 'columns') {
      const count = columnCount(question);
      const indices = Array.from({ length: count ?? 0 }, (_, index) => index);
      if (count === undefined || !isPermutation(value as number[], indices)) invalid.push(key);
      continue;
    }
    const original = ids[key];
    if (!original || !isPermutation(value as string[], original)) invalid.push(key);
  }
  return invalid;
}

export function instanceIdOf(ref: GeneratedRef): string {
  return `${ref.generatorId}~${ref.seed}`;
}

/** True when `questionId` belongs to one of the exam's generated instances. */
export function isGeneratedQuestionId(exam: Pick<Exam, 'generated'>, questionId: string): boolean {
  return (exam.generated ?? []).some((ref) => {
    const instanceId = instanceIdOf(ref);
    return questionId === instanceId || questionId.startsWith(`${instanceId}.`);
  });
}
