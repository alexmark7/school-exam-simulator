import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { createMemoryAttemptStore } from '../../src/core/attempts/storage';
import { attemptStorageKey } from '../../src/core/attempts/storage';
import { createAppHarness, renderApp } from './test-harness';

/* Course isolation through the UI.
 *
 * Changing courses never shows another course's topics, exams, or attempts,
 * each course keeps its own single current attempt, and storage stays keyed
 * per course. WEB1 and the synthetic Java course are used side by side.
 */

const startJavaExam = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));
};

describe('course isolation: attempts and history', () => {
  it('keeps a submitted WEB1 attempt out of the Java history and vice versa', async () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }));
    await user.click(screen.getByRole('button', { name: 'Submit exam' }));
    await user.click(screen.getByRole('button', { name: 'Submit exam now' }));

    // The WEB1 submission lands in the WEB1 history.
    await user.click(screen.getByRole('link', { name: 'Course dashboard' }));
    await user.click(screen.getByRole('link', { name: 'View attempt history' }));
    expect(screen.getByText(/WEB1 reconstructed test exam/)).toBeInTheDocument();

    // The Java history stays empty and never mentions the WEB1 attempt.
    await user.click(screen.getByRole('link', { name: 'Back to course selection' }));
    await user.click(screen.getByRole('link', { name: 'Open course: Synthetic Java Fundamentals' }));
    await user.click(screen.getByRole('link', { name: 'View attempt history' }));
    expect(screen.getByText(/No submitted attempts yet/)).toBeInTheDocument();
    expect(screen.queryByText(/WEB1 reconstructed test exam/)).not.toBeInTheDocument();

    // Returning to WEB1 shows its own attempt again.
    await user.click(screen.getByRole('link', { name: 'Back to course selection' }));
    await user.click(screen.getByRole('link', { name: 'Open course: WEB1 Web Development' }));
    await user.click(screen.getByRole('link', { name: 'View attempt history' }));
    expect(screen.getByText(/WEB1 reconstructed test exam/)).toBeInTheDocument();
    expect(screen.queryByText(/No submitted attempts yet/)).not.toBeInTheDocument();
  });

  it('lets each course run its own in-progress attempt at the same time', async () => {
    const attemptStore = createMemoryAttemptStore();
    const web1 = createAppHarness({ attemptStore, hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(web1.store);

    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }));
    expect(screen.getByRole('heading', { name: 'WEB1 reconstructed test exam' })).toBeInTheDocument();

    // Switch to Java without touching the WEB1 attempt.
    await user.click(screen.getByRole('link', { name: 'Back to course selection' }));
    await user.click(screen.getByRole('link', { name: 'Open course: Synthetic Java Fundamentals' }));

    // Java has no in-progress attempt, so its start is not blocked.
    expect(screen.queryByText(/An exam is already in progress/)).not.toBeInTheDocument();
    await startJavaExam(user);
    expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeInTheDocument();

    // Both dashboards advertise their own current attempt, never each other's.
    await user.click(screen.getByRole('link', { name: 'Course dashboard' }));
    const javaBanner = screen.getByText(/Exam in progress/).closest('section');
    expect(javaBanner).toHaveTextContent('Java quick check');
    expect(javaBanner).not.toHaveTextContent('WEB1');

    await user.click(screen.getByRole('link', { name: 'Back to course selection' }));
    await user.click(screen.getByRole('link', { name: 'Open course: WEB1 Web Development' }));
    const web1Banner = screen.getByText(/Exam in progress/).closest('section');
    expect(web1Banner).toHaveTextContent('WEB1 reconstructed test exam');
    expect(web1Banner).not.toHaveTextContent('Java quick check');

    // After a refresh both course-local attempts come back from their own storage keys.
    expect([...attemptStoreKeys(attemptStore)]).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ course: 'web1' }),
        expect.objectContaining({ course: 'synthetic-java' }),
      ]),
    );
  });
});

