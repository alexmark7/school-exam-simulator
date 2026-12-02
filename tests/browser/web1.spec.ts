import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('runs the WEB1 reconstructed exam through reload, submission, results, and history', async ({ page }) => {
  await page.getByRole('link', { name: 'Open course: WEB1 Web Development' }).click();
  await page.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }).click();

  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeVisible();
  await expect(page.locator('[data-correct]')).toHaveCount(0);
  await expect(page.locator('.answer-review')).toHaveCount(0);

  for (let pageNumber = 1; pageNumber < 12; pageNumber += 1) {
    await page.getByRole('button', { name: 'Go to next page' }).click();
    await expect(page.locator('header').getByText(`Page ${pageNumber + 1} of 12`)).toBeVisible();
  }

  await page.reload();
  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeVisible();
  await expect(page.locator('header').getByText('Page 12 of 12')).toBeVisible();

  await page.getByRole('button', { name: 'Submit exam' }).click();
  await expect(page.getByRole('dialog', { name: 'Submit this exam' })).toBeVisible();
  await expect(page.getByText(/questions are unanswered/)).toBeVisible();
  await page.getByRole('button', { name: 'Submit exam now' }).click();

  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
  await page.getByRole('button', { name: 'Retry exam: WEB1 reconstructed test exam' }).click();
  await expect(page.locator('header').getByText('Page 1 of 12')).toBeVisible();
  await page.getByRole('link', { name: 'Course dashboard' }).click();
  await expect(page.getByRole('link', { name: 'View attempt history' })).toBeVisible();
  await page.getByRole('link', { name: 'View attempt history' }).click();
  await expect(page.getByRole('heading', { name: 'Attempt history' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Open result/ })).toBeVisible();
});

test('starts a full-length WEB1 generated mock', async ({ page }) => {
  await page.getByRole('link', { name: 'Open course: WEB1 Web Development' }).click();
  await page.getByRole('button', { name: 'Start exam: WEB1 generated mock exam' }).click();
  await page.getByRole('button', { name: 'Exam overview' }).click();
  await expect(page.getByRole('button', { name: /Go to page \d+, question \d+/ })).toHaveCount(40);
});
