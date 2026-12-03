import { describe, expect, it } from 'vitest';
import { resolveExamQuestions } from '../../src/core/exams/exam-selection';
import { selectTopicPractice } from '../../src/core/exams/topic-practice';
import { gradeExam, gradeQuestion } from '../../src/core/grading/grader';
import { getCourse } from '../../src/domain/course-registry';
import { validateImport } from '../../src/domain/validate-import';
import { pro1CourseBundle } from '../../src/data/pro1/course';
import { pro1PracticeVariants } from '../../src/data/pro1/practice-variants';
import { missingDanish } from '../../src/data/pools/danish';
import { createAttemptService } from '../../src/core/attempts/attempt-service';
import { createMemoryAttemptStore } from '../../src/core/attempts/storage';
import { buildCorrectAnswer } from './helpers/reference-grader';

function registeredPro1() {
  const course = getCourse('pro1');
  if (!course) throw new Error('PRO1 must be a validated built-in course');
  return course;
}

describe('built-in PRO1 assessments', () => {
  it('keeps Danish feedback and labels on earlier practice questions', () => {
    const bank = registeredPro1().questionBanks.flatMap(({ questions }) => questions);
    for (const { variants } of pro1PracticeVariants) {
      for (const { questions } of variants) {
        for (const { id } of questions) {
          const question = bank.find((entry) => entry.id === id);
          expect(question, id).toBeDefined();
          expect(missingDanish(question!), id).toEqual([]);
        }
      }
    }
  });

  it('offers a 40-question Java mock focused on sessions 5–14', () => {
    const course = registeredPro1();
    const mocks = course.exams.filter((exam) => !exam.practiceOnly);
    expect(mocks).toHaveLength(1);
    const service = createAttemptService({ store: createMemoryAttemptStore(), getRegistration: getCourse });
    const mock = service.createAttempt(mocks[0]).examSnapshot!;
    const questions = resolveExamQuestions(mock, course.questionBanks, course.generators);
    expect(new Set(questions.map(({ id }) => id)).size).toBe(40);
    expect(questions).toHaveLength(40);
    const answers = Object.fromEntries(
      questions.map((question) => [question.id, buildCorrectAnswer(question)]),
    );
    expect(gradeExam(mock, answers, questions)).toMatchObject({
      points: 40,
      maxPoints: 40,
      correctCount: 40,
    });
    expect(
      questions.filter(({ topics }) =>
        topics.some((topic) => /^pro1\.s(0[5-9]|1[0-4])$/.test(topic)),
      ).length,
    ).toBeGreaterThanOrEqual(34);
    expect(
      questions.some(({ topics }) => topics.some((topic) => /lambda|stream/.test(topic))),
    ).toBe(false);
    expect(new Set(questions.map(({ type }) => type)).size).toBeGreaterThanOrEqual(4);
    expect(questions.every(({ provenance, explanation }) => provenance.sourceRefs?.length && explanation)).toBe(true);
  });

  it('gives every listed topic its own untimed practice questions separate from the mock', () => {
    const course = registeredPro1();
    const practice = course.exams.find((exam) => exam.practiceOnly);
    if (!practice) throw new Error('PRO1 needs a topic practice source');
    expect(
      course.blueprints.find(({ id }) => id === practice.blueprintId)?.durationMinutes,
    ).toBeUndefined();
    const mockIds = new Set(
      course.exams
        .filter((exam) => !exam.practiceOnly)
        .flatMap((exam) => exam.pages.flatMap((page) => page.questionIds)),
    );
    for (const topic of course.topics) {
      const drill = selectTopicPractice(practice, [topic.id], course.questionBanks);
      const questions = resolveExamQuestions(drill, course.questionBanks);
      expect(questions.length).toBeGreaterThanOrEqual(2);
      expect(questions.every(({ id }) => !mockIds.has(id))).toBe(true);
      expect(drill.pages.every(({ materials }) => materials?.length)).toBe(true);
    }
    expect(course.topics.map(({ id }) => id)).toEqual(
      expect.arrayContaining(['pro1.streams', 'pro1.lambdas']),
    );
  });

  it('draws its three UML cases from generators while keeping earlier mock questions available', () => {
    const course = registeredPro1();
    const mock = course.exams.find(({ id }) => id === 'pro1.mock.exam')!;
    expect(mock.version).toBe(4);
    expect(mock.draw).toEqual({ kind: 'blueprint', blueprintId: 'pro1.mock.draw' });
    const cases = [...course.generators!.values()].filter(({ typeKey }) => typeKey === 'case');
    expect(cases.map(({ id }) => id)).toEqual(
      expect.arrayContaining(['pro1.case.greenhouse@1', 'pro1.case.museum@1', 'pro1.case.bike-hire@1']),
    );
    for (const generator of cases) {
      const instance = generator.build('seed', `${generator.id}~seed`);
      expect(instance.materials?.map(({ type }) => type)).toEqual(['uml']);
      expect(instance.questions).toHaveLength(4);
      expect(instance.title).toMatch(/ \/ /);
    }
    const bank = course.questionBanks.flatMap(({ questions }) => questions);
    expect(bank.find(({ id }) => id === 'pro1.s13.greenhouse-diagram')?.retired).toBe(true);
    expect(bank.find(({ id }) => id === 'pro1.s12.one-many')?.material?.type).toBe('uml');
  });

  it('can still resume, submit and retry an earlier PRO1 mock snapshot', () => {
    const course = registeredPro1();
    const mock = course.exams.find(({ id }) => id === 'pro1.mock.exam')!;
    const storage = createMemoryAttemptStore();
    const service = createAttemptService({ store: storage, getRegistration: getCourse });
    const legacy = service.createAttempt({
      ...mock,
      draw: undefined,
      version: 1,
      pages: [
        {
          id: 'pro1.mock.s12',
          title: '12 · Relationships and multiplicity',
          questionIds: ['pro1.s12.one-many', 'pro1.s12.multiple', 'pro1.s12.optional'],
        },
      ],
    });
    service.saveAttempt({ ...legacy, answers: { 'pro1.s12.one-many': 'option-1' } });
    const reloaded = createAttemptService({ store: storage, getRegistration: getCourse });
    const restored = reloaded.restoreAttempt(course.id).attempt!;
    const submitted = reloaded.submitAttempt(restored);
    expect(submitted.result).toMatchObject({ points: 1, maxPoints: 3 });
    expect(reloaded.retryAttempt(submitted).examSnapshot).toEqual(legacy.examSnapshot);
  });

  it('accepts a parenthesized predicate and prefix increment in new case loops only', () => {
    const course = registeredPro1();
    const loop = 'for (Exhibit item : items) { if ((item.needsInspection())) ++result; }';
    const current = course.generators?.get('pro1.case.museum@2');
    const shipped = course.generators?.get('pro1.case.museum@1');
    expect(current).toBeDefined();
    expect(shipped).toBeDefined();
    expect(gradeQuestion(current!.build('seed', 'current').questions[3], { loop }).correct).toBe(true);
    expect(gradeQuestion(shipped!.build('seed', 'shipped').questions[3], { loop }).correct).toBe(false);

    const mock = course.exams.find(({ id }) => id === 'pro1.mock.exam')!;
    const service = createAttemptService({ store: createMemoryAttemptStore(), getRegistration: getCourse });
    const refs = service.createAttempt(mock).examSnapshot!.generated!.filter(({ generatorId }) =>
      generatorId.startsWith('pro1.case.'),
    );
    expect(refs).toHaveLength(3);
    expect(refs.every(({ generatorId }) => generatorId.endsWith('@2'))).toBe(true);
  });

  it('rejects a UML edge pointing to a class missing from the diagram', () => {
    const bundle = structuredClone(pro1CourseBundle);
    const greenhouse = registeredPro1().generators!.get('pro1.case.greenhouse@1')!;
    const [diagram] = structuredClone(greenhouse.build('seed', 'pro1.case.greenhouse@1~seed').materials!);
    if (diagram?.type !== 'uml') throw new Error('Missing greenhouse UML material');
    bundle.exams[0].pages[0].materials = [diagram];
    expect(validateImport(bundle).valid).toBe(true);
    diagram.relations[0].to = 'NoSuchClass';
    const report = validateImport(bundle);
    expect(report.valid).toBe(false);
    expect(report.errors).toContainEqual(
      expect.objectContaining({
        path: 'exams.0.pages.0.materials.0.relations.0',
        code: 'unknown-reference',
      }),
    );
  });
});
