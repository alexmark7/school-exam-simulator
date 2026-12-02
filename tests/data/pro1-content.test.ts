import { describe, expect, it } from 'vitest';
import { resolveExamQuestions } from '../../src/core/exams/exam-selection';
import { selectTopicPractice } from '../../src/core/exams/topic-practice';
import { gradeExam } from '../../src/core/grading/grader';
import { getCourse } from '../../src/domain/course-registry';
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
});
