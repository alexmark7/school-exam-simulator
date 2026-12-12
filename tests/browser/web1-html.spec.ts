import { expect, test } from '@playwright/test';
import { pool as basics } from '../../src/data/pools/html/04-basics';
import { pool as images } from '../../src/data/pools/html/10-images';
import { pool as documentStructure } from '../../src/data/pools/html/12-document-structuring';
import { gradeQuestion } from '../../src/core/grading/grader';
import { buildCorrectAnswer } from '../data/helpers/reference-grader';

test('the completed heading exercise renders the requested heading hierarchy', async ({ page }) => {
  const question = documentStructure.questions.find((item) =>
    item.type === 'code-completion' && !item.retired && item.noteSection === 'Headings and reading order');
  if (question?.type !== 'code-completion') throw new Error('Expected an active heading exercise');
  const answer = buildCorrectAnswer(question);
  if (answer === null || typeof answer !== 'object' || Array.isArray(answer)) throw new Error('Expected keyed tokens');
  const completed = question.code.replace(/\{\{([^{}]+)\}\}/g, (_match, id: string) => {
    const token = question.tokens?.find((item) => item.id === answer[id]);
    if (!token) throw new Error(`No keyed token for ${id}`);
    return token.label;
  });
  const headings = await page.evaluate((html) => {
    const document = new DOMParser().parseFromString(html, 'text/html');
    return [...document.querySelectorAll('h1, h2, h3, h4')].map((heading) => [heading.tagName, heading.textContent]);
  }, completed);
  expect(headings).toEqual([['H1', 'City Library'], ['H2', 'Opening hours'], ['H3', 'Holiday hours']]);
});

test('the keyed title matches the value the browser reads from the attribute', async ({ page }) => {
  const question = basics.questions.find((item) => item.id.endsWith('.quoted-title-value'));
  if (question?.type !== 'single-select' || question.material?.type !== 'code') throw new Error('Expected a title exercise');
  const title = await page.evaluate((html) => new DOMParser().parseFromString(html, 'text/html').querySelector('p')?.title, question.material.content);
  expect(title).toBe('An "important" message');
  expect(question.options.find(({ id }) => id === question.grading.expected)?.label).toBe(title);
});

test('the icon-link exercise asks for the image alternative and marks the line that supplies it', async ({ page }) => {
  const question = images.questions.find((item) => item.id.endsWith('.unnamed-icon-link'));
  if (question?.type !== 'code-annotation') throw new Error('Expected the icon-link exercise');
  expect(question.prompt).toContain('the image’s text alternative');
  expect(question.promptDa).toContain('billedets alternative tekst');

  await page.setContent(question.code);
  await expect(page.getByRole('link')).toHaveAccessibleName('');

  const lines = question.code.split('\n');
  lines[1] = lines[1].replace('alt=""', 'alt="Opening hours"');
  await page.setContent(lines.join('\n'));
  await expect(page.getByRole('link')).toHaveAccessibleName('Opening hours');
  expect(gradeQuestion(question, { 'line-2': 'bug' })).toMatchObject({ correct: true, points: 1 });

  await page.setContent(question.code.replace('<a ', '<a aria-label="Opening hours" '));
  await expect(page.getByRole('link')).toHaveAccessibleName('Opening hours');
  expect(gradeQuestion(question, { 'line-1': 'bug' })).toMatchObject({ correct: false, points: 0 });
});
