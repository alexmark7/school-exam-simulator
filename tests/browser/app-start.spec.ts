import { expect, test } from '@playwright/test';

test('loads the application shell', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('School Exam Simulator');
  await expect(page.getByRole('heading', { name: 'School Exam Simulator' })).toBeVisible();
  // Built-in courses register at startup; the landing lists them honestly.
  await expect(page.getByRole('heading', { name: 'WEB1 Web Development' })).toBeVisible();
  await expect(page.getByText('Synthetic demonstration course').first()).toBeVisible();
});
