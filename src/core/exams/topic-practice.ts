import type { Exam, Question } from '../../domain/types';
import { questionsById, type QuestionSourceLike } from './exam-selection';

/**
 * Topic practice exams.
 *
 * `selectTopicPractice` derives a new exam from a source exam by keeping only
 * the questions that belong to the requested topics. It is a pure function:
 * the source exam is never modified, kept pages keep their shared materials,
 * and the derived exam keeps the source's course, blueprint, and version -
 * so a practice attempt runs under that course's blueprint and scores with
 * the same per-question points as the full exam. Question IDs stay stable, so
 * answers and review remain keyed exactly like the source exam.
 */

const PRACTICE_TITLE_SUFFIX = ' (topic practice)';

/** Deterministic practice exam ID for one source exam and one set of topics. */
export function topicPracticeExamId(examId: string, topicIds: readonly string[]): string {
  return `${examId}:practice:${[...topicIds].sort().join('+')}`;
}

/**
 * Builds the topic practice exam. Throws when no topic is requested, when the
 * exam references questions missing from `questions`, or when the requested
 * topics match no questions (an empty exam would be invalid).
 */
export function selectTopicPractice(
  exam: Exam,
  topicIds: readonly string[],
  questions: QuestionSourceLike,
): Exam {
  const requested: string[] = [];
  topicIds.forEach((topicId) => {
    if (typeof topicId === 'string' && topicId.trim().length > 0 && !requested.includes(topicId)) {
      requested.push(topicId);
    }
  });
  if (requested.length === 0) {
    throw new Error('Topic practice requires at least one topic ID.');
  }
  const requestedSet = new Set(requested);
  const byId = questionsById(questions);

  const missing = exam.pages.flatMap((page) => page.questionIds).filter((id) => !byId.has(id));
  if (missing.length > 0) {
    throw new Error(
      `Exam ${exam.id} references unknown questions: ${missing.join(', ')}. Provide the course's question banks.`,
    );
  }

  const pages = exam.pages
    .map((page) => ({
      ...page,
      questionIds: page.questionIds.filter((questionId) => {
        const question = byId.get(questionId) as Question;
        return question.topics.some((topicId) => requestedSet.has(topicId));
      }),
    }))
    .filter((page) => page.questionIds.length > 0);

  if (pages.length === 0) {
    throw new Error(
      `No questions in exam ${exam.id} cover the requested topics: ${requested.join(', ')}.`,
    );
  }

  return {
    id: topicPracticeExamId(exam.id, requested),
    courseId: exam.courseId,
    blueprintId: exam.blueprintId,
    title: `${exam.title}${PRACTICE_TITLE_SUFFIX}`,
    version: exam.version,
    pages,
  };
}
