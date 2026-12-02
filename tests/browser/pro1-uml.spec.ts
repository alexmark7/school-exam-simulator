import { expect, test } from '@playwright/test';

test('solves a bilingual UML case inside the 40-question PRO1 mock', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/course/pro1');
  await expect(page.getByRole('link', { name: /oral practice/i })).toHaveCount(0);
  await page.getByRole('button', { name: 'Start exam: PRO1 Java mock exam' }).click();
  await page.getByRole('button', { name: 'Exam overview' }).click();
  await expect(page.getByRole('button', { name: /Go to page \d+, question \d+/ })).toHaveCount(40);
  await page.getByRole('button', { name: 'Go to page 10, question 1', exact: true }).click();

  const diagram = page.getByRole('img', { name: 'Drivhuset / The greenhouse' });
  await expect(diagram).toBeVisible();
  await expect(diagram.getByText('Plant', { exact: true })).toBeVisible();
  await expect(diagram.locator('[data-uml-relation="composition"]')).toHaveCount(1);
  await expect(diagram.locator('[data-uml-relation="aggregation"]')).toHaveCount(1);
  await expect(diagram.locator('[data-uml-relation="generalization"]')).toHaveCount(2);
  await expect(page.getByText(/Brug UML-diagrammet/)).toBeVisible();
  await page
    .getByRole('region', { name: 'Question 1', exact: true })
    .getByRole('button', { name: 'Vis UML-diagram / View UML diagram' })
    .click();
  const diagramScroller = page.getByRole('region', { name: 'Scrollable UML diagram' });
  await expect(diagramScroller).toBeFocused();
  expect(
    await diagramScroller.evaluate((element) => element.scrollWidth > element.clientWidth),
  ).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await expect(page.getByText(/A hollow triangle points to the superclass/)).toHaveCount(0);

  const constructor = page.getByRole('region', { name: 'Question 2', exact: true });
  await constructor.getByRole('button', { name: 'extends', exact: true }).click();
  await constructor.getByRole('button', { name: 'Code slot inheritance' }).click();
  await page.reload();
  await expect(page.locator('header').getByText('Page 10 of 12')).toBeVisible();
  await expect(constructor.getByRole('button', { name: 'Code slot inheritance' })).toHaveText(
    'extends',
  );
  await page.getByRole('button', { name: 'Go to next page' }).click();
  await expect(
    page.getByRole('img', { name: 'Museets udstilling / The museum exhibition' }),
  ).toBeVisible();
  await expect(page.getByText(/Write the for-each loop in countNeedingInspection/)).toBeVisible();
  await page.getByRole('button', { name: 'Go to next page' }).click();
  await expect(
    page.getByRole('img', { name: 'Cykeludlejningen / The bike hire station' }),
  ).toBeVisible();
  await expect(page.getByText(/Write the for-each loop in findFirstAvailable/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Code answer: loop' })).toBeVisible();
  await page.getByRole('button', { name: 'Submit exam', exact: true }).click();
  await page.getByRole('button', { name: 'Submit exam now' }).click();
  await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
  await expect(diagram).toBeVisible();
  await expect(page.getByText(/A hollow triangle points to the superclass/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('removes the old standalone oral route', async ({ page }) => {
  await page.goto('/#/course/pro1/oral');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
