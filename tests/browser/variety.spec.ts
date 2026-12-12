import { expect, test, type Page } from '@playwright/test';

const TITLE = '09 · Exceptions · practice';

type StoredCurrent = {
  examSnapshot: { pages: { questionIds: string[] }[]; order?: unknown; generated?: unknown };
  answers: Record<string, unknown>;
} | null;

type DraftSlot = 'current' | 'practice';

/** The stored exam or practice draft of a course. */
async function current(page: Page, courseId: string, slot: DraftSlot = 'current'): Promise<StoredCurrent> {
  return page.evaluate(({ courseId, slot }) => {
    const raw = localStorage.getItem(`ses:attempts:v1:${courseId}`);
    return raw ? ((JSON.parse(raw) as Record<DraftSlot, StoredCurrent>)[slot] ?? null) : null;
  }, { courseId, slot });
}

/** The question IDs, in order, of the stored draft. */
async function currentQuestionIds(page: Page, courseId = 'pro1', slot: DraftSlot = 'current'): Promise<string[]> {
  return (await current(page, courseId, slot))?.examSnapshot.pages.flatMap((entry) => entry.questionIds) ?? [];
}

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
}

async function submit(page: Page, kind: 'exam' | 'practice' = 'exam'): Promise<void> {
  const action = kind === 'practice' ? 'Finish practice' : 'Submit exam';
  await page.locator('header').getByRole('button', { name: action, exact: true }).click();
  await page.getByRole('button', { name: `${action} now` }).click();
}

test('warns when a submitted result could only be kept in the current tab', async ({ page }) => {
  await page.goto('/#/course/pro1');
  await page.getByRole('checkbox', { name: /Select topic: 09 · Exceptions/ }).check();
  await page.getByRole('button', { name: 'Start topic practice' }).click();
  await expect(page.getByRole('heading', { name: TITLE })).toBeVisible();
  await page.evaluate(() => {
    const save = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'ses:attempts:v1:pro1') throw new DOMException('Storage is full', 'QuotaExceededError');
      save.call(this, key, value);
    };
    window.addEventListener('restore-audit-storage', () => { Storage.prototype.setItem = save; }, { once: true });
  });
  await submit(page, 'practice');
  await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('only in this tab');
  expect(await currentQuestionIds(page, 'pro1', 'practice')).toHaveLength(10);
  await page.evaluate(() => window.dispatchEvent(new Event('restore-audit-storage')));
  await page.getByRole('button', { name: 'Retry save' }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ses:attempts:v1:pro1')!).submitted.length)).toBe(1);
});

