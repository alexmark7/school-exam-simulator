import { describe, expect, it } from 'vitest';
import { getCourse } from '../../src/domain/course-registry';
import type { Question } from '../../src/domain/types';
import { allPools } from '../../src/data/pools';
import pending from './danish-pending.json';

const filled = (value: string | undefined) => typeof value === 'string' && value.trim() !== '';

/**
 * Fields a learner reads that need Danish. Code is never translated, so code
 * tiles (matching fragments marked `code`, code-completion tokens) and the
 * browser-output tiles of visual completion are exempt.
 */
function missingDanish(question: Question): string[] {
  const missing: string[] = [];
  const need = (path: string, value: string | undefined) => {
    if (!filled(value)) missing.push(path);
  };
  need('promptDa', question.promptDa);
  if (filled(question.explanation)) need('explanationDa', question.explanationDa);
  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      question.options.forEach((option) => need(`options.${option.id}`, option.labelDa));
      break;
    case 'matrix':
      question.rows.forEach((row) => need(`rows.${row.id}`, row.labelDa));
      question.columns.forEach((column, index) => need(`columns.${column}`, question.columnsDa?.[index]));
      break;
    case 'matching':
      question.fragments.filter((tile) => tile.code !== true).forEach((tile) => need(`fragments.${tile.id}`, tile.labelDa));
      question.targets.forEach((tile) => need(`targets.${tile.id}`, tile.labelDa));
      break;
    case 'categorisation':
      question.tiles.forEach((tile) => need(`tiles.${tile.id}`, tile.labelDa));
      question.categories.forEach((category) => need(`categories.${category.id}`, category.labelDa));
      break;
    case 'code-annotation':
      question.annotations.forEach((tile) => need(`annotations.${tile.id}`, tile.labelDa));
      break;
    case 'visual-choice':
      question.choices.forEach((choice) => need(`choices.${choice.id}`, choice.labelDa));
      break;
    default:
      break;
  }
  return missing;
}

/** Questions a learner can meet today: every non-retired question of the real courses. */
function reachableQuestions(): Question[] {
  return ['pro1', 'web1'].flatMap((courseId) =>
    getCourse(courseId)!.questionBanks.flatMap((bank) => bank.questions.filter((question) => !question.retired)),
  );
}

describe('Danish completeness', () => {
  it('fills every Danish field of every pool question', () => {
    const gaps = allPools
      .flatMap((pool) => pool.questions)
      .map((question) => [question.id, missingDanish(question)] as const)
      .filter(([, missing]) => missing.length > 0);
    expect(gaps).toEqual([]);
  });

  it('only the questions listed in danish-pending.json still lack Danish, and the list is current', () => {
    const lacking = [...new Set(reachableQuestions().filter((question) => missingDanish(question).length > 0).map(({ id }) => id))].sort();
    expect(lacking, 'Update tests/data/danish-pending.json: remove translated IDs, never add new ones').toEqual(
      [...pending].sort(),
    );
  });

  it('never lets a pool question wait for Danish', () => {
    const poolIds = new Set(allPools.flatMap((pool) => pool.questions.map(({ id }) => id)));
    expect(pending.filter((id) => poolIds.has(id))).toEqual([]);
  });

  it('flags a missing option translation but not a code tile', () => {
    const question = {
      id: 'x', courseId: 'x', topics: ['x'], provenance: { source: 'generated' }, prompt: 'P', promptDa: 'P',
      type: 'matching', grading: { mode: 'matching', maxPoints: 1 },
      fragments: [{ id: 'f', label: 'x = 1;', code: true }], targets: [{ id: 't', label: 'Assignment' }],
    } as Question;
    expect(missingDanish(question)).toEqual(['targets.t']);
  });
});
