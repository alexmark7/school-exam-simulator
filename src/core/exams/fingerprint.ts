import { createHash } from 'node:crypto';
import { orderableIds } from '../../domain/question-order';
import type { CourseRegistration, LayoutCell, Material, Question, QuestionGenerator } from '../../domain/types';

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

function legacyMeaning(question: Question): Record<string, unknown> {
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

const withoutDanishLabels = <T extends { labelDa?: string }>(items: readonly T[]) =>
  items.map((item) => ({ ...item, labelDa: undefined }));

/** Danish display text never changes the meaning of a shipped material. */
const withoutDanishMaterial = (material: Material): Material => ({
  ...material,
  titleDa: undefined,
  ...(material.type === 'text' ? { contentDa: undefined } : {}),
});

const withoutDanishCellLabels = (cells: readonly LayoutCell[]): LayoutCell[] =>
  cells.map((cell) => ({ ...cell, labelDa: undefined }));

function answerContent(question: Question): Record<string, unknown> {
  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      return { options: withoutDanishLabels(question.options) };
    case 'matrix':
      return { columns: question.columns, rows: withoutDanishLabels(question.rows) };
    case 'matching':
      return {
        fragments: withoutDanishLabels(question.fragments), targets: withoutDanishLabels(question.targets),
        allowReuse: question.allowReuse, oneToOne: question.oneToOne,
      };
    case 'categorisation':
      return { tiles: withoutDanishLabels(question.tiles), categories: withoutDanishLabels(question.categories), allowReuse: question.allowReuse };
    case 'code-completion':
      return {
        code: question.code, language: question.language, inputMode: question.inputMode,
        slots: question.slots, tokens: question.tokens && withoutDanishLabels(question.tokens),
        allowTokenReuse: question.allowTokenReuse,
      };
    case 'code-annotation':
      return {
        code: question.code, language: question.language, targets: question.targets,
        annotations: withoutDanishLabels(question.annotations), requiredPlacements: question.requiredPlacements,
      };
    case 'visual-choice':
      return { choices: withoutDanishLabels(question.choices), layout: question.layout };
    case 'visual-completion':
      return { tiles: withoutDanishLabels(question.tiles), cells: withoutDanishCellLabels(question.cells) };
  }
}

type FingerprintVersion = 1 | 2;

function meaning(question: Question, version: FingerprintVersion): Record<string, unknown> {
  const legacy = legacyMeaning(question);
  if (version === 1) return legacy;
  return {
    ...legacy,
    material: question.material === undefined ? undefined : withoutDanishMaterial(question.material),
    materials: question.materials === undefined ? undefined : question.materials.map(withoutDanishMaterial),
    fixedOrder: question.fixedOrder,
    ...answerContent(question),
  };
}

export function fingerprintQuestion(question: Question, version: FingerprintVersion = 2): string {
  return sha256(stableJson(meaning(question, version)));
}

export function fingerprintGenerator(generator: QuestionGenerator, version: FingerprintVersion = 2): string {
  const outputs = FINGERPRINT_SEEDS.map((seed) => {
    const instance = generator.build(seed, `${generator.id}~${seed}`);
    return {
      questions: instance.questions.map((question) => ({
        id: question.id,
        meaning: meaning(question, version),
        // A template can change its answer text or code without changing an option ID.
        ...(version === 1 && instance.verify && question.type === 'single-select' ? {
          material: question.material,
          options: question.options.map(({ id, label }) => ({ id, label })),
        } : {}),
      })),
      materials: (instance.materials ?? []).map(withoutDanishMaterial),
      ...(version === 2 ? { title: instance.title } : {}),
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
  version?: FingerprintVersion;
  questions: Record<string, string>;
  generators: Record<string, string>;
}

/** Adds every registered question and generator missing from `existing`; never rewrites or drops entries. */
export function mergeFingerprints(
  existing: FingerprintFile,
  courses: readonly CourseRegistration[],
  version: FingerprintVersion = 2,
): FingerprintFile {
  const { questions, generators } = collectRegisteredContent(courses);
  const nextQuestions = { ...existing.questions };
  const nextGenerators = { ...existing.generators };
  questions.forEach((question, id) => {
    nextQuestions[id] ??= fingerprintQuestion(question, version);
  });
  generators.forEach((generator, id) => {
    nextGenerators[id] ??= fingerprintGenerator(generator, version);
  });
  const sorted = (record: Record<string, string>) =>
    Object.fromEntries(Object.entries(record).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  return { ...(version === 2 ? { version } : {}), questions: sorted(nextQuestions), generators: sorted(nextGenerators) };
}
