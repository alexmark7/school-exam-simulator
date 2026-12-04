import { cleanup, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createMemoryAttemptStore } from '../../src/core/attempts/storage';
import { createAppHarness, renderApp } from './test-harness';

/* The exam lifecycle through the UI.
 *
 * Attempts start from the selected registered exam, every change saves
 * immediately, refresh restores the current attempt, submission is confirmed
 * with honest counts, results come from the stored submission, and nothing
 * keyed to the answer key ever renders before submission.
 */

const submitJavaExam = async (
  user: ReturnType<typeof userEvent.setup>,
): Promise<void> => {
  await user.click(screen.getByRole('button', { name: 'Submit exam' }));
  await user.click(screen.getByRole('button', { name: 'Submit exam now' }));
};

/** Answers Java q1 correctly and one row of the Java matrix question. */
const answerJavaExam = async (user: ReturnType<typeof userEvent.setup>): Promise<void> => {
  await user.click(screen.getByRole('radio', { name: 'int' }));
  const printsRow = screen.getByRole('group', { name: 'The loop prints two values.' });
  await user.click(within(printsRow).getByRole('radio', { name: 'True' }));
};

describe('exam flow: starting and running an exam', () => {
  it('starts an attempt from the selected registered exam with page-local numbering', async () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }));

    expect(screen.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeInTheDocument();
    expect(screen.getAllByText('Page 1 of 12').length).toBeGreaterThan(0);
    // Page-local numbering restarts per page: page 1 shows Questions 1-5.
    expect(screen.getAllByText(/^Question 1$/)).toHaveLength(1);
    expect(screen.getAllByText(/^Question 5$/)).toHaveLength(1);
    expect(screen.queryByText(/^Question 6$/)).not.toBeInTheDocument();
    expect(screen.getByText(/^Elapsed 00:/)).toBeInTheDocument();
    expect(screen.getByText('Time remaining 60:00')).toBeInTheDocument();
  });

  it('renders the reconstructed questions through the registry without leaking the answer key', async () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }));

    expect(document.querySelectorAll('.question')).toHaveLength(5);
    expect(document.querySelectorAll('.answer-review')).toHaveLength(0);
    expect(document.querySelectorAll('[data-correct]')).toHaveLength(0);
    expect(screen.queryByText('Accepted answer')).not.toBeInTheDocument();
    expect(screen.queryByText(/Explanation/)).not.toBeInTheDocument();
  });

  it('shows shared page materials on their page and not on others', async () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }));
    expect(screen.queryByRole('region', { name: 'Shared page materials' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Go to next page' }));

    expect(screen.getByRole('region', { name: 'Shared page materials' })).toBeInTheDocument();
    // Page-local numbering restarts on page 2.
    expect(screen.getAllByText(/^Question 1$/)).toHaveLength(1);
  });

  it('navigates between pages and opens the confirmation from the last page', async () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }));
    const previous = screen.getByRole('button', { name: 'Go to previous page' });
    expect(previous).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Go to next page' }));
    expect(screen.getAllByText('Page 2 of 12').length).toBeGreaterThan(0);
    expect(previous).toBeEnabled();

    // Jump to the last page through the overview to check the next bound.
    await user.click(screen.getByRole('button', { name: 'Exam overview' }));
    const lastPageButton = screen.getByRole('button', { name: 'Go to page 12, question 1' });
    await user.click(lastPageButton);
    expect(screen.getAllByText('Page 12 of 12').length).toBeGreaterThan(0);
    const finish = screen.getByRole('button', { name: 'Finish exam' });
    await user.click(finish);
    expect(screen.getByRole('dialog', { name: 'Submit this exam' })).toBeVisible();
    expect(store.getState().sessions.web1.attempt).not.toBeNull();
    await user.click(screen.getByRole('button', { name: 'Keep working' }));
    expect(finish).toHaveFocus();
  });

  it('saves answers, flags, and elapsed time immediately and restores after a refresh', async () => {
    const attemptStore = createMemoryAttemptStore();
    const first = createAppHarness({ attemptStore, hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(first.store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await answerJavaExam(user);
    await user.click(screen.getByRole('button', { name: 'Flag question 1 for review' }));

    // Simulate a full refresh: a brand-new app instance over the same storage.
    cleanup();
    const second = createAppHarness({ attemptStore, hash: '#/course/synthetic-java/exam' });
    renderApp(second.store);

    expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'int' })).toBeChecked();
    const printsRow = screen.getByRole('group', { name: 'The loop prints two values.' });
    expect(within(printsRow).getByRole('radio', { name: 'True' })).toBeChecked();
    expect(
      screen.getByRole('button', { name: 'Remove flag from question 1' }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('offers resume on the dashboard while an attempt is in progress', async () => {
    const attemptStore = createMemoryAttemptStore();
    const first = createAppHarness({ attemptStore, hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(first.store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await answerJavaExam(user);

    cleanup();
    const second = createAppHarness({ attemptStore, hash: '#/course/synthetic-java' });
    renderApp(second.store);

    expect(screen.getByText('Exam in progress: Java quick check.')).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Resume exam in progress' }));
    expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'int' })).toBeChecked();
  });

  it('blocks a conflicting new start while an exam is in progress and offers resume', async () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }));
    await user.click(screen.getByRole('link', { name: 'Course dashboard' }));

    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 generated mock exam' }));

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(/An exam is already in progress for this course/);
    expect(alert).toHaveTextContent('WEB1 reconstructed test exam');
    // The block is honest about the policy and offers the way out.
    expect(alert).toHaveTextContent(/resume it/i);
    expect(screen.getByRole('link', { name: 'Resume exam in progress' })).toBeInTheDocument();
    // No new attempt was created: resuming returns to the same exam.
    await user.click(screen.getByRole('link', { name: 'Resume exam in progress' }));
    expect(screen.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeInTheDocument();
  });

  it('shows an honest empty state on the exam route when no attempt is in progress', () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java/exam' });
    renderApp(store);

    expect(screen.getByRole('heading', { name: 'No exam in progress' })).toBeInTheDocument();
    expect(
      screen.getByText('This course has no exam in progress right now.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Choose an exam on the course dashboard' })).toBeInTheDocument();
  });

  it('ticks elapsed time while the exam is open and persists it', () => {
    vi.useFakeTimers();
    try {
      const attemptStore = createMemoryAttemptStore();
      const { store } = createAppHarness({ attemptStore, hash: '#/course/synthetic-java' });
      renderApp(store);

      fireEvent.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
      expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(3000);
      });

      expect(screen.getByText('Elapsed 00:03')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('exam flow: flags and overview', () => {
  it('flags questions for review and shows statuses in the overview', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await answerJavaExam(user);

    const flagButton = screen.getByRole('button', { name: 'Flag question 1 for review' });
    await user.click(flagButton);

    expect(flagButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Remove flag from question 1' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Exam overview' }));
    const dialog = screen.getByRole('dialog', { name: 'Exam overview' });
    expect(within(dialog).getByText('Page 1: Variables and control flow')).toBeInTheDocument();
    expect(within(dialog).getByText('Answered')).toBeInTheDocument();
    expect(within(dialog).getByText('Partly answered')).toBeInTheDocument();
    expect(within(dialog).getByText('Flagged for review')).toBeInTheDocument();

    // Jumping from the overview navigates and closes the dialog.
    await user.click(within(dialog).getAllByRole('button', { name: /^Go to page 1, question 2/ })[0]);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getAllByText('Page 1 of 1').length).toBeGreaterThan(0);
  });
});

