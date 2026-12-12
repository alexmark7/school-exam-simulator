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
    await expect(page.locator('.page-title')).toBeFocused();
    if (pageNumber + 1 === 7) {
      const question = page.getByRole('region', { name: 'Question 1', exact: true });
      await expect(question.getByText('What is printed first?', { exact: true })).toBeVisible();
      await expect(question.getByText('Hvad bliver udskrevet først?', { exact: true })).toHaveAttribute('lang', 'da');
      await question.getByRole('radio', { name: 'Hi', exact: true }).check();
      await question.getByRole('button', { name: 'Flag question 1 for review' }).click();
    }
    if (pageNumber + 1 === 9) {
      const question = page.getByRole('region', { name: 'Question 3', exact: true });
      await expect(question.locator('.annotation-target')).toHaveCount(5);
      await expect(question.locator('.annotation-fallback')).toHaveCount(0);
      const bank = question.getByRole('group', { name: 'Annotations' });
      const argumentLabel = bank.getByRole('button', { name: 'Argument', exact: true });
      const argument = question.getByRole('button', { name: 'Annotation target 5: 5', exact: true });
      await argumentLabel.dragTo(argument);
      await expect(argument).toHaveAccessibleDescription(/Argument/);
      await argument.dragTo(bank);
      await expect(argument).not.toHaveAttribute('data-occupied');
      await argumentLabel.press('Space');
      await argument.press('Enter');
      await expect(argument).toHaveAccessibleDescription(/Argument/);
    }
  }

  await page.reload();
  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeVisible();
  await expect(page.locator('header').getByText('Page 12 of 12')).toBeVisible();

  await page.getByRole('button', { name: 'Finish exam' }).click();
  await expect(page.getByRole('dialog', { name: 'Submit this exam' })).toBeVisible();
  await expect(page.getByText(/questions are unanswered/)).toBeVisible();
  await expect(page.getByText('1 question is flagged for review.')).toBeVisible();
  await page.getByRole('button', { name: 'Page 7, Question 1', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Question 1', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Submit exam', exact: true }).click();
  await page.getByRole('button', { name: 'Submit exam now' }).click();

  await expect(page.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeFocused();
  await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
  await page.getByRole('button', { name: 'Page 2', exact: true }).click();
  const secondPage = page.getByRole('heading', { name: /^Page 2 —/ });
  await expect(secondPage).toBeFocused();
  await expect(secondPage.locator('..').locator('[data-material-id]')).toHaveCount(2);
  await expect(page.getByRole('region', { name: 'Page 2, Question 1', exact: true })).toBeVisible();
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

test('swaps two placed matching answers with the mouse and keyboard', async ({ page }) => {
  await page.getByRole('link', { name: 'Open course: WEB1 Web Development' }).click();
  await page.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }).click();
  const question = page.getByRole('region', { name: 'Question 2', exact: true });
  const schedule = question.getByRole('button', { name: 'Answer area for href="schedule.html"' });
  const mailto = question.getByRole('button', {
    name: 'Answer area for href="mailto:info@webdevsummit.com"',
  });
  const pageAnswer = question.getByRole('button', { name: 'Navigates to another page on the same website', exact: true });
  const emailAnswer = question.getByRole('button', { name: 'Opens the default email application', exact: true });

  await pageAnswer.click();
  await schedule.click();
  await emailAnswer.click();
  await mailto.click();
  await expect(schedule).toHaveAttribute('data-occupied', 'true');
  await expect(mailto).toHaveAttribute('data-occupied', 'true');
  await schedule.dragTo(mailto);

  await expect(schedule).toContainText('Opens the default email application');
  await expect(mailto).toContainText('Navigates to another page on the same website');
  await expect(pageAnswer).toHaveAttribute('data-used', 'true');
  await expect(emailAnswer).toHaveAttribute('data-used', 'true');

  await page.reload();
  await expect(schedule).toContainText('Opens the default email application');
  await expect(mailto).toContainText('Navigates to another page on the same website');

  await pageAnswer.press('Space');
  await schedule.press('Enter');
  await expect(schedule).toContainText('Navigates to another page on the same website');
  await expect(mailto).toContainText('Opens the default email application');
});

