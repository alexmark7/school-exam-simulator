import { expect, it } from 'vitest';
import { gradeQuestion } from '../../src/core/grading/grader';
import { pool } from '../../src/data/pools/java/18-while-loops';

it.each([
  ['positive-number-condition', 'positive-number-condition-equivalents-v2', '!(number > 0)'],
  ['even-numbers-skipped', 'even-numbers-skipped-equivalents', '!(i % 2 == 1)'],
])('grades the equivalent condition only on the replacement for %s', (oldSlug, newSlug, answer) => {
  const original = pool.questions.find(({ id }) => id.endsWith(`.${oldSlug}`));
  const replacement = pool.questions.find(({ id }) => id.endsWith(`.${newSlug}`));

  if (!original) throw new Error(`Missing ${oldSlug}`);
  expect(gradeQuestion(original, { answer }).points).toBe(0);
  expect(replacement && gradeQuestion(replacement, { answer }).points).toBe(1);
  expect(original.retired).toBe(true);
  expect(replacement?.retired).toBeFalsy();
});
