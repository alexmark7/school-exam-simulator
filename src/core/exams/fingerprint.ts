import { createHash } from 'node:crypto';
import { orderableIds } from '../../domain/question-order';
import type { CourseRegistration, Question, QuestionGenerator } from '../../domain/types';

/**
 * Content fingerprints freeze what a shipped question means, so stored
 * attempts that reference it by ID keep grading the same. Prompts,
 * explanations, and Danish text are left out: wording fixes are allowed.
 * Node-only: used by the fingerprint script and tests, never by the app.
 */

const FINGERPRINT_SEEDS = ['fp1', 'fp2', 'fp3', 'fp4', 'fp5'];

function stableJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, entry]) => entry !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([key, entry]) => `${JSON.stringify(key)}:${stableJson(entry)}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

const sha256 = (text: string) => createHash('sha256').update(text).digest('hex');

function meaning(question: Question): Record<string, unknown> {
  const grading = { ...question.grading };
  delete grading.sourceNote;
  const ids = Object.fromEntries(
    Object.entries(orderableIds(question)).map(([key, values]) => [key, [...(values ?? [])].sort()]),
  );
  const extra: Record<string, unknown> = {};
  if (question.type === 'matrix') extra.columns = question.columns;
  if (question.type === 'code-completion') extra.slots = question.slots.map((slot) => slot.id).sort();
  if (question.type === 'code-annotation') extra.targets = question.targets.map((target) => target.id).sort();
  if (question.type === 'visual-completion') extra.cells = question.cells.map((cell) => cell.id).sort();
  return { type: question.type, grading, ids, ...extra };
}

export function fingerprintQuestion(question: Question): string {
  return sha256(stableJson(meaning(question)));
}

export function fingerprintGenerator(generator: QuestionGenerator): string {
  const outputs = FINGERPRINT_SEEDS.map((seed) => {
    const instance = generator.build(seed, `${generator.id}~${seed}`);
    return {
      questions: instance.questions.map((question) => ({
        id: question.id,
        meaning: meaning(question),
        // A template can change its answer text or code without changing an option ID.
        ...(instance.verify && question.type === 'single-select' ? {
          material: question.material,
          options: question.options.map(({ id, label }) => ({ id, label })),
        } : {}),
      })),
      materials: instance.materials ?? [],
      ...(instance.verify ? { output: instance.verify.expectedOutput } : {}),
    };
  });
  return sha256(stableJson(outputs));
}

export function collectRegisteredContent(courses: readonly CourseRegistration[]): {
  questions: Map<string, Question>;
  generators: Map<string, QuestionGenerator>;
} {
  const questions = new Map<string, Question>();
  const generators = new Map<string, QuestionGenerator>();
  courses.forEach((course) => {
    course.questionBanks.forEach((bank) => {
      bank.questions.forEach((question) => questions.set(question.id, question));
    });
    course.generators?.forEach((generator, id) => generators.set(id, generator));
  });
  return { questions, generators };
}

export interface FingerprintFile {
  questions: Record<string, string>;
  generators: Record<string, string>;
}

/** Adds every registered question and generator missing from `existing`; never rewrites or drops entries. */
export function mergeFingerprints(
  existing: FingerprintFile,
  courses: readonly CourseRegistration[],
): FingerprintFile {
  const { questions, generators } = collectRegisteredContent(courses);
  const nextQuestions = { ...existing.questions };
  const nextGenerators = { ...existing.generators };
  questions.forEach((question, id) => {
    nextQuestions[id] ??= fingerprintQuestion(question);
  });
  generators.forEach((generator, id) => {
    nextGenerators[id] ??= fingerprintGenerator(generator);
  });
  const sorted = (record: Record<string, string>) =>
    Object.fromEntries(Object.entries(record).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  return { questions: sorted(nextQuestions), generators: sorted(nextGenerators) };
}
