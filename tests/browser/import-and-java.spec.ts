import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('imports a local bundle and opens the synthetic Java course', async ({ page }) => {
  await page.goto('/#/import');
  const bundle = (await readFile('data/demo/synthetic-java-bank.json', 'utf8')).replaceAll(
    'synthetic-java',
    'imported-synthetic-java',
  );
  await page.getByLabel('Course bundle JSON file').setInputFiles({
    name: 'synthetic-java-bank.json',
    mimeType: 'application/json',
    buffer: Buffer.from(bundle),
  });

  await expect(page.getByRole('status')).toContainText('Validation passed');
  await expect(page.getByText('Synthetic Java Fundamentals')).toBeVisible();
  await page.getByRole('button', { name: 'Register imported course' }).click();

  await expect(page).toHaveURL(/#\/course\/imported-synthetic-java$/);
  await expect(page.getByRole('heading', { name: 'Synthetic Java Fundamentals' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start exam: Java quick check' })).toBeVisible();
});

test('switches from the synthetic Java course to WEB1 without cross-course content', async ({ page }) => {
  await page.goto('/#/course/synthetic-java');
  await expect(page.getByRole('heading', { name: 'Synthetic Java Fundamentals' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to course selection' }).click();
  await page.getByRole('link', { name: 'Open course: WEB1 Web Development' }).click();

  await expect(page.getByRole('heading', { name: 'WEB1 Web Development' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeVisible();
  await expect(page.getByText('Java quick check')).toHaveCount(0);
});
