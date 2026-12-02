import { describe, expect, it } from 'vitest';
import { resolveExamQuestions } from '../../src/core/exams/exam-selection';
import { selectTopicPractice } from '../../src/core/exams/topic-practice';
import { gradeExam } from '../../src/core/grading/grader';
import { getCourse } from '../../src/domain/course-registry';
import { validateImport } from '../../src/domain/validate-import';
import { pro1CourseBundle } from '../../src/data/pro1/course';
import { createAttemptService } from '../../src/core/attempts/attempt-service';
import { createMemoryAttemptStore } from '../../src/core/attempts/storage';
import { buildCorrectAnswer } from './helpers/reference-grader';

function registeredPro1() {
  const course = getCourse('pro1');
  if (!course) throw new Error('PRO1 must be a validated built-in course');
  return course;
}

describe('built-in PRO1 assessments', () => {
  it('offers a 40-question Java mock focused on sessions 5–14', () => {
    const course = registeredPro1();
    const mocks = course.exams.filter((exam) => !exam.practiceOnly);
    expect(mocks).toHaveLength(1);
    const mock = mocks[0];
    const questions = resolveExamQuestions(mock, course.questionBanks);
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
      ),
    ).toHaveLength(34);
    expect(
      questions.some(({ topics }) => topics.some((topic) => /lambda|stream/.test(topic))),
    ).toBe(false);
    expect(new Set(questions.map(({ type }) => type))).toEqual(
      new Set(['single-select', 'code-completion', 'matrix', 'categorisation']),
    );
    expect(
      questions.every(
        ({ provenance, explanation }) =>
          provenance.source === 'generated' && provenance.sourceRefs?.length && explanation,
      ),
    ).toBe(true);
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

  it('integrates three UML case pages while keeping earlier mock questions available', () => {
    const course = registeredPro1();
    const mock = course.exams.find(({ id }) => id === 'pro1.mock.exam')!;
    expect(mock.version).toBe(3);
    expect(mock.pages.slice(-3).map((page) => page.id)).toEqual([
      'pro1.mock.greenhouse',
      'pro1.mock.museum',
      'pro1.mock.bike-hire',
    ]);
    for (const page of mock.pages.slice(-3)) {
      expect(page.materials?.map(({ type }) => type)).toEqual(['uml']);
      expect(page.questionIds).toHaveLength(4);
    }
    const activeIds = mock.pages.flatMap(({ questionIds }) => questionIds);
    expect(activeIds).not.toContain('pro1.s12.one-many');
    expect(
      course.questionBanks
        .flatMap(({ questions }) => questions)
        .find(({ id }) => id === 'pro1.s12.one-many')?.material?.type,
    ).toBe('uml');
  });

  it('can still resume, submit and retry an earlier PRO1 mock snapshot', () => {
    const course = registeredPro1();
    const mock = course.exams.find(({ id }) => id === 'pro1.mock.exam')!;
    const storage = createMemoryAttemptStore();
    const service = createAttemptService({ store: storage, getRegistration: getCourse });
    const legacy = service.createAttempt({
      ...mock,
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

  it('rejects a UML edge pointing to a class missing from the diagram', () => {
    const bundle = structuredClone(pro1CourseBundle);
    const diagram = bundle.exams[0].pages[9].materials?.[0];
    if (diagram?.type !== 'uml') throw new Error('Missing greenhouse UML material');
    diagram.relations[0].to = 'NoSuchClass';
    const report = validateImport(bundle);
    expect(report.valid).toBe(false);
    expect(report.errors).toContainEqual(
      expect.objectContaining({
        path: 'exams.0.pages.9.materials.0.relations.0',
        code: 'unknown-reference',
      }),
    );
  });
});
