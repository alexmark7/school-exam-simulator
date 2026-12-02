import { instanceIdOf, invalidOrderKeys, type OrderKey } from '../../domain/question-order';
import type {
  GeneratedInstance,
  GeneratedRef,
  GeneratorMap,
  Question,
  QuestionOrder,
  TypeKey,
} from '../../domain/types';

export { instanceIdOf };
export type { GeneratedInstance, GeneratorMap, QuestionGenerator, TypeKey } from '../../domain/types';

export function typeKeyOf(question: Question): TypeKey {
  return question.type === 'code-completion' && question.inputMode === 'typed' ? 'typed' : question.type;
}

export function buildGenerated(ref: GeneratedRef, generators: GeneratorMap): GeneratedInstance {
  const generator = generators.get(ref.generatorId);
  if (!generator) {
    throw new Error(`Cannot rebuild question: unknown generator ${ref.generatorId}.`);
  }
  const instanceId = instanceIdOf(ref);
  const instance = generator.build(ref.seed, instanceId);
  const stray = instance.questions
    .map((question) => question.id)
    .filter((id) => id !== instanceId && !id.startsWith(`${instanceId}.`));
  if (stray.length > 0) {
    throw new Error(
      `Generator ${ref.generatorId} returned question IDs outside instance ${instanceId}: ${stray.join(', ')}.`,
    );
  }
  return instance;
}

function reorder<T extends { id: string }>(items: readonly T[], ids: readonly string[]): T[] {
  const byId = new Map(items.map((item) => [item.id, item]));
  return ids.map((id) => byId.get(id) as T);
}

/**
 * Returns `question` with its collections in the order a drawn exam stored.
 * Missing, invalid, or fixed-order cases return the same object unchanged.
 */
export function applyOrder(question: Question, order: QuestionOrder | undefined): Question {
  if (!order || question.fixedOrder) return question;
  const keys = (Object.keys(order) as OrderKey[]).filter((key) => order[key] !== undefined);
  if (keys.length === 0 || invalidOrderKeys(question, order).length > 0) return question;

  const next = { ...question } as Question & Record<string, unknown>;
  for (const key of keys) {
    if (key === 'columns' && next.type === 'matrix') {
      const indices = order.columns as number[];
      next.columns = indices.map((index) => next.columns[index]);
      if (next.columnsDa) {
        const columnsDa = next.columnsDa;
        next.columnsDa = indices.map((index) => columnsDa[index]);
      }
      continue;
    }
    const items = next[key] as Array<{ id: string }>;
    next[key] = reorder(items, order[key] as string[]);
  }
  return next;
}
