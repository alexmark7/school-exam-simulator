import { expect, test } from '@playwright/test';

test('the old course import URL is unavailable', async ({ page }) => {
  await page.goto('/#/import');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.locator('input[type=file]')).toHaveCount(0);
});

test('runs the PRO1 mock and keeps its progress within PRO1', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Open course: PRO1 Programming 1 (Java)' }).click();
  await expect(
    page.getByText('40 questions · 12 pages · new questions each attempt · 60-minute practice target'),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Start exam: PRO1 Java mock exam' }).click();
  await page.getByRole('button', { name: 'Exam overview' }).click();
  await expect(page.getByRole('button', { name: /Go to page \d+, question \d+/ })).toHaveCount(40);
  await page.getByRole('button', { name: 'Go to page 1, question 1', exact: true }).click();
  await page.getByRole('button', { name: 'Submit exam', exact: true }).click();
  await page.getByRole('button', { name: 'Submit exam now' }).click();
  await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
  await expect(page.getByText('0 of 40 points')).toBeVisible();
  await page.reload();
  await expect(page.getByText('0 of 40 points')).toBeVisible();
  await page.getByRole('link', { name: 'Course dashboard' }).click();
  await page.getByRole('link', { name: 'Back to course selection' }).click();
  await page.getByRole('link', { name: 'Open course: WEB1 Web Development' }).click();

  await expect(page.getByRole('heading', { name: 'WEB1 Web Development' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeVisible();
  await expect(page.getByText('No submitted attempts yet.')).toBeVisible();
});

test('opens a separate untimed topic drill with its refresher', async ({ page }) => {
  await page.goto('/#/course/pro1');
  await page.getByRole('checkbox', { name: 'Select topic: Streams (optional)' }).check();
  await page.getByRole('button', { name: 'Start topic practice' }).click();

  await expect(page.getByRole('heading', { name: 'Streams (optional) · practice' })).toBeVisible();
  await expect(
    page.getByText(/In a stream pipeline, filter keeps matching elements/),
  ).toBeVisible();
  await expect(page.getByText(/Time remaining/)).toHaveCount(0);
  await page.getByRole('button', { name: 'Exam overview' }).click();
  await expect(page.getByRole('button', { name: /Go to page \d+, question \d+/ })).toHaveCount(10);
});

test('returns to the question in view after refreshing a Java mock', async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 600 });
  await page.goto('/#/course/pro1');
  await page.getByRole('button', { name: 'Start exam: PRO1 Java mock exam' }).click();
  await page.getByRole('button', { name: 'Exam overview' }).click();
  // Every drawn case page asks for the constructor second, whichever case it is.
  await page.getByRole('button', { name: 'Go to page 10, question 2', exact: true }).click();

  const second = page.getByRole('region', { name: 'Question 2', exact: true });
  await expect(second.getByText('Question 2', { exact: true })).toBeInViewport();
  await expect(second.getByRole('heading', { name: /^Complete the field, constructor, and getter/ })).toBeVisible();
  await expect(second.locator('[lang="da"]').first()).toBeVisible();
  await second.getByRole('button', { name: 'extends', exact: true }).click();
  await second.getByRole('button', { name: 'Code slot inheritance' }).click();

  const third = page.getByRole('region', { name: 'Question 3', exact: true });
  await third.evaluate((question) => question.scrollIntoView({ block: 'start' }));
  await expect(third.getByText('Question 3', { exact: true })).toBeInViewport();
  await page.reload();

  await expect(page.locator('header').getByText('Page 10 of 12')).toBeVisible();
  await expect(third.getByText('Question 3', { exact: true })).toBeInViewport();
  await expect(second.getByText('Question 2', { exact: true })).not.toBeInViewport();
  await expect(second.getByRole('button', { name: 'Code slot inheritance' })).toHaveText('extends');
});

test('contains wide Java code within the mobile exam page', async ({ page }) => {
  await page.setViewportSize({ width: 412, height: 850 });
  await page.goto('/#/course/pro1');
  await page.getByRole('button', { name: 'Start exam: PRO1 Java mock exam' }).click();
  await page.getByRole('button', { name: 'Exam overview' }).click();
  await page.getByRole('button', { name: 'Go to page 10, question 2', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Code slot inheritance' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(412);
});
