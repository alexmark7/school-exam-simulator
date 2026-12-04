import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { CourseRegistration } from '../../src/domain/types';
import { createAppHarness, renderApp } from './test-harness';

/* Navigation and course-first routing.
 *
 * The user always selects a course before an exam, hash routes deep-link under
 * any base path, and unknown references get honest states instead of blanks.
 */

/** A course registration with no content: valid shape, nothing registered. */
const emptyCourseRegistration = (): CourseRegistration => ({
  id: 'empty-course',
  title: 'Empty Course',
  description: 'A registered course without any content.',
  topics: [],
  blueprintIds: [],
  examIds: [],
  blueprints: [],
  questionBanks: [],
  exams: [],
});

describe('navigation: course selection comes before exams', () => {
  it('lands on course selection and lists the registered courses', () => {
    const { store } = createAppHarness();
    renderApp(store);

    expect(screen.getByRole('heading', { level: 1, name: /School Exam Simulator/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /WEB1 Web Development/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Synthetic Java Fundamentals' })).toBeInTheDocument();
    expect(screen.getByText('Vælg et fag')).toHaveAttribute('lang', 'da');
    expect(screen.getByText('WEB1 Webudvikling')).toHaveAttribute('lang', 'da');
    expect(screen.queryByText(/Local-first practice|photographed WISEflow/i)).not.toBeInTheDocument();
    // No exam content is offered before a course is selected.
    expect(screen.queryByRole('button', { name: /Start exam/ })).not.toBeInTheDocument();
  });

  it('marks synthetic demonstration courses and shows their progress', () => {
    const { store } = createAppHarness();
    renderApp(store);

    const javaCard = screen.getByRole('heading', { name: 'Synthetic Java Fundamentals' }).closest('article');
    expect(javaCard).not.toBeNull();
    expect(javaCard).toHaveTextContent('Synthetic demonstration course');
    expect(javaCard).toHaveTextContent('2 topics');
  });

  it('shows an honest empty state when no courses are registered', () => {
    const { store } = createAppHarness({ courses: [] });
    renderApp(store);

    expect(screen.getByText('No courses are registered yet.')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Open course/ })).not.toBeInTheDocument();
  });

  it('opens a course from the landing screen and shows only that course', async () => {
    const { store } = createAppHarness();
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('link', { name: 'Open course: WEB1 Web Development' }));

    expect(screen.getByRole('heading', { name: /WEB1 Web Development/ })).toBeInTheDocument();
    expect(screen.getByText('Træn efter emne')).toHaveAttribute('lang', 'da');
    expect(screen.getAllByText('Start prøve')).toHaveLength(2);
    expect(screen.queryByText(/photographed WISEflow/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Start exam: WEB1 reconstructed test exam' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Start exam: WEB1 generated mock exam' }),
    ).toBeInTheDocument();
    // The Java course's exams never appear inside the WEB1 dashboard.
    expect(screen.queryByRole('button', { name: /Java quick check/ })).not.toBeInTheDocument();
  });

  it('lets the learner return from a course to the landing screen', async () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('link', { name: 'Back to course selection' }));

    expect(screen.getByRole('heading', { level: 1, name: /School Exam Simulator/ })).toBeInTheDocument();
  });
});

describe('navigation: per-course blueprints and content', () => {
  it('gives WEB1 its own exams and durations', () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    renderApp(store);

    expect(
      screen.getByText('40 questions · 12 pages · same questions each time · aim for 60 minutes'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('40 questions · 12 pages · new questions each time · aim for 60 minutes'),
    ).toBeInTheDocument();
    expect(screen.getByText(/40 spørgsmål.*nye spørgsmål hver gang/)).toHaveAttribute('lang', 'da');
    // The synthetic Java exam never leaks into WEB1.
    expect(screen.queryByText('15 minutes')).not.toBeInTheDocument();
    expect(screen.queryByText(/Java quick check/)).not.toBeInTheDocument();
  });

  it('gives the synthetic Java course a shorter, different blueprint', async () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java' });
    renderApp(store);

    expect(screen.getByRole('button', { name: 'Start exam: Java quick check' })).toBeInTheDocument();
    expect(
      screen.getByText('2 questions · 1 page · same questions each time · aim for 15 minutes'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Start exam: WEB1/ })).not.toBeInTheDocument();
    expect(screen.queryByText(/45 minutes|60 minutes/)).not.toBeInTheDocument();
  });

  it('keeps earlier WEB1 mock results in history without counting them toward the new mock', () => {
    const { courses, store, service } = createAppHarness({ hash: '#/course/web1' });
    const mock = courses.find(({ id }) => id === 'web1')!.exams.find(({ id }) => id === 'web1.generated.mock.exam')!;
    service.submitAttempt(service.createAttempt({
      ...mock,
      version: 1,
      blueprintId: 'web1.generated.blueprint',
      pages: mock.pages.slice(0, 1),
    }));
    renderApp(store);

    expect(screen.getByText('WEB1 generated mock exam — no attempts yet')).toBeInTheDocument();
    expect(screen.getByText('1 submitted attempt')).toBeInTheDocument();
  });

  it('keeps a course without registered content honestly empty', () => {
    const { store } = createAppHarness({
      courses: [emptyCourseRegistration()],
      hash: '#/course/empty-course',
    });
    renderApp(store);

    expect(screen.getByRole('heading', { name: 'Empty Course' })).toBeInTheDocument();
    expect(screen.getByText('No exams are registered for this course yet.')).toBeInTheDocument();
    expect(screen.getByText('No topics are registered for this course yet.')).toBeInTheDocument();
  });
});

describe('navigation: deep links and unknown references', () => {
  it('deep-links straight to a course history route', () => {
    const { store } = createAppHarness({ hash: '#/course/synthetic-java/history' });
    renderApp(store);

    expect(screen.getByRole('heading', { name: 'Attempt history' })).toBeInTheDocument();
    expect(screen.getByText(/No submitted attempts yet/)).toBeInTheDocument();
  });

  it('refuses unknown courses with an honest state and a way back', () => {
    const { store } = createAppHarness({ hash: '#/course/does-not-exist' });
    renderApp(store);

    expect(screen.getByRole('heading', { name: 'Course not found' })).toBeInTheDocument();
    expect(
      screen.getByText('No course with this reference is registered in this browser session.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to course selection' })).toBeInTheDocument();
  });

  it('refuses unknown routes with an honest state', () => {
    const { store } = createAppHarness({ hash: '#/totally-unknown/route' });
    renderApp(store);

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to course selection' })).toBeInTheDocument();
  });

  it('treats malformed percent escapes as an honest unknown route', () => {
    const { store } = createAppHarness({ hash: '#/course/50%' });
    renderApp(store);

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to course selection' })).toBeInTheDocument();
  });

  it('has no import link on the landing screen or course dashboards', async () => {
    const { store } = createAppHarness();
    const user = userEvent.setup();
    renderApp(store);

    expect(screen.queryByRole('link', { name: /import a course/i })).not.toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Open course: WEB1 Web Development' }));
    expect(screen.queryByRole('link', { name: /import a course/i })).not.toBeInTheDocument();
  });

  it('no longer opens the old import URL', () => {
    const { store } = createAppHarness({ hash: '#/import' });
    renderApp(store);
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Course bundle JSON file')).not.toBeInTheDocument();
  });

  it('links the attempt history from the course dashboard', async () => {
    const { store } = createAppHarness({ hash: '#/course/web1' });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('link', { name: 'View attempt history' }));

    expect(screen.getByRole('heading', { name: 'Attempt history' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'WEB1 Web Development' })).toBeInTheDocument();
  });
});
