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
    if (pageNumber + 1 === 7) {
      const question = page.getByRole('region', { name: 'Question 1', exact: true });
      await expect(question.getByText('What is printed first?', { exact: true })).toBeVisible();
      await expect(question.getByText('Hvad bliver udskrevet først?', { exact: true })).toHaveAttribute('lang', 'da');
      await question.getByRole('radio', { name: 'Hi', exact: true }).check();
      await question.getByRole('button', { name: 'Flag question 1 for review' }).click();
    }
  }

  await page.reload();
  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeVisible();
  await expect(page.locator('header').getByText('Page 12 of 12')).toBeVisible();

  await page.getByRole('button', { name: 'Finish exam' }).click();
  await expect(page.getByRole('dialog', { name: 'Submit this exam' })).toBeVisible();
  await expect(page.getByText(/questions are unanswered/)).toBeVisible();
  await expect(page.getByText('1 question is flagged for review.')).toBeVisible();
  await page.getByRole('button', { name: 'Submit exam now' }).click();

  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
  await expect(page.getByText('Hvad bliver udskrevet først?', { exact: true })).toBeVisible();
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

test('moves a placed HTML tag back to the bank with the mouse', async ({ page }) => {
  await page.getByRole('link', { name: 'Open course: WEB1 Web Development' }).click();
  await page.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }).click();
  const question = page.getByRole('region', { name: 'Question 4', exact: true });
  const bank = question.getByRole('group', { name: 'Code blocks' });
  const tag = bank.getByRole('button', { name: '<u>', exact: true });
  const blank = question.getByRole('button', { name: 'Code slot open-1', exact: true });

  await tag.dragTo(blank);
  await expect(blank).toHaveAccessibleDescription('<u>');
  await blank.dragTo(bank, { targetPosition: { x: 8, y: 8 } });
  await expect(blank).not.toHaveAttribute('data-occupied');
  await expect(tag).not.toHaveAttribute('data-used');

  await tag.press('Enter');
  await blank.focus();
  await expect(blank).toHaveCSS('outline-width', '3px');
  await expect(blank).toHaveCSS('outline-color', 'rgb(240, 164, 0)');
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test('answers True/False and places and clears an HTML tag by tapping', async ({ page }) => {
    await page.getByRole('link', { name: 'Open course: WEB1 Web Development' }).tap();
    await page.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }).tap();
    const row = page.getByRole('group', { name: 'The URL "schedule.html" is an example of a relative URL.' });
    await row.getByText('True', { exact: true }).tap();
    await expect(row.getByRole('radio', { name: 'True' })).toBeChecked();
    await row.getByRole('radio', { name: 'True' }).press('ArrowRight');
    await expect(row.getByRole('radio', { name: 'False' })).toBeChecked();

    const question = page.getByRole('region', { name: 'Question 4', exact: true });
    const tag = question.getByRole('button', { name: '<u>', exact: true });
    const blank = question.getByRole('button', { name: 'Code slot open-1', exact: true });
    await tag.tap();
    await expect(blank).toHaveAttribute('data-ready', 'true');
    await blank.tap();
    await expect(blank).toHaveAccessibleDescription('<u>');
    await blank.tap();
    await expect(blank).not.toHaveAttribute('data-occupied');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
});
