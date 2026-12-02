import { expect, test, type Page } from '@playwright/test';

const TITLE = '09 · Exceptions · practice';

/** The question IDs of the stored current PRO1 attempt. */
async function currentQuestionIds(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const raw = localStorage.getItem('ses:attempts:v1:pro1');
    const stored = raw ? (JSON.parse(raw) as { current: { examSnapshot: { pages: { questionIds: string[] }[] } } | null }) : null;
    return stored?.current?.examSnapshot.pages.flatMap((entry) => entry.questionIds) ?? [];
  });
}

async function submit(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Submit exam', exact: true }).click();
  await page.getByRole('button', { name: 'Submit exam now' }).click();
}

test('draws a drill, keeps it across reload, and repeats or redraws it from the results', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/course/pro1');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.getByRole('checkbox', { name: /Select topic: 09 · Exceptions/ }).check();
  await page.getByRole('combobox', { name: 'Questions per drill' }).selectOption('5');
  await page.getByRole('button', { name: 'Start topic practice' }).click();
  await expect(page.getByRole('heading', { name: TITLE })).toBeVisible();

  const first = await currentQuestionIds(page);
  expect(first).toHaveLength(5);
  await page.reload();
  expect(await currentQuestionIds(page)).toEqual(first);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await submit(page);
  await page.getByRole('button', { name: `Repeat these questions: ${TITLE}` }).click();
  await expect(page.getByRole('heading', { name: TITLE })).toBeVisible();
  expect(await currentQuestionIds(page)).toEqual(first);

  await submit(page);
  await page.getByRole('button', { name: `New questions: ${TITLE}` }).click();
  await expect(page.getByRole('heading', { name: TITLE })).toBeVisible();
  const fresh = await currentQuestionIds(page);
  expect(fresh).toHaveLength(5);
  expect(fresh.filter((id) => first.includes(id))).toEqual([]);
});