for (const modal of [
  { button: 'Submit exam', dialog: 'Submit this exam', first: 'Submit exam now', last: 'Page 12, Question 4' },
  { button: 'Exam overview', dialog: 'Exam overview', first: 'Go to page 1, question 1', last: 'Close overview' },
]) {
  test(`keeps keyboard focus in ${modal.dialog} and restores the opener`, async ({ page }) => {
    await page.goto('/#/course/pro1');
    await page.getByRole('button', { name: 'Start exam: PRO1 Java mock exam' }).click();
    const opener = page.getByRole('button', { name: modal.button, exact: true });
    await opener.click();
    const dialog = page.getByRole('dialog', { name: modal.dialog, exact: true });
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Shift+Tab');
    await expect(dialog.getByRole('button', { name: modal.last, exact: true })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(dialog.getByRole('button', { name: modal.first, exact: true })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });
}

test('shows the available drill size before starting an undersupplied selection', async ({ page }) => {
  await page.goto('/#/course/pro1');
  await page.getByRole('checkbox', { name: 'Select topic: 12 · Relationships and multiplicity' }).check();
  await page.getByRole('combobox', { name: 'Questions per drill' }).selectOption('20');
  await expect(page.getByRole('status')).toContainText('11 of the requested 20 questions are available. This drill will contain 11 questions.');
  await page.getByRole('button', { name: 'Start topic practice' }).click();
  await expect(page.getByRole('heading', { name: '12 · Relationships and multiplicity · practice' })).toBeVisible();
  expect(await currentQuestionIds(page, 'pro1', 'practice')).toHaveLength(11);
});

test('preserves line breaks in an output prediction answer', async ({ page }) => {
  await page.goto('/#/course/web1');
  await page.getByRole('checkbox', { name: 'Select topic: JavaScript Variables and Scope' }).check();
  await page.getByRole('button', { name: 'Start topic practice' }).click();
  await page.waitForURL('**/practice');
  const attempt = (await current(page, 'web1', 'practice'))!;
  await page.evaluate((snapshot) => {
    const key = 'ses:attempts:v1:web1';
    const record = JSON.parse(localStorage.getItem(key)!);
    snapshot.pages[0].questionIds = ['web1.web.js.13-null-and-undefined.nullish-fallbacks'];
    delete snapshot.order;
    delete snapshot.generated;
    record.practice.examSnapshot = snapshot;
    localStorage.setItem(key, JSON.stringify(record));
  }, attempt.examSnapshot);
  await page.reload();

  const output = page.locator('.option-label .bi-en').first();
  await expect(output).toBeVisible();
  expect(await output.innerText()).toBe('\n0\nGuest');
});

test('draws a drill, keeps it across reload, and repeats or redraws it from the results', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/course/pro1');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.getByRole('checkbox', { name: /Select topic: 09 · Exceptions/ }).check();
  await page.getByRole('combobox', { name: 'Questions per drill' }).selectOption('5');
  await page.getByRole('button', { name: 'Start topic practice' }).click();
  await expect(page.getByRole('heading', { name: TITLE })).toBeVisible();

  const first = await currentQuestionIds(page, 'pro1', 'practice');
  expect(first).toHaveLength(5);
  await page.reload();
  expect(await currentQuestionIds(page, 'pro1', 'practice')).toEqual(first);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await submit(page, 'practice');
  await page.getByRole('button', { name: `Repeat these questions: ${TITLE}` }).click();
  await expect(page.getByRole('heading', { name: TITLE })).toBeVisible();
  expect(await currentQuestionIds(page, 'pro1', 'practice')).toEqual(first);

  await submit(page, 'practice');
  await page.getByRole('button', { name: `New questions: ${TITLE}` }).click();
  await expect(page.getByRole('heading', { name: TITLE })).toBeVisible();
  const fresh = await currentQuestionIds(page, 'pro1', 'practice');
  expect(fresh).toHaveLength(5);
  expect(fresh.filter((id) => first.includes(id))).toEqual([]);
});

const VIEWPORTS = [
  { name: 'Pixel 7', width: 412, height: 915 },
  { name: 'desktop', width: 1280, height: 800 },
];

const MOCKS = [
  { courseId: 'pro1', title: 'PRO1 Java mock exam' },
  { courseId: 'web1', title: 'WEB1 generated mock exam' },
];

for (const viewport of VIEWPORTS) {
  test.describe(`at ${viewport.name} size`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await page.evaluate(() => localStorage.clear());
    });

    test('starts a different drill each time on the same topic', async ({ page }) => {
      await page.goto('/#/course/pro1');
      const start = async () => {
        await page.getByRole('checkbox', { name: /Select topic: 09 · Exceptions/ }).check();
        await page.getByRole('button', { name: 'Start topic practice' }).click();
        await expect(page.getByRole('heading', { name: TITLE })).toBeVisible();
        return currentQuestionIds(page, 'pro1', 'practice');
      };
      const first = await start();
      expect(first).toHaveLength(10);
      await submit(page, 'practice');
      await page.getByRole('link', { name: 'Course dashboard' }).click();
      const second = await start();
      expect(second).toHaveLength(10);
      expect(second).not.toEqual(first);

      // The drill pools are bilingual: clicking an answer's Danish line selects it. Not every
      // random draw has a choice with its own Danish line, so draw again until one does.
      const option = page.locator('.option, .matrix-option').filter({ has: page.locator('.bi-da:visible') }).first();
      for (let attempt = 0; attempt < 5 && (await option.count()) === 0; attempt += 1) {
        await submit(page, 'practice');
        await page.getByRole('link', { name: 'Course dashboard' }).click();
        await start();
      }
      await expect(option).toBeVisible();
      await option.locator('.bi-da').click();
      await expect(option.locator('input')).toBeChecked();
      expect(await option.evaluate((element) => getComputedStyle(element).outlineWidth)).toBe('3px');
      // A long answer wraps beside its letter, never onto a line of its own below it.
      const below = await page.locator('.option').evaluateAll((options) =>
        options.filter((element) => {
          const letter = element.querySelector('.option-letter')?.getBoundingClientRect();
          const label = element.querySelector('.option-label')?.getBoundingClientRect();
          return letter && label && label.top >= letter.bottom - 2;
        }).length,
      );
      expect(below).toBe(0);
      await expectNoHorizontalOverflow(page);
    });

    for (const mock of MOCKS) {
      test(`draws new ${mock.courseId} mock questions on each retry and repeats them on request`, async ({ page }) => {
        await page.goto(`/#/course/${mock.courseId}`);
        await page.getByRole('button', { name: `Start exam: ${mock.title}` }).click();
        await expect(page.locator('header').getByText('Page 1 of 12')).toBeVisible();
        const first = await currentQuestionIds(page, mock.courseId);
        expect(first).toHaveLength(40);
        await expectNoHorizontalOverflow(page);

        // Clicking the text of an answer box, not just its control, selects it.
        let pageNumber = 1;
        while ((await page.locator('.option').count()) === 0 && pageNumber < 12) {
          await page.getByRole('button', { name: 'Go to next page' }).click();
          pageNumber += 1;
          await expect(page.locator('header').getByText(`Page ${pageNumber} of 12`)).toBeVisible();
        }
        const option = page.locator('.option').first();
        await option.locator('.option-label').click();
        await expect(option.locator('input')).toBeChecked();
        expect(await option.evaluate((element) => getComputedStyle(element).outlineWidth)).toBe('3px');
        await expectNoHorizontalOverflow(page);

        // A refresh keeps the questions, their order, the answer and the page.
        const before = await current(page, mock.courseId);
        expect(Object.keys(before?.answers ?? {})).toHaveLength(1);
        await page.reload();
        await expect(page.locator('header').getByText(`Page ${pageNumber} of 12`)).toBeVisible();
        const after = await current(page, mock.courseId);
        expect(after?.examSnapshot).toEqual(before?.examSnapshot);
        expect(after?.answers).toEqual(before?.answers);
        await expect(option.locator('input')).toBeChecked();

        await submit(page);
        await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
        await expect(page.getByRole('button', { name: /^Retry exam:/ })).toHaveCount(0);
        await page.getByRole('button', { name: `New questions: ${mock.title}` }).click();
        const second = await currentQuestionIds(page, mock.courseId);
        expect(second).toHaveLength(40);
        expect(second).not.toEqual(first);

        await submit(page);
        await page.getByRole('button', { name: `New questions: ${mock.title}` }).click();
        const third = await currentQuestionIds(page, mock.courseId);
        expect(third).toHaveLength(40);
        expect(third).not.toEqual(second);

        await submit(page);
        await page.getByRole('button', { name: `Repeat these questions: ${mock.title}` }).click();
        expect(await currentQuestionIds(page, mock.courseId)).toEqual(third);
        await expectNoHorizontalOverflow(page);
      });
    }

    test('offers only "Retry this exam" after the reconstructed WEB1 exam', async ({ page }) => {
      await page.goto('/#/course/web1');
      await page.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }).click();
      const first = await currentQuestionIds(page, 'web1');
      await submit(page);
      await expect(page.getByRole('heading', { name: 'Question review' })).toBeVisible();
      await expect(page.getByRole('button', { name: /^New questions/ })).toHaveCount(0);
      await expect(page.getByRole('button', { name: /^Repeat these questions/ })).toHaveCount(0);
      const retry = page.getByRole('button', { name: 'Retry exam: WEB1 reconstructed test exam' });
      await expect(retry).toHaveText('Retry this exam');
      await retry.click();
      expect(await currentQuestionIds(page, 'web1')).toEqual(first);
      await expectNoHorizontalOverflow(page);
    });
  });
}

