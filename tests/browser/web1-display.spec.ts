import { expect, test } from '@playwright/test';
import { pool } from '../../src/data/pools/css/06-display';

test('keys the only inline flex declaration and annotates a genuinely invalid declaration', async ({ page }) => {
  const active = pool.questions.filter((question) => !question.retired && question.noteSection === 'Outer and inner display');
  const choice = active.find((question) => question.type === 'single-select' && question.options.some(({ label }) => label === 'display: inline flex'));
  if (choice?.type !== 'single-select') throw new Error('No active inline flex question');
  const matchingOptions = await page.evaluate((options) => options.filter((option) => {
    const element = document.body.appendChild(document.createElement('span'));
    element.style.cssText = option.label;
    const display = getComputedStyle(element).display;
    element.remove();
    return display === 'inline-flex';
  }).map(({ id }) => id), choice.options);
  expect(matchingOptions).toEqual([choice.grading.expected]);

  const bug = active.find((question) => question.type === 'code-annotation');
  if (bug?.type !== 'code-annotation') throw new Error('No active invalid CSS display question');
  const target = bug.targets.find(({ start, end }) => bug.code.slice(start, end).startsWith('display:'));
  if (!target) throw new Error('Expected an annotated display declaration');
  const value = bug.code.slice(target.start, target.end).match(/^display:\s*([^;]+);$/)?.[1];
  if (!value) throw new Error('Expected a display value on the annotated line');
  expect(bug.grading.expected).toEqual({ [target.id]: 'bug' });
  expect(await page.evaluate((value) => CSS.supports('display', value), value)).toBe(false);
  expect(await page.evaluate(() => CSS.supports('display', 'flex inline'))).toBe(true);
});
