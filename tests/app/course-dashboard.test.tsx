import { cleanup, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createDrill } from '../../src/core/exams/draw';
import { getCourse, listCourses } from '../../src/domain/course-registry';
import type { CourseRegistration, Exam } from '../../src/domain/types';
import { createAppHarness, renderApp } from './test-harness';

const JAVA = 'synthetic-java';
const VARIABLES = `${JAVA}.variables`;
const CONTROL = `${JAVA}.control-flow`;

const drawnMock: Exam = {
  id: `${JAVA}.drawn-mock`,
  courseId: JAVA,
  blueprintId: `${JAVA}.quick-check`,
  title: 'Drawn Java mock',
  version: 1,
  draw: { kind: 'blueprint', blueprintId: `${JAVA}.draw` },
  pages: [{ id: 'placeholder', title: 'Drawn on start', questionIds: [] }],
};

/** The synthetic Java course with notes and a drawn mock added. */
function javaWithDraws(): CourseRegistration[] {
  const java = getCourse(JAVA)!;
  // Tag one question of each topic with its note, so both notes have questions to draw.
  const noteOf = (topics: readonly string[]) =>
    topics.includes(VARIABLES) ? `${JAVA}.note.types` : topics.includes(CONTROL) ? `${JAVA}.note.loops` : undefined;
  const extended: CourseRegistration = {
    ...java,
    questionBanks: java.questionBanks.map((bank) => ({
      ...bank,
      questions: bank.questions.map((question) => {
        const noteId = noteOf(question.topics);
        return noteId ? { ...question, noteId } : question;
      }),
    })),
    exams: [...java.exams, drawnMock],
    notes: [
      { id: `${JAVA}.note.types`, title: 'Primitive types', topicIds: [VARIABLES] },
      { id: `${JAVA}.note.loops`, title: 'Loops', topicIds: [CONTROL] },
    ],
    drawBlueprints: [
      { id: `${JAVA}.draw`, pages: [{ id: 'p1', title: 'Everything', count: 2, topicIds: [VARIABLES, CONTROL] }] },
    ],
  };
  return listCourses().map((course) => (course.id === JAVA ? extended : course));
}

afterEach(() => {
  cleanup();
  window.location.hash = '#/';
});

