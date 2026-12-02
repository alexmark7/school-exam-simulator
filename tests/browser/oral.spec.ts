import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('practises a PRO1 oral exam in Danish and reviews the solution afterward', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/course/pro1');
  await page.getByRole('link', { name: /Mundtlig PRO1/ }).click();
  await expect(page.getByRole('heading', { name: 'Mundtlig PRO1' })).toBeVisible();
  const cases = page.getByLabel('Opgave / Case');
  await expect(cases.locator('option')).toHaveCount(3);
  await cases.selectOption('greenhouse');
  await expect(page.getByText('Forklar UML-diagrammet', { exact: true })).toBeVisible();
  await page.getByText('English', { exact: true }).click();
  await expect(page.getByText('Explain the UML diagram', { exact: true })).toBeVisible();
  const starterLink = page.getByRole('link', { name: 'Hent Java-skelet / Download Java starter' });
  const [starter] = await Promise.all([page.waitForEvent('download'), starterLink.click()]);
  expect(starter.suggestedFilename()).toBe('GreenhouseStarter.java');
  expect(await readFile(await starter.path(), 'utf8')).toContain('public class GreenhouseStarter');
  await expect(
    page.getByText('Greenhouse  0..* ◇──────── 0..*  Plant', { exact: false }),
  ).toBeVisible();
  await expect(page.getByText('Eksempel på løsning', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Næste / Next' }).click();
  await expect(page.getByText('Tilføj et felt', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Tjek dit svar / Check your answer' }).click();
  await expect(page.getByText('Eksempel på løsning', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('draws a different case and exposes the final Java solution only on request', async ({
  page,
}) => {
  await page.clock.install();
  await page.goto('/#/course/pro1/oral');
  const cases = page.getByLabel('Opgave / Case');
  await page.getByRole('button', { name: 'Træk en anden / Draw another' }).click();
  await expect(cases).not.toHaveValue('greenhouse');
  await cases.selectOption('museum');
  await page.getByRole('button', { name: 'Start ur / Start timer' }).click();
  await page.clock.runFor(1_100);
  await expect(page.getByLabel('Øvetid tilbage / Practice time remaining')).toHaveText('24:59');
  await page.getByRole('button', { name: 'Sæt på pause / Pause timer' }).click();
  const next = page.getByRole('button', { name: 'Næste / Next' });
  for (let i = 0; i < 6; i++) await next.click();
  await expect(page.getByRole('heading', { name: 'Løs listeopgaven med en løkke' })).toBeFocused();
  await expect(page.getByText(/Skriv countNeedingInspection\(\)/)).toBeVisible();
  await expect(next).toBeDisabled();
  const download = page.getByRole('link', { name: 'Hent fuld løsning / Download full solution' });
  await expect(download).toHaveCount(0);
  await page.getByRole('button', { name: 'Tjek dit svar / Check your answer' }).click();
  const [solution] = await Promise.all([page.waitForEvent('download'), download.click()]);
  expect(solution.suggestedFilename()).toBe('MuseumSolution.java');
  expect(await readFile(await solution.path(), 'utf8')).toContain('public class MuseumSolution');
  await expect(page.getByText(/for \(Exhibit item : items\)/).first()).toBeVisible();
});
