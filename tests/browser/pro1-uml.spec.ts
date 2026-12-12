import { expect, test, type Locator } from '@playwright/test';

/** The accessible name of a diagram, which its title element supplies. */
const nameOf = (diagram: Locator) =>
  diagram.evaluate((element) => document.getElementById(element.getAttribute('aria-labelledby') ?? '')?.textContent ?? '');

const CASE_TITLES = /.+ \/ .+/;

test('solves bilingual UML cases inside the 40-question PRO1 mock, a different case on each case page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/course/pro1');
  await expect(page.getByRole('link', { name: /oral practice/i })).toHaveCount(0);
  await page.getByRole('button', { name: 'Start exam: PRO1 Java mock exam' }).click();
  await page.getByRole('button', { name: 'Exam overview' }).click();
  await expect(page.getByRole('button', { name: /Go to page \d+, question \d+/ })).toHaveCount(40);
  await page.getByRole('button', { name: 'Go to page 10, question 1', exact: true }).click();

  // The three case pages draw different cases at random; they share one diagram shape.
  const firstCase = page.getByRole('img', { name: CASE_TITLES });
  await expect(firstCase).toBeVisible();
  const firstTitle = await nameOf(firstCase);
  const diagram = page.getByRole('img', { name: firstTitle, exact: true });
  await expect(diagram).toBeVisible();
  await expect(diagram.locator('[data-uml-relation="composition"]')).toHaveCount(1);
  await expect(diagram.locator('[data-uml-relation="aggregation"]')).toHaveCount(1);
  await expect(diagram.locator('[data-uml-relation="generalization"]')).toHaveCount(2);
  await expect(page.getByText(/Brug UML-diagrammet/)).toBeVisible();
  await page
    .getByRole('region', { name: 'Question 1', exact: true })
    .getByRole('button', { name: 'Vis UML-diagram / View UML diagram' })
    .click();
  const diagramScroller = page.getByRole('region', { name: 'Scrollable UML diagram / Rulbart UML-diagram' });
  await expect(diagramScroller).toBeFocused();
  expect(
    await diagramScroller.evaluate((element) => element.scrollWidth > element.clientWidth),
  ).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const diagramAnswer = /A hollow triangle points to the superclass|The hollow triangle points to the superclass|The open arrow points to the class/;
  await expect(page.getByText(diagramAnswer)).toHaveCount(0);

  const constructor = page.getByRole('region', { name: 'Question 2', exact: true });
  await constructor.getByRole('button', { name: 'extends', exact: true }).click();
  await constructor.getByRole('button', { name: 'Code slot inheritance' }).click();
  await page.reload();
  await expect(page.locator('header').getByText('Page 10 of 12')).toBeVisible();
  await expect(constructor.getByRole('button', { name: 'Code slot inheritance' })).toHaveText(
    'extends',
  );
  const titles = [firstTitle];
  for (const pageNumber of [11, 12]) {
    await page.getByRole('button', { name: 'Go to next page' }).click();
    await expect(page.locator('header').getByText(`Page ${pageNumber} of 12`)).toBeVisible();
    const caseDiagram = page.getByRole('img', { name: CASE_TITLES });
    await expect(caseDiagram).toBeVisible();
    titles.push(await nameOf(caseDiagram));
    const loop = page.getByRole('region', { name: 'Question 4', exact: true });
    await expect(loop.getByRole('button', { name: 'Code slot match' })).toBeVisible();
    await expect(loop.getByRole('textbox')).toHaveCount(0);
  }
  expect(new Set(titles).size).toBe(3);
  await page.getByRole('button', { name: 'Finish exam', exact: true }).click();
  await page.getByRole('button', { name: 'Submit exam now' }).click();
  await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
  await expect(diagram).toBeVisible();
  await expect(page.getByText(diagramAnswer).first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('removes the old standalone oral route', async ({ page }) => {
  await page.goto('/#/course/pro1/oral');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
