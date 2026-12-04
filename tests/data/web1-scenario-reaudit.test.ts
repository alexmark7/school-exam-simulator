import { describe, expect, it } from 'vitest';
import fingerprints from '../../src/data/content-fingerprints.json';
import { fingerprintGenerator, fingerprintQuestion } from '../../src/core/exams/fingerprint';
import { courseExtensions } from '../../src/data/registrations';
import { web1CourseBundle } from '../../src/data/web1/course';
import { web1ReconstructedQuestions } from '../../src/data/web1/reconstructed-exam';
import { web1ScenarioGenerators } from '../../src/data/web1/scenario-generators';
import { getCourse, registerCourse } from '../../src/domain/course-registry';
import type { Question, QuestionGenerator, VisualCompletionQuestion } from '../../src/domain/types';

/**
 * Regression for the M-SCN-01 (let/const TDZ ambiguity) and M-SCN-04
 * (scenario furniture) re-audit findings.
 *
 * - A revised scenario ships as `@2`; its `@1` predecessor stays registered and
 *   frozen so saved attempts keep resolving and reproducing the same output.
 * - Fresh draws reference the latest version, never the archived one.
 * - Danish cell labels and material titles are display-only: English furniture,
 *   IDs and answer keys are unchanged, and the shipped fingerprint is preserved.
 */

const stored = fingerprints as { questions: Record<string, string>; generators: Record<string, string> };
const TDZ = 'stmt-tdz';
const TDZ_LABEL_V1 = 'Throws a ReferenceError before its declaration inside the block';
const SEEDS = Array.from({ length: 200 }, (_, index) => `scenario-reaudit-${index}`);

function generators() {
  registerCourse(web1CourseBundle, { replaceExisting: true, extensions: courseExtensions.web1 });
  return getCourse('web1')!.generators!;
}

function build(generator: QuestionGenerator, seed: string): Question[] {
  return generator.build(seed, `instance`).questions;
}

function matchingBySeed(generator: QuestionGenerator, seed: string) {
  const question = build(generator, seed)[0];
  if (question.type !== 'matching') throw new Error(`Expected matching, got ${question.type}`);
  return question;
}

function visualBySeed(generator: QuestionGenerator, seed: string) {
  const instance = generator.build(seed, 'instance');
  const question = instance.questions[0];
  if (question.type !== 'visual-completion') throw new Error(`Expected visual-completion, got ${question.type}`);
  return { question, materials: instance.materials ?? [] };
}

const visual = (question: Question): VisualCompletionQuestion => {
  if (question.type !== 'visual-completion') throw new Error(`Expected visual-completion, got ${question.type}`);
  return question;
};

describe('M-SCN-01 declaration matching', () => {
  it('keeps the archived @1 label and lets an ambiguous const target coexist', () => {
    const revision = generators().get('web1.scenario.page-08@1')!;
    const seedsWithTdz = SEEDS.filter((seed) =>
      matchingBySeed(revision, seed).fragments.some(({ id }) => id === TDZ),
    );
    expect(seedsWithTdz.length).toBeGreaterThan(0);
    seedsWithTdz.forEach((seed) => {
      const question = matchingBySeed(revision, seed);
      expect(question.fragments.find(({ id }) => id === TDZ)?.label, seed).toBe(TDZ_LABEL_V1);
    });
    // The archived ambiguity is reproduced: at least one seed offers const next to the TDZ row.
    expect(
      seedsWithTdz.some((seed) => matchingBySeed(revision, seed).targets.some(({ id }) => id === 'target-const')),
    ).toBe(true);
  });

  it('makes the @2 TDZ row match let only, deterministically', () => {
    const revision = generators().get('web1.scenario.page-08@2')!;
    const seedsWithTdz = SEEDS.filter((seed) =>
      matchingBySeed(revision, seed).fragments.some(({ id }) => id === TDZ),
    );
    expect(seedsWithTdz.length).toBeGreaterThan(0);
    seedsWithTdz.forEach((seed) => {
      const question = matchingBySeed(revision, seed);
      const row = question.fragments.find(({ id }) => id === TDZ);
      expect(row?.label, seed).toContain('Can be reassigned');
      expect(row?.label, seed).not.toMatch(/^Cannot be reassigned/);
      expect(question.grading.expected, seed).toMatchObject({ [TDZ]: 'target-let' });
    });
  });

  it('changes wording without changing the archived answer key', () => {
    const generatorsById = generators();
    SEEDS.slice(0, 50).forEach((seed) => {
      expect(matchingBySeed(generatorsById.get('web1.scenario.page-08@2')!, seed).grading).toEqual(
        matchingBySeed(generatorsById.get('web1.scenario.page-08@1')!, seed).grading,
      );
    });
  });

  it('freezes the @1 output and ships the repair under @2', () => {
    const generatorsById = generators();
    expect(stored.generators['web1.scenario.page-08@1']).toBeDefined();
    expect(fingerprintGenerator(generatorsById.get('web1.scenario.page-08@1')!)).toBe(
      stored.generators['web1.scenario.page-08@1'],
    );
    expect(fingerprintGenerator(generatorsById.get('web1.scenario.page-08@2')!)).not.toBe(
      stored.generators['web1.scenario.page-08@1'],
    );
  });
});

