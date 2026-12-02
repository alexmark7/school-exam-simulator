import { describe, expect, it } from 'vitest';
import { createAttemptService } from '../../src/core/attempts/attempt-service';
import { createMemoryAttemptStore } from '../../src/core/attempts/storage';
import { createDrill } from '../../src/core/exams/draw';
import { resolveExamQuestions } from '../../src/core/exams/exam-selection';
import { parseLegacyPracticeTopics } from '../../src/core/exams/topic-practice';
import { getCourse } from '../../src/domain/course-registry';
import type { CourseRegistration, Exam, Question } from '../../src/domain/types';

const COURSE = 'drawdemo';

const questions: Question[] = Array.from({ length: 20 }, (_, index) => ({
  id: `${COURSE}.q${index}`,
  courseId: COURSE,
  type: 'single-select',
  prompt: `Question ${index}`,
  topics: [index < 10 ? `${COURSE}.t1` : `${COURSE}.t2`],
  noteId: `n${index % 2}`,
  provenance: { source: 'generated' },
  grading: { mode: 'exact', expected: 'a', maxPoints: 1 },
  options: ['a', 'b', 'c'].map((id) => ({ id, label: id })),
}));

const mock: Exam = {
  id: `${COURSE}.mock`,
  courseId: COURSE,
  blueprintId: `${COURSE}.bp`,
  title: 'Drawn mock',
  version: 1,
  draw: { kind: 'blueprint', blueprintId: `${COURSE}.draw` },
  pages: [{ id: 'placeholder', title: 'Drawn on start', questionIds: [] }],
};

const registration: CourseRegistration = {
  id: COURSE,
  title: 'Draw demo',
  topics: [
    { id: `${COURSE}.t1`, title: 'Topic one' },
    { id: `${COURSE}.t2`, title: 'Topic two' },
  ],
  blueprintIds: [`${COURSE}.bp`],
  blueprints: [{ id: `${COURSE}.bp`, courseId: COURSE, title: 'Blueprint', scoring: { defaultPoints: 1 } }],
  questionBanks: [{ id: `${COURSE}.bank`, courseId: COURSE, version: 1, questions }],
  exams: [mock],
  generators: new Map(),
  notes: [
    { id: 'n0', title: 'Note zero', topicIds: [`${COURSE}.t1`, `${COURSE}.t2`] },
    { id: 'n1', title: 'Note one', topicIds: [`${COURSE}.t1`, `${COURSE}.t2`] },
  ],
  drawBlueprints: [
    {
      id: `${COURSE}.draw`,
      pages: [
        { id: 'p1', title: 'One', count: 3, topicIds: [`${COURSE}.t1`] },
        { id: 'p2', title: 'Two', count: 2, topicIds: [`${COURSE}.t2`] },
      ],
    },
  ],
};

function harness(seeds: string[] = ['s1', 's2', 's3', 's4', 's5']) {
  const queue = [...seeds];
  const store = createMemoryAttemptStore();
  let clock = 0;
  const make = () =>
    createAttemptService({
      getRegistration: (id) => (id === COURSE ? registration : getCourse(id)),
      store,
      now: () => (clock += 1000),
      newSeed: () => queue.shift() ?? 'fallback',
    });
  return { service: make(), make };
}

const ids = (exam: Exam | undefined) => exam?.pages.flatMap((page) => page.questionIds) ?? [];

