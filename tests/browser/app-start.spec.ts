import { expect, test } from '@playwright/test';

test('loads the application shell', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('School Exam Simulator');
  await expect(page.getByRole('heading', { name: 'School Exam Simulator' })).toBeVisible();
  await expect(page.getByText('No courses are registered yet.')).toBeVisible();
});