describe('M-SCN-04 localized scenario furniture', () => {
  const englishFurniture = ['Heading', 'Paragraph'];
  const danishFurniture = ['Overskrift', 'Afsnit'];
  const previewTitle = 'Browser window before JavaScript';

  it('labels the @2 browser cells in Danish without touching English labels', () => {
    const revision = generators().get('web1.scenario.page-10@2')!;
    SEEDS.forEach((seed) => {
      const { question } = visualBySeed(revision, seed);
      expect(question.cells.map(({ label }) => label), seed).toEqual(englishFurniture);
      expect(question.cells.map(({ labelDa }) => labelDa), seed).toEqual(danishFurniture);
      expect(question.grading.expected, seed).toEqual({
        'cell-heading': expect.stringMatching(/^tile-/),
        'cell-paragraph': expect.stringMatching(/^tile-/),
      });
    });
  });

  it('leaves the frozen @1 cells and preview title in English', () => {
    const revision = generators().get('web1.scenario.page-10@1')!;
    const { question, materials } = visualBySeed(revision, 'frozen');
    expect(question.cells.map(({ label }) => label)).toEqual(englishFurniture);
    expect(question.cells.map(({ labelDa }) => labelDa)).toEqual([undefined, undefined]);
    const preview = materials.find((material) => material.type === 'browser-preview');
    expect(preview?.title).toBe(previewTitle);
    expect(preview?.titleDa).toBeUndefined();
  });

  it('translates the @2 preview caption and keeps the English title and tile text', () => {
    const revision = generators().get('web1.scenario.page-10@2')!;
    const { materials } = visualBySeed(revision, 'localized');
    const preview = materials.find((material) => material.type === 'browser-preview');
    expect(preview?.title).toBe(previewTitle);
    expect(preview?.titleDa).toBe('Browservindue før JavaScript');
    expect(JSON.stringify(preview)).toContain('"text":"');
  });

  it('localizes the fixed reconstruction p10 cells while preserving its shipped meaning', () => {
    const question = web1ReconstructedQuestions.find(({ id }) => id === 'web1.p10.q01')!;
    const completion = visual(question);
    expect(completion.cells.map(({ label }) => label)).toEqual(englishFurniture);
    expect(completion.cells.map(({ labelDa }) => labelDa)).toEqual(danishFurniture);
    expect(completion.grading.expected).toEqual({
      'cell-heading': 'tile-b',
      'cell-paragraph': 'tile-c',
    });
    expect(stored.questions['web1.p10.q01']).toBeDefined();
    expect(fingerprintQuestion(completion)).toBe(stored.questions['web1.p10.q01']);
    const p10Page = web1CourseBundle.exams
      .find(({ id }) => id === 'web1.reconstructed.exam')!
      .pages.find(({ id }) => id === 'web1.reconstructed.page-10')!;
    const preview = p10Page.materials?.find((material) => material.type === 'browser-preview');
    expect(preview?.title).toBe(previewTitle);
    expect(preview?.titleDa).toBe('Browservindue før JavaScript');
  });

  it('ignores display-only Danish when fingerprinting a question', () => {
    const question = visual(web1ReconstructedQuestions.find(({ id }) => id === 'web1.p10.q01')!);
    const withoutDanish = {
      ...question,
      cells: question.cells.map((cell) => ({ ...cell, labelDa: undefined })),
      materials: question.materials?.map((material) => ({ ...material, titleDa: undefined })),
    };
    expect(fingerprintQuestion(withoutDanish)).toBe(fingerprintQuestion(question));
  });
});

describe('versioned scenario routing', () => {
  it('registers both the frozen @1 and the active @2 for each revised page', () => {
    const generatorsById = generators();
    for (const index of [0, 1, 2, 3, 5, 7, 9]) {
      const nn = String(index + 1).padStart(2, '0');
      expect(generatorsById.get(`web1.scenario.page-${nn}@1`), nn).toBeDefined();
      expect(generatorsById.get(`web1.scenario.page-${nn}@2`), nn).toBeDefined();
    }
  });

  it('routes fresh draws to the latest scenario version', () => {
    const blueprint = courseExtensions.web1.drawBlueprints.find(({ id }) => id === 'web1.generated.draw')!;
    const routed = blueprint.pages.flatMap((page) => page.scenario?.generatorIds ?? []);
    const revised = [0, 1, 2, 3, 5, 7, 9].map((index) => `web1.scenario.page-${String(index + 1).padStart(2, '0')}@2`);
    revised.forEach((id) => expect(routed).toContain(id));
    revised.forEach((id) => expect(routed).not.toContain(id.replace(/@2$/, '@1')));
    expect(web1ScenarioGenerators.map(({ id }) => id).filter((id) => id.includes('page-10'))).toEqual([
      'web1.scenario.page-10@2',
    ]);
  });

  it('reproduces the same output for the same seed and changes it across seeds', () => {
    const revision = generators().get('web1.scenario.page-10@2')!;
    expect(build(revision, 'stable')).toEqual(build(revision, 'stable'));
    expect(build(revision, 'one')).not.toEqual(build(revision, 'two'));
  });
});