describe('drawn attempts', () => {
  it('draws a new set of questions for each start', () => {
    const { service } = harness();
    const first = service.createAttempt(mock).examSnapshot!;
    const second = service.createAttempt(mock).examSnapshot!;
    expect(first.seed).toBe('s1');
    expect(second.seed).toBe('s2');
    expect(ids(first)).toHaveLength(5);
    expect(ids(second)).not.toEqual(ids(first));
    expect(first.pages.map((page) => page.id)).toEqual(['p1', 'p2']);
  });

  it('never redraws an exam that already has a seed', () => {
    const { service } = harness();
    const drawn = service.createAttempt(mock).examSnapshot!;
    expect(service.createAttempt(drawn).examSnapshot).toEqual(drawn);
  });

  it('offers new questions or the same questions on retry', () => {
    const { service } = harness();
    const submitted = service.submitAttempt(service.createAttempt(mock));
    const repeat = service.retryAttempt(submitted);
    const fresh = service.retryAttempt(submitted, { fresh: true });
    expect(repeat.examSnapshot).toEqual(submitted.examSnapshot);
    expect(fresh.examSnapshot?.seed).not.toBe(submitted.examSnapshot?.seed);
    expect(ids(fresh.examSnapshot)).not.toEqual(ids(submitted.examSnapshot));
    expect(fresh.examId).toBe(mock.id);
  });

  it('avoids questions from the most recent attempts when the pool allows', () => {
    const { service } = harness();
    const first = service.submitAttempt(service.createAttempt(mock));
    const second = service.submitAttempt(service.retryAttempt(first, { fresh: true }));
    const third = service.retryAttempt(second, { fresh: true });
    const seen = new Set([...ids(first.examSnapshot), ...ids(second.examSnapshot)]);
    expect(ids(third.examSnapshot).filter((id) => seen.has(id))).toEqual([]);
  });

  it('keeps the same questions and option order after save and restore', () => {
    const { service, make } = harness();
    const saved = service.saveAttempt(service.createAttempt(mock));
    const restored = make().restoreAttempt(COURSE).attempt!;
    expect(restored.examSnapshot).toEqual(saved.examSnapshot);
    const before = resolveExamQuestions(saved.examSnapshot!, registration.questionBanks, registration.generators);
    const after = resolveExamQuestions(restored.examSnapshot!, registration.questionBanks, registration.generators);
    expect(after).toEqual(before);
  });

  it('draws a fresh drill for the same topics, notes, and size', () => {
    const { service } = harness();
    const drill = createDrill(registration, [`${COURSE}.t2`], ['n1'], 5);
    expect(drill).toMatchObject({
      id: `${COURSE}.drill:${COURSE}.t2+n1`,
      title: 'Note one · practice',
      draw: { kind: 'drill', topicIds: [`${COURSE}.t2`], noteIds: ['n1'], size: 5 },
      blueprintId: `${COURSE}.bp`,
    });
    const submitted = service.submitAttempt(service.createAttempt(drill));
    const drawn = ids(submitted.examSnapshot);
    expect(drawn).toHaveLength(5);
    drawn.forEach((id) => expect(Number(id.split('.q')[1]) % 2).toBe(1));
    const retry = service.retryAttempt(submitted, { fresh: true });
    expect(retry.examSnapshot?.draw).toEqual(drill.draw);
    expect(retry.examSnapshot?.seed).not.toBe(submitted.examSnapshot?.seed);
  });

  it('turns an old topic-practice attempt into a fresh drill over the same topics', () => {
    expect(parseLegacyPracticeTopics('pro1.practice.exam:practice:pro1.s05+pro1.s09')).toEqual([
      'pro1.s05',
      'pro1.s09',
    ]);
    expect(parseLegacyPracticeTopics('pro1.mock.exam')).toBeUndefined();

    const { service } = harness();
    const course = getCourse('pro1')!;
    const drills = course.exams.find((exam) => exam.practiceOnly)!;
    const legacy = service.submitAttempt(
      service.createAttempt({
        ...drills,
        id: 'pro1.practice.exam:practice:pro1.s09',
        title: 'PRO1 Java practice (topic practice)',
        version: 1,
        practiceOnly: undefined,
        pages: [
          {
            id: 'pro1.practice.s09',
            title: '09 · Exceptions',
            questionIds: ['pro1.s09.unchecked', 'pro1.s09.specific-first', 'pro1.s09.propagation'],
          },
        ],
      }),
    );
    const retry = service.retryAttempt(legacy, { fresh: true });
    expect(retry.examSnapshot?.draw).toEqual({ kind: 'drill', topicIds: ['pro1.s09'], size: 10 });
    const drawn = resolveExamQuestions(retry.examSnapshot!, course.questionBanks, course.generators);
    expect(drawn.length).toBeGreaterThan(0);
    drawn.forEach((question) => expect(question.topics).toContain('pro1.s09'));
    expect(service.retryAttempt(legacy).examSnapshot).toEqual(legacy.examSnapshot);
  });

  it('never draws retired questions', () => {
    const retired = { ...registration, questionBanks: [{ ...registration.questionBanks[0], questions: questions.map((q, i) => (i < 10 ? { ...q, retired: true } : q)) }] };
    const service = createAttemptService({
      getRegistration: () => retired,
      store: createMemoryAttemptStore(),
      newSeed: () => 'r1',
    });
    const drill = createDrill(retired, [`${COURSE}.t1`, `${COURSE}.t2`], undefined, 20);
    expect(ids(service.createAttempt(drill).examSnapshot)).toHaveLength(10);
  });
});
