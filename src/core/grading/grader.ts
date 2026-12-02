import type { AnswerValue, Exam, Question } from '../../domain/types';
import {
  BUILT_IN_GRADERS,
  describeAcceptedAnswers,
  describeSubmittedAnswer,
} from './built-in-graders';
import type {
  ExamGradeResult,
  QuestionGradeResult,
  StoredExamResult,
  TopicTotal,
} from './result-types';

/**
 * The production grading engine.
 *
 * `gradeQuestion` and `gradeExam` are pure: no storage, no DOM, no React, no
 * clock, no randomness, and no branching on course identity. `ExamGradeResult`
 * deliberately carries no course ID. An `Exam` references its questions by
 * stable ID only, so `gradeExam` takes the exam's questions as a third input -
 * an array, an ID-keyed record, or (through `resolveExamQuestions` in
 * `core/exams`) the course's question banks.
 */

/** Where `gradeExam` finds the questions an exam references. */
export type QuestionSource = readonly Question[] | Readonly<Record<string, Question>>;

function toQuestionMap(questions: QuestionSource): Map<string, Question> {
  const map = new Map<string, Question>();
  if (Array.isArray(questions)) {
    questions.forEach((question) => map.set(question.id, question));
    return map;
  }
  Object.entries(questions).forEach(([id, question]) => map.set(id, question));
  return map;
}

/** Grades one question against one submitted answer. */
export function gradeQuestion(question: Question, answer: AnswerValue): QuestionGradeResult {
  const mode = question.grading.mode;
  const grade = BUILT_IN_GRADERS[mode](question, answer);
  const submittedDescription = describeSubmittedAnswer(question, answer);
  return {
    questionId: question.id,
    type: question.type,
    mode,
    topics: [...question.topics],
    provenance: question.provenance,
    answered: grade.answered,
    correct: grade.correct,
    points: grade.points,
    maxPoints: grade.maxPoints,
    acceptedAnswers: grade.acceptedAnswers,
    acceptedDescriptions: describeAcceptedAnswers(question, grade.acceptedAnswers),
    ...(submittedDescription === undefined ? {} : { submittedDescription }),
    ...(question.explanation === undefined ? {} : { explanation: question.explanation }),
    ...(grade.note === undefined ? {} : { note: grade.note }),
    ...(grade.rows === undefined ? {} : { rows: grade.rows }),
    ...(grade.assignments === undefined ? {} : { assignments: grade.assignments }),
  };
}

const sumPoints = (results: readonly QuestionGradeResult[]): number =>
  results.reduce((total, result) => total + result.points, 0);
const sumMaxPoints = (results: readonly QuestionGradeResult[]): number =>
  results.reduce((total, result) => total + result.maxPoints, 0);

function buildTopicTotals(results: readonly QuestionGradeResult[]): TopicTotal[] {
  const totals: TopicTotal[] = [];
  const byTopic = new Map<string, TopicTotal>();
  results.forEach((result) => {
    result.topics.forEach((topicId) => {
      const total = byTopic.get(topicId);
      if (total) {
        total.points += result.points;
        total.maxPoints += result.maxPoints;
        total.questionCount += 1;
        if (result.correct) total.correctCount += 1;
        if (!result.answered) total.unansweredCount += 1;
      } else {
        const created: TopicTotal = {
          topicId,
          points: result.points,
          maxPoints: result.maxPoints,
          correctCount: result.correct ? 1 : 0,
          unansweredCount: result.answered ? 0 : 1,
          questionCount: 1,
        };
        byTopic.set(topicId, created);
        totals.push(created);
      }
    });
  });
  return totals;
}

/**
 * Grades every question an exam references, in page order, and summarises the
 * outcome. Answers whose IDs the exam does not reference are reported in
 * `ignoredAnswerIds` and never graded.
 *
 * Throws when the exam references a question ID that is missing from
 * `questions`, or repeats a question ID across pages - both are data errors
 * the course validator already rejects, so they indicate programmer error.
 */
export function gradeExam(
  exam: Exam,
  answers: Readonly<Record<string, AnswerValue>>,
  questions: QuestionSource,
): ExamGradeResult {
  const questionMap = toQuestionMap(questions);
  const questionResults: QuestionGradeResult[] = [];
  const seenIds = new Set<string>();

  exam.pages.forEach((page) => {
    page.questionIds.forEach((questionId) => {
      if (seenIds.has(questionId)) {
        throw new Error(
          `Cannot grade exam ${exam.id}: question ${questionId} appears on more than one page.`,
        );
      }
      seenIds.add(questionId);
      const question = questionMap.get(questionId);
      if (!question) {
        throw new Error(
          `Cannot grade exam ${exam.id}: question ${questionId} is missing from the provided questions.`,
        );
      }
      questionResults.push(gradeQuestion(question, answers[questionId] ?? null));
    });
  });

  const ignoredAnswerIds = Object.keys(answers)
    .filter((questionId) => !seenIds.has(questionId))
    .sort();
  const correctCount = questionResults.filter((result) => result.correct).length;
  const unansweredCount = questionResults.filter((result) => !result.answered).length;
  const incorrectCount = questionResults.filter(
    (result) => !result.correct && result.answered,
  ).length;

  return {
    examId: exam.id,
    ...(exam.version === undefined ? {} : { examVersion: exam.version }),
    points: sumPoints(questionResults),
    maxPoints: sumMaxPoints(questionResults),
    correctCount,
    incorrectCount,
    unansweredCount,
    questionCount: questionResults.length,
    questionResults,
    topicTotals: buildTopicTotals(questionResults),
    ignoredAnswerIds,
  };
}

/** Drops the review detail that regrading rebuilds, keeping every score. */
export function compactExamResult(result: ExamGradeResult): StoredExamResult {
  return {
    ...result,
    questionResults: result.questionResults.map(({ questionId, answered, correct, points, maxPoints }) => ({
      questionId,
      answered,
      correct,
      points,
      maxPoints,
    })),
  };
}
