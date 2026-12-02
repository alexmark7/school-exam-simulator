import type { Exam, ExamPage, Material, Question, QuestionBank } from '../../domain/types';
import { applyOrder, buildGenerated, type GeneratorMap } from './generators';

/**
 * Resolving the questions an exam references.
 *
 * An `Exam` stores stable question IDs only, so every consumer that needs the
 * question content - grading, topic practice, review - resolves the IDs
 * against the course's question banks. Resolution is strict: unknown or
 * duplicated IDs are data errors the course validator already rejects, so
 * they throw instead of being silently skipped.
 */

/** Where `questionsById` finds questions: an array, an ID-keyed record, or question banks. */
export type QuestionSourceLike =
  readonly Question[] | Readonly<Record<string, Question>> | readonly QuestionBank[];

/** All unique question IDs an exam references, in page order. */
export function examQuestionIds(exam: Exam): string[] {
  const ids: string[] = [];
  const seen = new Set<string>();
  exam.pages.forEach((page) => {
    page.questionIds.forEach((questionId) => {
      if (seen.has(questionId)) {
        throw new Error(`Exam ${exam.id} references question ${questionId} more than once.`);
      }
      seen.add(questionId);
      ids.push(questionId);
    });
  });
  return ids;
}

/** Indexes questions by ID. Throws on duplicated IDs across the source. */
export function questionsById(source: QuestionSourceLike): Map<string, Question> {
  const map = new Map<string, Question>();
  const add = (id: string, question: Question) => {
    if (map.has(id)) {
      throw new Error(
        `Question ${id} appears in more than one bank; IDs must be unique per course.`,
      );
    }
    map.set(id, question);
  };
  if (Array.isArray(source)) {
    const looksLikeBank = (source as readonly unknown[]).some(
      (value) =>
        typeof value === 'object' &&
        value !== null &&
        'questions' in (value as Record<string, unknown>),
    );
    if (looksLikeBank) {
      (source as readonly QuestionBank[]).forEach((bank) => {
        bank.questions.forEach((question) => add(question.id, question));
      });
    } else {
      (source as readonly Question[]).forEach((question) => add(question.id, question));
    }
    return map;
  }
  Object.entries(source as Readonly<Record<string, Question>>).forEach(([id, question]) => {
    add(id, question);
  });
  return map;
}

/**
 * The exam's questions in page order, with any stored option order applied.
 * Generated instances are rebuilt from `exam.generated`. Throws listing every
 * unresolvable ID.
 */
export function resolveExamQuestions(
  exam: Exam,
  source: QuestionSourceLike,
  generators?: GeneratorMap,
): Question[] {
  const byId = questionsById(source);
  if (exam.generated?.length) {
    if (!generators) {
      throw new Error(`Exam ${exam.id} has generated questions; pass the course's generators.`);
    }
    exam.generated.forEach((ref) => {
      buildGenerated(ref, generators).questions.forEach((question) => byId.set(question.id, question));
    });
  }
  const ids = examQuestionIds(exam);
  const missing = ids.filter((id) => !byId.has(id));
  if (missing.length > 0) {
    throw new Error(
      `Exam ${exam.id} references unknown questions: ${missing.join(', ')}. Provide the course's question banks.`,
    );
  }
  return ids.map((id) => applyOrder(byId.get(id) as Question, exam.order?.[id]));
}

/**
 * The exam's pages with each generated instance's materials (a case diagram,
 * a page's code) after the page's own. Snapshots store only the generator
 * reference, so the materials are rebuilt here rather than kept per attempt.
 */
export function resolveExamPages(exam: Exam, generators?: GeneratorMap): ExamPage[] {
  if (!exam.generated?.length || !generators) return exam.pages;
  const extra = new Map<number, Material[]>();
  exam.generated.forEach((ref) => {
    const instance = buildGenerated(ref, generators);
    const firstId = instance.questions[0]?.id;
    const pageIndex = exam.pages.findIndex((page) => page.questionIds.includes(firstId));
    if (pageIndex < 0 || !instance.materials?.length) return;
    extra.set(pageIndex, [...(extra.get(pageIndex) ?? []), ...instance.materials]);
  });
  return exam.pages.map((page, index) => {
    const known = new Set(page.materials?.map((material) => material.id));
    const added = (extra.get(index) ?? []).filter((material) => !known.has(material.id));
    return added.length > 0 ? { ...page, materials: [...(page.materials ?? []), ...added] } : page;
  });
}