test('drops on the edge of a category and drags the placed answer back', async ({ page }) => {
  await page.getByRole('link', { name: 'Open course: WEB1 Web Development' }).click();
  await page.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }).click();
  const question = page.getByRole('region', { name: 'Question 1', exact: true });
  const category = question.locator('[data-category-id="category-semantic"]');
  const bank = question.getByRole('group', { name: 'Tiles' });
  const tile = bank.getByRole('button', { name: '<nav>', exact: true });

  await tile.dragTo(category, { targetPosition: { x: 8, y: 8 } });
  const placed = category.locator('.placed-tile').filter({ hasText: '<nav>' });
  await expect(placed).toBeVisible();
  await placed.dragTo(bank, { targetPosition: { x: 8, y: 8 } });
  await expect(placed).toHaveCount(0);
  await expect(tile).not.toHaveAttribute('data-used');
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test('swaps two placed code blocks by tapping', async ({ page }) => {
    await page.goto('/#/course/web1');
    await page.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }).tap();
    const question = page.getByRole('region', { name: 'Question 4', exact: true });
    const bold = question.getByRole('button', { name: '<b>', exact: true });
    const italic = question.getByRole('button', { name: '<i>', exact: true });
    const first = question.getByRole('button', { name: 'Code slot open-1', exact: true });
    const second = question.getByRole('button', { name: 'Code slot open-2', exact: true });

    await bold.tap();
    await first.tap();
    await italic.tap();
    await second.tap();
    await bold.tap();
    await second.tap();

    await expect(first).toHaveAccessibleDescription('<i>');
    await expect(second).toHaveAccessibleDescription('<b>');
  });

  test('answers the shared mock functions page and reviews it in both languages', async ({ page }) => {
    await page.goto('/#/course/web1');
    await page.getByRole('button', { name: 'Start exam: WEB1 generated mock exam' }).tap();
    await page.getByRole('button', { name: 'Exam overview' }).tap();
    await page.getByRole('button', { name: 'Go to page 9, question 1', exact: true }).tap();

    const output = page.getByRole('region', { name: 'Question 1', exact: true });
    const scope = page.getByRole('region', { name: 'Question 2', exact: true });
    const roles = page.getByRole('region', { name: 'Question 3', exact: true });
    const code = await page.locator('[data-material-id] pre code').innerText();
    const factor = code.match(/return n \* (\d+);/)?.[1];
    const input = code.match(/\((\d+)\)\)\);/)?.[1];
    expect(factor).toBeDefined();
    expect(input).toBeDefined();
    await output.getByText(`Result: ${Number(factor) * Number(input)}`, { exact: true }).tap();
    await scope.getByText('"undefined"', { exact: true }).tap();

    const labels = ['Function name', 'Return statement', 'Parameter', 'Function call', 'Argument'];
    for (const [index, label] of labels.entries()) {
      const marker = roles.getByRole('group', { name: 'Annotations' }).getByRole('button', { name: label, exact: true });
      const target = roles.getByRole('button', { name: new RegExp(`^Annotation target ${index + 1}:`) });
      await marker.tap();
      await target.tap();
      await expect(target).toHaveAccessibleDescription(new RegExp(label));
    }
    await expect(roles.locator('.annotation-fallback')).toHaveCount(0);
    await page.reload();
    await expect(roles.getByText('Answered', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

    await page.getByRole('button', { name: 'Submit exam', exact: true }).tap();
    await page.getByRole('button', { name: 'Submit exam now' }).tap();
    await page.getByRole('button', { name: 'Page 9', exact: true }).tap();
    for (const number of [1, 2, 3]) {
      const review = page.getByRole('region', { name: `Page 9, Question ${number}`, exact: true });
      await expect(review.getByText('Points: 1 of 1', { exact: true })).toBeVisible();
      await expect(review.getByText('Explanation', { exact: true }).locator('..').locator('[lang="da"]')).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });

  test('uses the separate call and argument markers by tapping', async ({ page }) => {
    await page.goto('/#/course/web1');
    await page.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }).tap();
    await page.getByRole('button', { name: 'Exam overview' }).tap();
    await page.getByRole('button', { name: 'Go to page 9, question 3', exact: true }).tap();

    const question = page.getByRole('region', { name: 'Question 3', exact: true });
    const call = question.getByRole('button', { name: 'Annotation target 4: calculate(5)', exact: true });
    const argument = question.getByRole('button', { name: 'Annotation target 5: 5', exact: true });
    await question.getByRole('button', { name: 'Function call', exact: true }).tap();
    await call.tap();
    await expect(question.getByText('Partly answered', { exact: true })).toBeVisible();
    await question.getByRole('button', { name: 'Argument', exact: true }).tap();
    await argument.tap();
    await expect(call).toHaveAccessibleDescription(/Function call/);
    await expect(argument).toHaveAccessibleDescription(/Argument/);
    await expect(question.locator('[data-target-id="frag-argument-5"]')).toContainText('5');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });

  test('counts a single bug marker as answered even when placed on the wrong line', async ({ page }) => {
    await page.goto('/#/course/web1');
    await page.getByRole('checkbox', { name: 'Select topic: HTML Fundamentals' }).check();
    await page.getByRole('button', { name: 'Start topic practice' }).tap();
    await page.waitForURL('**/practice');
    await page.evaluate(() => {
      const key = 'ses:attempts:v1:web1';
      const state = JSON.parse(localStorage.getItem(key)!);
      state.practice.examSnapshot.pages[0].questionIds = ['web1.web.html.10-images.unnamed-icon-link'];
      delete state.practice.examSnapshot.order;
      delete state.practice.examSnapshot.generated;
      localStorage.setItem(key, JSON.stringify(state));
    });
    await page.reload();

    const question = page.getByRole('region', { name: 'Question 1', exact: true });
    const marker = question.getByRole('button', { name: 'The bug is here', exact: true });
    const wrongLine = question.getByRole('button', { name: /Annotation target 1: Line 1/ });
    await expect(question.getByText('Unanswered', { exact: true })).toBeVisible();
    await marker.tap();
    await wrongLine.tap();
    await expect(question.getByText('Answered', { exact: true })).toBeVisible();
    await expect(question.locator('[data-correct]')).toHaveCount(0);
    await page.reload();
    await expect(question.getByText('Answered', { exact: true })).toBeVisible();

    await wrongLine.tap();
    await expect(question.getByText('Unanswered', { exact: true })).toBeVisible();
    await marker.tap();
    await wrongLine.tap();
    await page.locator('header').getByRole('button', { name: 'Finish practice', exact: true }).tap();
    const dialog = page.getByRole('dialog', { name: 'Finish this practice round' });
    await expect(dialog.getByText('Every question has an answer.')).toBeVisible();
    await expect(dialog.getByText('No question is partly answered.')).toBeVisible();
    await dialog.getByRole('button', { name: 'Finish practice now' }).tap();
    const review = page.getByRole('region', { name: 'Answer review', exact: true });
    await expect(review.getByText('Incorrect', { exact: true })).toBeVisible();
    await expect(review.getByText('Points: 0 of 1', { exact: true })).toBeVisible();
    const submitted = review.getByRole('definition').nth(0);
    const accepted = review.getByRole('definition').nth(1);
    await expect(submitted).toContainText('Line 1');
    await expect(submitted.getByText('<a href="hours.html">', { exact: true })).toBeVisible();
    await expect(accepted).toContainText('Line 2');
    await expect(accepted).toContainText('Linje 2');
    await expect(accepted.locator('code')).toContainText('<img src="images/clock.svg" alt=""');
    await expect(review.getByRole('definition').nth(2).locator('code').filter({ hasText: 'alt="Opening hours"' })).toHaveCount(2);
    await expect(review.getByText('Assignments', { exact: true })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });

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

  test('keeps the expanded table code readable under a placed bug marker', async ({ page }) => {
    await page.goto('/#/course/web1');
    await page.getByRole('checkbox', { name: 'Select topic: HTML Fundamentals' }).check();
    await page.getByRole('button', { name: 'Start topic practice' }).tap();
    await page.waitForURL('**/practice');
    await page.evaluate(() => {
      const key = 'ses:attempts:v1:web1';
      const state = JSON.parse(localStorage.getItem(key)!);
      state.practice.examSnapshot.pages[0].questionIds = ['web1.web.html.11-tables.spanned-cell-repeated'];
      delete state.practice.examSnapshot.order;
      delete state.practice.examSnapshot.generated;
      localStorage.setItem(key, JSON.stringify(state));
    });
    await page.reload();

    await page.getByRole('button', { name: 'The bug is here', exact: true }).tap();
    const row = page.getByRole('button', { name: /Lines 7–11/ });
    await row.tap();
    await expect(row.getByText('The bug is here', { exact: true })).toBeVisible();
    await expect(row.locator('code')).toContainText('14:00');
    await expect(row.locator('code .syntax-tag').first()).toBeVisible();
    await expect(row.locator('code .syntax-attr-name').first()).toBeVisible();
    await page.reload();
    await expect(row.getByText('The bug is here', { exact: true })).toBeVisible();
    await expect(row.locator('code')).toContainText('15:00');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
});
