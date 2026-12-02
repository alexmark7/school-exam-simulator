import { expect, test } from '@playwright/test';

test('Java exceptions rotates scenarios and exercise formats without changing an active attempt', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/course/pro1');
  await page.getByRole('checkbox', { name: /Select topic: 09 · Exceptions/ }).check();
  await page.getByRole('button', { name: 'Start topic practice' }).click();

  const code = page.getByRole('textbox', { name: 'Code answer: validation', exact: true });
  await code.fill('if (seats<1) {throw new IllegalArgumentException("seats");}');
  await page.reload();
  await expect(code).toHaveValue('if (seats<1) {throw new IllegalArgumentException("seats");}');
  await expect(page.getByText(/Match each Java block to its job/)).toBeVisible();
  for (const [label, block] of [
    [/Uses an example file/, /Answer area for catch \(FileNotFoundException/],
    [/Logs another I\/O failure/, /Answer area for catch \(IOException/],
    [/Cleans up after either path/, /Answer area for finally/],
  ] as const) {
    await page.getByRole('button', { name: label }).click();
    await page.getByRole('button', { name: block }).click();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole('button', { name: 'Submit exam', exact: true }).click();
  await page.getByRole('button', { name: 'Submit exam now' }).click();
  await expect(page.getByText('2 of 3 points', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /Try another set:/ }).click();

  await expect(page.getByText(/Match each Java block to its job/)).toHaveCount(0);
  await expect(
    page.getByRole('textbox', { name: 'Code answer: declaration', exact: true }),
  ).toBeVisible();
  await expect(page.getByText('Which paths reach the finally block?')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Which paths reach the finally block?')).toBeVisible();
});
