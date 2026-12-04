import { expect, test } from '@playwright/test';

test('loads the application shell with only WEB1 and PRO1', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('School Exam Simulator');
  await expect(page.getByRole('heading', { name: 'School Exam Simulator' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'WEB1 Web Development' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'PRO1 Programming 1 (Java)' })).toBeVisible();
  await expect(page.getByText('Vælg et fag')).toHaveAttribute('lang', 'da');
  await expect(page.getByText('PRO1 Programmering 1 (Java)')).toHaveAttribute('lang', 'da');
  await expect(page.getByText(/Local-first practice|photographed WISEflow/i)).toHaveCount(0);
  await expect(page.getByRole('link', { name: /^Open course:/ })).toHaveCount(2);
  await expect(page.getByText('Synthetic demonstration course')).toHaveCount(0);

  for (const courseId of ['synthetic-java', 'synthetic-text']) {
    await page.goto(`/#/course/${courseId}`);
    await expect(page.getByRole('heading', { name: 'Course not found' })).toBeVisible();
  }
});