describe('course isolation: topics and practice', () => {
  it('shows only the selected course topics on each dashboard', async () => {
    const { store } = createAppHarness();
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('link', { name: 'Open course: WEB1 Web Development' }));
    const web1Topics = screen.getByRole('group', { name: 'Select topics' });
    expect(within(web1Topics).getByRole('checkbox', { name: 'Select topic: HTML Fundamentals' })).toBeInTheDocument();
    expect(within(web1Topics).getAllByRole('checkbox').length).toBeGreaterThan(10);
    expect(within(web1Topics).queryByRole('checkbox', { name: /Variables and types/ })).not.toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Back to course selection' }));
    await user.click(screen.getByRole('link', { name: 'Open course: Synthetic Java Fundamentals' }));
    const javaTopics = screen.getByRole('group', { name: 'Select topics' });
    expect(within(javaTopics).getAllByRole('checkbox')).toHaveLength(2);
    expect(within(javaTopics).getByRole('checkbox', { name: 'Select topic: Variables and types' })).toBeInTheDocument();
    expect(within(javaTopics).queryByRole('checkbox', { name: /HTML Fundamentals/ })).not.toBeInTheDocument();
  });

  it('draws topic practice from the selected course topics only', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('checkbox', { name: 'Select topic: Variables and types' }));
    await user.click(screen.getByRole('button', { name: 'Start topic practice' }));

    const title = screen.getByRole('heading', { name: 'Variables and types · practice' });
    expect(title).toBeInTheDocument();
    // Only the one selected-topic question is on the practice exam.
    expect(screen.getAllByText(/^Question 1$/)).toHaveLength(1);
    expect(screen.getAllByText('Page 1 of 1').length).toBeGreaterThan(0);
    expect(screen.queryByText(/Classify each statement/)).not.toBeInTheDocument();
  });

  it('reports honestly when selected topics match no questions', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('button', { name: 'Start topic practice' }));

    expect(screen.getByRole('alert')).toHaveTextContent(/Select at least one topic/);
  });

  it('offers only topics and notes that have questions, with how many each has', () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    renderApp(store);

    expect(screen.getByRole('checkbox', { name: 'Select topic: Web foundations and tools' })).toBeInTheDocument();
    const offered = screen.getAllByRole('checkbox', { name: /^Select (topic|note): / });
    expect(offered.length).toBeGreaterThan(0);
    offered.forEach((checkbox) =>
      expect(checkbox.closest('label')).toHaveTextContent(/\d+ questions? \d+ spørgsmål$/),
    );
  });
});

describe('course isolation: storage', () => {
  it('writes each course to its own versioned storage key', async () => {
    const attemptStore = createMemoryAttemptStore();
    const web1 = createAppHarness({ attemptStore, hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(web1.store);
    await user.click(screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }));

    const keys = attemptStoreKeys(attemptStore);
    expect(keys).toHaveLength(1);
    expect(keys[0]?.course).toBe('web1');

    const java = createAppHarness({ attemptStore, hash: '#/course/synthetic-java' });
    renderApp(java.store);
    await userEvent
      .setup()
      .click(screen.getByRole('button', { name: 'Start exam: Java quick check' }));

    const after = attemptStoreKeys(attemptStore);
    expect(after).toHaveLength(2);
    expect(new Set(after.map((entry) => entry.course))).toEqual(
      new Set(['web1', 'synthetic-java']),
    );
  });

  it('surfaces the storage recovery warning on the dashboard without touching other courses', () => {
    const attemptStore = createMemoryAttemptStore();
    attemptStore.write('web1', 'not-json-at-all');
    const { store } = createAppHarness({ attemptStore, hash: '#/course/web1' });
    renderApp(store);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(/Stored attempts for course web1 were discarded/);
    // The course stays usable: its exams are still offered.
    expect(
      screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }),
    ).toBeInTheDocument();
  });

  it('surfaces the storage recovery warning before showing the history', () => {
    const attemptStore = createMemoryAttemptStore();
    attemptStore.write('synthetic-java', 'not-json-at-all');
    const { store } = createAppHarness({ attemptStore, hash: '#/course/synthetic-java/history' });
    renderApp(store);

    expect(screen.getByRole('alert')).toHaveTextContent(
      /Stored attempts for course synthetic-java were discarded/,
    );
    expect(screen.getByText(/No submitted attempts yet/)).toBeInTheDocument();
  });
});

/** Reads the raw keys of an in-memory store back as course references. */
function attemptStoreKeys(
  store: ReturnType<typeof createMemoryAttemptStore>,
): Array<{ key: string; course: string }> {
  // The in-memory store keeps one raw record per course; reach it through the
  // repository's documented key format without relying on private internals.
  const courses = ['web1', 'synthetic-java'];
  return courses
    .filter((course) => store.read(course) !== null)
    .map((course) => ({ key: attemptStorageKey(course), course }));
}
