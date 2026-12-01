import { describe, expect, it } from 'vitest';
import {
  examQuestionIds,
  questionsById,
  resolveExamQuestions,
} from '../../src/core/exams/exam-selection';
import { selectTopicPractice, topicPracticeExamId } from '../../src/core/exams/topic-practice';
import { web1CourseBundle } from '../../src/data/web1/course';
import { web1ReconstructedBank } from '../../src/data/web1/reconstructed-exam';
import { gradeExam } from '../../src/core/grading/grader';
import { buildCorrectAnswer } from '../data/helpers/reference-grader';
import type { AnswerValue, Exam, Question } from '../../src/domain/types';

const reconstructedExam = (): Exam => {
  const exam = web1CourseBundle.exams.find((entry) => entry.id === 'web1.reconstructed.exam');
  if (!exam) throw new Error('WEB1 reconstructed exam missing');
  return exam;
};

describe('exam selection: resolving questions', () => {
  it('lists every unique question ID in page order', () => {
    const ids = examQuestionIds(reconstructedExam());
    expect(ids).toHaveLength(40);
    expect(ids[0]).toBe('web1.p01.q01');
    expect(ids[ids.length - 1]).toBe('web1.p12.q05');
    expect(new Set(ids).size).toBe(40);
  });

  it('resolves the exam questions from the course banks', () => {
    const questions = resolveExamQuestions(reconstructedExam(), web1CourseBundle.questionBanks);
    expect(questions).toHaveLength(40);
    expect(questions.map((question) => question.id)).toEqual(examQuestionIds(reconstructedExam()));
  });

  it('throws listing every unresolvable question ID', () => {
    expect(() =>
      resolveExamQuestions(reconstructedExam(), web1ReconstructedBank.questions.slice(0, 10)),
    ).toThrow('web1.p03.q01');
  });

  it('throws on duplicate question IDs across banks', () => {
    expect(() =>
      questionsById([...web1ReconstructedBank.questions, web1ReconstructedBank.questions[0]]),
    ).toThrow('more than one bank');
  });

  it('throws on duplicated question IDs across exam pages', () => {
    const duplicated: Exam = {
      ...reconstructedExam(),
      pages: [
        ...reconstructedExam().pages,
        { ...reconstructedExam().pages[0], id: 'duplicate-page', questionIds: ['web1.p01.q01'] },
      ],
    };
    expect(() => examQuestionIds(duplicated)).toThrow('more than once');
  });

  it('accepts an ID-keyed record as the source', () => {
    const record: Record<string, Question> = {};
    web1ReconstructedBank.questions.forEach((question) => {
      record[question.id] = question;
    });
    expect(resolveExamQuestions(reconstructedExam(), record)).toHaveLength(40);
  });
});

describe('exam selection: topic practice', () => {
  const TOPICS = ['web1.html-fundamentals', 'web1.css-grid'];

  it('keeps only the questions of the requested course topics', () => {
    const practice = selectTopicPractice(
      reconstructedExam(),
      TOPICS,
      web1ReconstructedBank.questions,
    );
    const included = practice.pages.flatMap((page) => page.questionIds);
    expect(included).toHaveLength(10);
    included.forEach((questionId) => {
      const question = web1ReconstructedBank.questions.find((entry) => entry.id === questionId);
      expect(question?.topics.some((topicId) => TOPICS.includes(topicId))).toBe(true);
    });
    // Only pages 1 (HTML fundamentals) and 4 (CSS Grid) survive.
    expect(practice.pages.map((page) => page.id)).toEqual([
      'web1.reconstructed.page-01',
      'web1.reconstructed.page-04',
    ]);
  });

  it('keeps the shared page materials of the surviving pages', () => {
    const practice = selectTopicPractice(
      reconstructedExam(),
      TOPICS,
      web1ReconstructedBank.questions,
    );
    const gridPage = practice.pages.find((page) => page.id === 'web1.reconstructed.page-04');
    expect(gridPage?.materials).toHaveLength(1);
    expect(gridPage?.materials?.[0]).toMatchObject({ id: 'web1.p04.mat.html', type: 'code' });
  });

  it('preserves the course, blueprint, and version of the source exam', () => {
    const source = reconstructedExam();
    const practice = selectTopicPractice(source, TOPICS, web1ReconstructedBank.questions);
    expect(practice.courseId).toBe(source.courseId);
    expect(practice.blueprintId).toBe(source.blueprintId);
    expect(practice.version).toBe(source.version);
    expect(practice.title).toBe(`${source.title} (topic practice)`);
  });

  it('never modifies the source exam', () => {
    const source = reconstructedExam();
    const before = structuredClone(source);
    selectTopicPractice(source, TOPICS, web1ReconstructedBank.questions);
    expect(source).toEqual(before);
  });

  it('derives a deterministic ID from the sorted topic set and dedupes the request', () => {
    const practice = selectTopicPractice(
      reconstructedExam(),
      TOPICS,
      web1ReconstructedBank.questions,
    );
    const reordered = selectTopicPractice(
      reconstructedExam(),
      ['web1.css-grid', 'web1.html-fundamentals', 'web1.css-grid'],
      web1ReconstructedBank.questions,
    );
    expect(practice.id).toBe(reordered.id);
    expect(practice.id).toBe(topicPracticeExamId('web1.reconstructed.exam', TOPICS));
    expect(reordered.pages).toEqual(practice.pages);
  });

  it('throws when the topics match no questions', () => {
    expect(() =>
      selectTopicPractice(
        reconstructedExam(),
        ['synthetic-java.variables'],
        web1ReconstructedBank.questions,
      ),
    ).toThrow('No questions in exam web1.reconstructed.exam cover the requested topics');
  });

  it('throws when no topic is requested', () => {
    expect(() =>
      selectTopicPractice(reconstructedExam(), [], web1ReconstructedBank.questions),
    ).toThrow('at least one topic');
  });

  it('throws when the exam references questions missing from the source', () => {
    expect(() =>
      selectTopicPractice(
        reconstructedExam(),
        TOPICS,
        web1ReconstructedBank.questions.slice(0, 20),
      ),
    ).toThrow('unknown questions');
  });

  it('uses the course scoring: full-credit answers earn exactly the included maxima', () => {
    const practice = selectTopicPractice(
      reconstructedExam(),
      TOPICS,
      web1ReconstructedBank.questions,
    );
    const answers: Record<string, AnswerValue> = {};
    web1ReconstructedBank.questions.forEach((question) => {
      answers[question.id] = buildCorrectAnswer(question);
    });
    const result = gradeExam(practice, answers, web1ReconstructedBank.questions);
    const expectedMax = web1ReconstructedBank.questions
      .filter((question) => question.topics.some((topicId) => TOPICS.includes(topicId)))
      .reduce((total, question) => total + question.grading.maxPoints, 0);
    expect(result.points).toBe(expectedMax);
    expect(result.maxPoints).toBe(expectedMax);
    expect(result.questionCount).toBe(10);
    // Answers to filtered-out questions are ignored, never graded.
    expect(result.ignoredAnswerIds).toHaveLength(30);
    expect(result.topicTotals.map((total) => total.topicId).sort()).toEqual([...TOPICS].sort());
  });
});