for (const drill of [
  { course: 'pro1', topic: /Select topic: 05 · Loops/, title: '05 · Loops · practice' },
  { course: 'pro1', topic: /Select topic: 08 · Lists/, title: '08 · Lists · practice' },
  { course: 'web1', topic: /Select topic: HTML Forms/, title: 'HTML Forms and Validation · practice' },
  { course: 'web1', topic: /Select topic: Responsive Design/, title: 'Responsive Design · practice' },
  { course: 'web1', topic: /Select topic: Web foundations/, title: 'Web foundations and tools · practice' },
]) {
  test(`avoids repeating questions when retrying ${drill.title}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await page.goto(`/#/course/${drill.course}`);
    await page.getByRole('checkbox', { name: drill.topic }).check();
    await page.getByRole('combobox', { name: 'Questions per drill' }).selectOption('5');
    await page.getByRole('button', { name: 'Start topic practice' }).click();
    await expect(page.getByRole('heading', { name: drill.title })).toBeVisible();
    const first = await currentQuestionIds(page, drill.course, 'practice');
    expect(first).toHaveLength(5);
    await submit(page, 'practice');
    await page.getByRole('button', { name: `New questions: ${drill.title}` }).click();
    await expect(page.getByRole('heading', { name: drill.title })).toBeVisible();
    const second = await currentQuestionIds(page, drill.course, 'practice');
    expect(second).toHaveLength(5);
    expect(second.filter((id) => first.includes(id))).toEqual([]);
    expect(errors).toEqual([]);
  });
}