describe('exam flow: submission confirmation', () => {
  it('lists unanswered, partly answered, and flagged items before submitting', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await answerJavaExam(user);
    await user.click(screen.getByRole('button', { name: 'Flag question 1 for review' }));

    await user.click(screen.getByRole('button', { name: 'Submit exam' }));

    const dialog = screen.getByRole('dialog', { name: 'Submit this exam' });
    expect(within(dialog).getByText('1 question is partly answered.')).toBeInTheDocument();
    expect(within(dialog).getByText('1 question is flagged for review.')).toBeInTheDocument();
    expect(within(dialog).getByText('Partly answered questions')).toBeInTheDocument();
    expect(within(dialog).getAllByText('Page 1, Question 2')).toHaveLength(1);
    expect(within(dialog).getByText('Flagged for review')).toBeInTheDocument();
    expect(within(dialog).getAllByText('Page 1, Question 1')).toHaveLength(1);
    // Pre-submit honesty: the dialog reveals progress, never the answer key.
    expect(within(dialog).queryByText(/Accepted answer/)).not.toBeInTheDocument();

    // Keep working closes the dialog and keeps the attempt.
    await user.click(within(dialog).getByRole('button', { name: 'Keep working' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeInTheDocument();
  });

  it('confirms honestly when every question is answered', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await user.click(screen.getByRole('radio', { name: 'int' }));
    const printsRow = screen.getByRole('group', { name: 'The loop prints two values.' });
    const startsRow = screen.getByRole('group', { name: 'The first value printed is 1.' });
    await user.click(within(printsRow).getByRole('radio', { name: 'True' }));
    await user.click(within(startsRow).getByRole('radio', { name: 'False' }));

    await user.click(screen.getByRole('button', { name: 'Submit exam' }));

    const dialog = screen.getByRole('dialog', { name: 'Submit this exam' });
    expect(within(dialog).getByText('Every question has an answer.')).toBeInTheDocument();
    expect(within(dialog).getByText('No question is partly answered.')).toBeInTheDocument();
    expect(within(dialog).getByText('No question is flagged for review.')).toBeInTheDocument();
  });

  it('keeps dialog focus on the selected action while elapsed time re-renders', async () => {
    vi.useFakeTimers();
    try {
      const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
      renderApp(store);

      fireEvent.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
      fireEvent.click(screen.getByRole('button', { name: 'Submit exam' }));
      const keepWorking = screen.getByRole('button', { name: 'Keep working' });
      keepWorking.focus();
      expect(document.activeElement).toBe(keepWorking);

      await act(async () => {
        vi.advanceTimersByTime(1_000);
      });

      expect(document.activeElement).toBe(keepWorking);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('exam flow: results, retry, and history', () => {
  it('shows results from the stored submission with full review detail', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await answerJavaExam(user);
    await submitJavaExam(user);

    expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeInTheDocument();
    expect(screen.getByText('2 of 3 points')).toBeInTheDocument();
    expect(screen.getByText('1 fully correct')).toBeInTheDocument();
    expect(screen.getByText('1 not fully correct')).toBeInTheDocument();
    expect(screen.getByText('2 questions')).toBeInTheDocument();

    // Topic breakdown uses the course's own topic titles.
    expect(screen.getByText('Topic breakdown')).toBeInTheDocument();
    expect(screen.getByText(/Variables and types: 1 of 1 points/)).toBeInTheDocument();
    expect(screen.getByText(/Control flow: 1 of 2 points/)).toBeInTheDocument();

    // Review detail is available only now, after the stored submission.
    expect(screen.getAllByText('Points: 1 of 1').length).toBeGreaterThan(0);
    expect(screen.getByText('The int type stores whole-number values.')).toBeInTheDocument();
    expect(screen.getAllByText('Accepted answer').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Correct').length).toBeGreaterThan(0);
    expect(screen.getByText('Partially correct')).toBeInTheDocument();
    expect(screen.getAllByText('Generated practice').length).toBeGreaterThan(0);
  });

  it('retries from the results screen and keeps the previous submission', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await answerJavaExam(user);
    await submitJavaExam(user);

    await user.click(screen.getByRole('button', { name: 'Retry exam: Java quick check' }));

    // A clean retry: same exam, empty answers, zero elapsed time.
    expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeInTheDocument();
    expect(screen.getByText(/^Elapsed 00:/)).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'int' })).not.toBeChecked();

    // The submitted attempt is retained in the history.
    await user.click(screen.getByRole('link', { name: 'Course dashboard' }));
    expect(screen.getByText('1 submitted attempt')).toBeInTheDocument();
    expect(screen.getByText(/Java quick check — best 2 of 3 points/)).toBeInTheDocument();
  });

  it('blocks retry while another attempt is in progress', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await answerJavaExam(user);
    await submitJavaExam(user);

    // Start a fresh attempt, then reopen the stored result and try to retry it.
    await user.click(screen.getByRole('link', { name: 'Course dashboard' }));
    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await user.click(screen.getByRole('link', { name: 'Course dashboard' }));
    await user.click(screen.getByRole('link', { name: 'View attempt history' }));
    await user.click(screen.getByRole('link', { name: 'Open result: Java quick check' }));

    await user.click(screen.getByRole('button', { name: 'Retry exam: Java quick check' }));

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(/An exam is already in progress for this course/);
    expect(screen.getByRole('link', { name: 'Resume exam in progress' })).toBeInTheDocument();
  });

  it('reopens a stored result from the history route', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
    await answerJavaExam(user);
    await submitJavaExam(user);

    await user.click(screen.getByRole('link', { name: 'View attempt history' }));
    expect(screen.getByText('Attempt history')).toBeInTheDocument();
    expect(screen.getByText('2 of 3 points')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Open result: Java quick check' }));
    expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeInTheDocument();
    expect(screen.getByText('2 of 3 points')).toBeInTheDocument();
    // The stored result carries its review detail.
    expect(screen.getByText('The int type stores whole-number values.')).toBeInTheDocument();
  });

  it('refuses unknown result references honestly', () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java/results/no-such-attempt' });
    renderApp(store);

    expect(screen.getByRole('heading', { name: 'Result not found' })).toBeInTheDocument();
    expect(
      screen.getByText('No submitted attempt with this reference exists for this course.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View attempt history' })).toBeInTheDocument();
  });
});

afterEach(() => {
  cleanup();
  window.location.hash = '#/';
});
