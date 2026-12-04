import { describe, expect, it } from 'vitest';
import { createAttemptService } from '../../src/core/attempts/attempt-service';
import { createMemoryAttemptStore } from '../../src/core/attempts/storage';
import { resolveExamQuestions } from '../../src/core/exams/exam-selection';
import { selectTopicPractice } from '../../src/core/exams/topic-practice';
import { gradeQuestion } from '../../src/core/grading/grader';
import { getCourse } from '../../src/domain/course-registry';

const course = getCourse('pro1')!;
const drills = course.exams.find((exam) => exam.practiceOnly)!;
const exceptionTopic = ['pro1.s09'];
const shapes = (exam: NonNullable<ReturnType<typeof selectTopicPractice>>) =>
  resolveExamQuestions(exam, course.questionBanks).map((question) => question.type);

describe('PRO1 practice variation', () => {
  it('draws fresh exception questions on New questions and keeps the submitted review', () => {
    const service = createAttemptService({
      getRegistration: getCourse,
      store: createMemoryAttemptStore(),
    });
    const initial = selectTopicPractice(drills, exceptionTopic, course.questionBanks);
    const original = service.submitAttempt(service.createAttempt(initial));
    expect(shapes(initial)).toEqual(['code-completion', 'matching', 'single-select']);
    expect(service.retryAttempt(original).examSnapshot).toEqual(initial);
    const fresh = service.retryAttempt(original, { fresh: true });
    expect(fresh.examSnapshot?.draw).toEqual({ kind: 'drill', topicIds: exceptionTopic, size: 10 });
    const drawn = resolveExamQuestions(fresh.examSnapshot!, course.questionBanks, course.generators);
    expect(new Set(drawn.map((question) => question.type)).size).toBeGreaterThan(3);
    drawn.forEach((question) => expect(question.topics).toContain('pro1.s09'));
    expect(service.getSubmittedAttempt(course.id, original.id)?.examSnapshot).toEqual(initial);
  });

  it('rotates exceptions in a combined drill without removing the other topic', () => {
    const topics = [...exceptionTopic, 'pro1.s05'];
    const first = selectTopicPractice(drills, topics, course.questionBanks);
    const second = selectTopicPractice(drills, topics, course.questionBanks, first);
    expect(second.pages.map(({ id }) => id)).toEqual([
      'pro1.practice.s05.alternate',
      'pro1.practice.s09.checked',
    ]);
  });

  it('can retry a saved exception drill from before variant metadata existed', () => {
    const service = createAttemptService({ getRegistration: getCourse, store: createMemoryAttemptStore() });
    const legacy = service.createAttempt({
      ...drills,
      id: 'pro1.practice.exam:practice:pro1.s09',
      title: 'PRO1 Java practice (topic practice)',
      version: 1,
      practiceOnly: undefined,
      pages: [{
        id: 'pro1.practice.s09',
        title: '09 · Exceptions',
        questionIds: ['pro1.s09.unchecked', 'pro1.s09.specific-first', 'pro1.s09.propagation'],
      }],
    });
    const submitted = service.submitAttempt(legacy);
    expect(service.retryAttempt(submitted).examSnapshot).toEqual(legacy.examSnapshot);
    expect(service.retryAttempt(submitted, { fresh: true }).examSnapshot?.draw).toMatchObject({
      kind: 'drill',
      topicIds: ['pro1.s09'],
    });
    expect(service.getSubmittedAttempt(course.id, submitted.id)?.examSnapshot).toEqual(legacy.examSnapshot);
  });

  it('offers typed Java and matching in an alternate set for every core topic', () => {
    for (let session = 5; session <= 14; session++) {
      const topics = [`pro1.s${String(session).padStart(2, '0')}`];
      const first = selectTopicPractice(drills, topics, course.questionBanks);
      const variant = session === 9 ? first : selectTopicPractice(drills, topics, course.questionBanks, first);
      const questions = resolveExamQuestions(variant, course.questionBanks);
      expect(questions.some((q) => q.type === 'code-completion' && q.inputMode === 'typed')).toBe(true);
      expect(questions.some((q) => q.type === 'matching')).toBe(true);
    }
  });

  it('includes an enhanced-for exercise with supplied blocks in each new UML case', () => {
    const cases = [...course.generators!.values()].filter(
      ({ id, typeKey }) => typeKey === 'case' && id.endsWith('@3'),
    );
    expect(cases.length).toBeGreaterThanOrEqual(3);
    for (const generator of cases) {
      const questions = generator.build('seed', `${generator.id}~seed`).questions;
      expect(questions[3]).toMatchObject({
        type: 'code-completion',
        language: 'java',
        slots: expect.arrayContaining([expect.objectContaining({ id: 'predicate' })]),
      });
      expect(questions[3]).not.toHaveProperty('inputMode', 'typed');
    }
    expect(course.questionBanks.flatMap(({ questions }) => questions).some(
      ({ id }) => id === 'pro1.s05.greenhouse-loop',
    )).toBe(true);
  });

  it('grades an entered Java statement without requiring the same spacing or changing string literals', () => {
    const first = selectTopicPractice(drills, exceptionTopic, course.questionBanks);
    const question = resolveExamQuestions(first, course.questionBanks)[0];
    expect(
      gradeQuestion(question, {
        validation: 'if (seats<1) {throw new IllegalArgumentException("seats");}',
      }),
    ).toMatchObject({ correct: true, points: 1 });
    expect(
      gradeQuestion(question, {
        validation: 'if (seats<1) {throw new IllegalArgumentException("sea ts");}',
      }),
    ).toMatchObject({ correct: false, points: 0 });
    expect(
      gradeQuestion(question, {
        validation: 'if (seats < = 0) throw new IllegalArgumentException("seats");',
      }),
    ).toMatchObject({ correct: false, points: 0 });
    expect(
      gradeQuestion(question, {
        validation: 'if (seats <= 0) throw new IllegalArgumentException("seats");',
      }),
    ).toMatchObject({ correct: true, points: 1 });
  });
});