describe('course dashboard: drill picker', () => {
  it('starts fresh practice beside an exam and resumes each saved draft separately', async () => {
    const { store, attemptStore } = createAppHarness({ hash: `#/course/${JAVA}` });
    const started = store.startExam(JAVA, getCourse(JAVA)!.exams[0]);
    if (started.status !== 'started') throw new Error(started.message);
    store.setAnswer(JAVA, 'synthetic-java.q1', 'integer');
    store.navigate({ name: 'course', courseId: JAVA });
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getByRole('checkbox', { name: 'Select topic: Variables and types' }));
    await user.click(screen.getByRole('button', { name: 'Start topic practice' }));
    expect(screen.getByRole('heading', { name: 'Variables and types · practice' })).toBeVisible();
    const first = store.getState().sessions[JAVA].practiceAttempt;
    expect(first?.id).toBeDefined();
    expect(screen.queryByText(/Time remaining|^Elapsed/)).not.toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Course dashboard' }));
    expect(screen.getByRole('link', { name: 'Resume exam in progress' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Resume practice' })).toBeVisible();
    await user.click(screen.getByRole('checkbox', { name: 'Select topic: Control flow' }));
    await user.click(screen.getByRole('button', { name: 'Start new practice round' }));
    expect(screen.getByRole('heading', { name: 'Control flow · practice' })).toBeVisible();
    const second = store.getState().sessions[JAVA].practiceAttempt;
    expect(second?.id).not.toBe(first?.id);
    expect(second?.answers).toEqual({});
    expect(store.getState().sessions[JAVA].attempt?.answers).toEqual({ 'synthetic-java.q1': 'integer' });

    cleanup();
    const restarted = createAppHarness({ attemptStore, hash: `#/course/${JAVA}/practice` });
    renderApp(restarted.store);
    expect(screen.getByRole('heading', { name: 'Control flow · practice' })).toBeVisible();
    const finish = within(screen.getByRole('navigation', { name: 'Page navigation' }))
      .getByRole('button', { name: 'Finish practice' });
    await user.click(finish);
    expect(screen.getByRole('dialog', { name: 'Finish this practice round' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Finish practice now' }));
    expect(screen.getByRole('heading', { name: 'Question review' })).toBeVisible();
    await user.click(screen.getByRole('link', { name: 'Course dashboard' }));
    await user.click(screen.getByRole('link', { name: 'Resume exam in progress' }));
    expect(screen.getByRole('heading', { name: 'Java quick check' })).toBeVisible();
    expect(restarted.store.getState().sessions[JAVA].attempt?.answers).toEqual({ 'synthetic-java.q1': 'integer' });
  });

  it('starts a drill of the chosen size over the chosen topics', async () => {
    const { store } = createAppHarness({ hash: `#/course/${JAVA}` });
    const startExam = vi.spyOn(store, 'startExam');
    const user = userEvent.setup();
    renderApp(store);

    expect(screen.queryByLabelText('Practice source exam')).not.toBeInTheDocument();
    expect(screen.getByText('Get new questions from the topics you choose.')).toBeInTheDocument();
    const size = screen.getByRole('combobox', { name: 'Questions per drill' });
    expect(size).toHaveValue('10');
    await user.selectOptions(size, '5');
    await user.click(screen.getByRole('checkbox', { name: 'Select topic: Variables and types' }));
    await user.click(screen.getByRole('button', { name: 'Start topic practice' }));

    expect(startExam).toHaveBeenCalledWith(
      JAVA,
      expect.objectContaining({ draw: { kind: 'drill', topicIds: [VARIABLES], size: 5 } }),
    );
    expect(screen.getByRole('heading', { name: 'Variables and types · practice' })).toBeInTheDocument();
  });

  it('narrows a drill to the chosen notes', async () => {
    const { store } = createAppHarness({ courses: javaWithDraws(), hash: `#/course/${JAVA}` });
    const startExam = vi.spyOn(store, 'startExam');
    const user = userEvent.setup();
    renderApp(store);

    await user.click(screen.getAllByText('Choose notes')[1]);
    expect(screen.getByRole('checkbox', { name: 'Select note: Loops' }).closest('label')).toHaveTextContent(
      /Loops\d+ questions? \d+ spørgsmål$/,
    );
    await user.click(screen.getByRole('checkbox', { name: 'Select note: Loops' }));
    expect(screen.getByRole('checkbox', { name: 'Select topic: Control flow' })).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Start topic practice' }));

    expect(startExam).toHaveBeenCalledWith(
      JAVA,
      expect.objectContaining({
        draw: { kind: 'drill', topicIds: [CONTROL], noteIds: [`${JAVA}.note.loops`], size: 10 },
      }),
    );
  });

  it('describes drawn exams by their blueprint', () => {
    const { store } = createAppHarness({ courses: javaWithDraws(), hash: `#/course/${JAVA}` });
    renderApp(store);
    expect(screen.getByText(/2 questions · 1 page · new questions each time/)).toBeInTheDocument();
  });
});

describe('results: retry choices', () => {
  it('offers new or repeated questions for a drawn attempt', async () => {
    const harness = createAppHarness({ hash: `#/course/${JAVA}` });
    const drill = createDrill(getCourse(JAVA)!, [VARIABLES, CONTROL], undefined, 10);
    const submitted = harness.service.submitAttempt({ ...harness.service.createAttempt(drill), id: 'stored-drill' });
    window.location.hash = `#/course/${JAVA}/results/${submitted.id}`;
    const { store } = createAppHarness({ attemptStore: harness.attemptStore, hash: window.location.hash });
    const user = userEvent.setup();
    renderApp(store);

    const title = submitted.examSnapshot!.title;
    expect(screen.getByRole('button', { name: `Repeat these questions: ${title}` })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Retry exam/ })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: `New questions: ${title}` }));
    const current = store.getState().sessions[JAVA]?.practiceAttempt;
    expect(current?.examSnapshot?.seed).toBeDefined();
    expect(current?.examSnapshot?.seed).not.toBe(submitted.examSnapshot?.seed);
  });

  it('keeps a single retry for fixed exams', () => {
    const harness = createAppHarness({ hash: `#/course/${JAVA}` });
    const exam = getCourse(JAVA)!.exams[0];
    const submitted = harness.service.submitAttempt({ ...harness.service.createAttempt(exam), id: 'stored-exam' });
    const { store } = createAppHarness({
      attemptStore: harness.attemptStore,
      hash: `#/course/${JAVA}/results/${submitted.id}`,
    });
    renderApp(store);

    expect(screen.getByRole('button', { name: `Retry exam: ${exam.title}` })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /New questions/ })).not.toBeInTheDocument();
  });
});
