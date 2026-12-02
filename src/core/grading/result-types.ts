import type { GradingMode, JsonValue, Provenance, Question } from '../../domain/types';

/**
 * Result summaries produced by the production graders.
 *
 * Everything here is JSON-shaped on purpose: `submitAttempt` stores the exam
 * result on the attempt (`Attempt.result` is a `JsonValue`), so results must
 * survive a `JSON.stringify`/`JSON.parse` round trip unchanged. The attempt
 * service tests assert that round trip. No field here references React, the
 * DOM, or a course ID; grading never branches on course identity.
 */

/** Per-row detail for matrix questions graded with the `per-row` mode. */
export interface MatrixRowGrade {
  rowId: string;
  /** False when the row is marked `graded: false`; such rows never earn or reduce points. */
  graded: boolean;
  answered: boolean;
  correct: boolean;
  points: number;
  maxPoints: number;
  expected?: string;
  submitted?: string | null;
}

/** Per-assignment detail for the keyed modes (matching, categorisation, code slots, annotation, visual completion). */
export interface KeyedAssignmentGrade {
  keyId: string;
  answered: boolean;
  correct: boolean;
  /** The value accepted for this key under the answer key the submission was scored against. */
  expected: string;
  submitted?: string | null;
}

/** One graded question. */
export interface QuestionGradeResult {
  questionId: string;
  type: Question['type'];
  mode: GradingMode;
  topics: string[];
  provenance: Provenance;
  /** False when nothing usable was submitted (null, blank, empty array/record). */
  answered: boolean;
  /** True only when the submission earned the full maximum. Ungraded questions are never wrong. */
  correct: boolean;
  points: number;
  maxPoints: number;
  /** The accepted answer keys: the primary expected value plus any accepted alternatives. */
  acceptedAnswers: JsonValue[];
  /** Label-resolved descriptions of `acceptedAnswers`, for review UIs. */
  acceptedDescriptions: string[];
  /** Label-resolved description of what was submitted. Undefined when unanswered. */
  submittedDescription?: string;
  explanation?: string;
  /** Grading note for review UIs, e.g. why partial credit or zero credit was awarded. */
  note?: string;
  /** Present for matrix questions. */
  rows?: MatrixRowGrade[];
  /** Present for the keyed record modes. */
  assignments?: KeyedAssignmentGrade[];
}

/**
 * The per-question score kept on a stored attempt. Review detail (accepted
 * answers, rows, explanations) is rebuilt by regrading the question against
 * the stored answer; shipped question meaning is frozen by fingerprint, so the
 * rebuilt detail matches the score.
 */
export type StoredQuestionScore = Pick<
  QuestionGradeResult,
  'questionId' | 'answered' | 'correct' | 'points' | 'maxPoints'
>;

/** Points accumulated per topic. A question with several topics counts toward each of them. */
export interface TopicTotal {
  topicId: string;
  points: number;
  maxPoints: number;
  correctCount: number;
  unansweredCount: number;
  questionCount: number;
}

/** Whole-exam summary. Deliberately carries no course ID. */
export interface ExamGradeResult {
  examId: string;
  examVersion?: number;
  points: number;
  maxPoints: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  questionCount: number;
  questionResults: QuestionGradeResult[];
  topicTotals: TopicTotal[];
  /** Answer keys that do not belong to any exam question (stale UI state), reported, never graded. */
  ignoredAnswerIds: string[];
}

/** The exam result as stored on a submitted attempt. */
export interface StoredExamResult extends Omit<ExamGradeResult, 'questionResults'> {
  questionResults: StoredQuestionScore[];
}
