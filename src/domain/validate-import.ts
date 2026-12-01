import type { ImportBundle } from './types';
import { importBundleSchema } from './schema';

export interface ValidationIssue {
  path: string;
  message: string;
  code: string;
}

export interface ValidationReport {
  valid: boolean;
  errors: ValidationIssue[];
  warnings: ValidationIssue[];
  data?: ImportBundle;
}

function pathFor(path: PropertyKey[]): string {
  return path.length === 0 ? '$' : path.map(String).join('.');
}

function issue(path: string, message: string, code: string): ValidationIssue {
  return { path, message, code };
}

function addDuplicateChecks(
  values: Array<{ id: string }>,
  collection: string,
  errors: ValidationIssue[],
): Set<string> {
  const ids = new Set<string>();
  values.forEach((value, index) => {
    if (ids.has(value.id)) {
      errors.push(issue(`${collection}.${index}.id`, `Duplicate ID ${value.id}`, 'duplicate-id'));
    }
    ids.add(value.id);
  });
  return ids;
}

function validateSemanticRules(bundle: ImportBundle): ValidationIssue[] {
  const errors: ValidationIssue[] = [];
  const courseId = bundle.course.id;
  const topicIds = addDuplicateChecks(bundle.course.topics, 'course.topics', errors);
  const blueprintIds = addDuplicateChecks(bundle.blueprints, 'blueprints', errors);
  addDuplicateChecks(bundle.questionBanks, 'questionBanks', errors);
  const examIds = addDuplicateChecks(bundle.exams, 'exams', errors);
  const questionIds = new Set<string>();

  bundle.course.topics.forEach((topic, index) => {
    if (topic.courseId && topic.courseId !== courseId) {
      errors.push(issue(`course.topics.${index}.courseId`, `Topic must belong to course ${courseId}`, 'course-ownership'));
    }
  });

  bundle.course.blueprintIds.forEach((id, index) => {
    if (!blueprintIds.has(id)) {
      errors.push(issue(`course.blueprintIds.${index}`, `Unknown blueprint ${id}`, 'unknown-reference'));
    }
  });

  bundle.course.examIds?.forEach((id, index) => {
    if (!examIds.has(id)) {
      errors.push(issue(`course.examIds.${index}`, `Unknown exam ${id}`, 'unknown-reference'));
    }
  });

  bundle.blueprints.forEach((blueprint, index) => {
    if (blueprint.courseId !== courseId) {
      errors.push(issue(`blueprints.${index}.courseId`, `Blueprint must belong to course ${courseId}`, 'course-ownership'));
    }
  });

  bundle.questionBanks.forEach((bank, bankIndex) => {
    if (bank.courseId !== courseId) {
      errors.push(issue(`questionBanks.${bankIndex}.courseId`, `Question bank must belong to course ${courseId}`, 'course-ownership'));
    }
    bank.questions.forEach((question, questionIndex) => {
      const questionPath = `questionBanks.${bankIndex}.questions.${questionIndex}`;
      if (questionIds.has(question.id)) {
        errors.push(issue(`${questionPath}.id`, `Duplicate ID ${question.id}`, 'duplicate-id'));
      }
      questionIds.add(question.id);
      if (question.courseId !== courseId) {
        errors.push(issue(`${questionPath}.courseId`, `Question must belong to course ${courseId}`, 'course-ownership'));
      }
      question.topics.forEach((topicId, topicIndex) => {
        if (!topicIds.has(topicId)) {
          errors.push(issue(`${questionPath}.topics.${topicIndex}`, `Unknown topic ${topicId}`, 'unknown-reference'));
        }
      });
      const localIds = new Set<string>();
      const checkLocalIds = (values: Array<{ id: string }> | undefined, name: string) => {
        values?.forEach((value, valueIndex) => {
          if (localIds.has(value.id)) {
            errors.push(issue(`${questionPath}.${name}.${valueIndex}.id`, `Duplicate ID ${value.id}`, 'duplicate-id'));
          }
          localIds.add(value.id);
        });
      };
      if ('options' in question) checkLocalIds(question.options, 'options');
      if ('rows' in question) checkLocalIds(question.rows, 'rows');
      if ('columns' in question) question.columns.forEach((column) => localIds.add(column));
      if ('fragments' in question) checkLocalIds(question.fragments, 'fragments');
      if ('targets' in question) checkLocalIds(question.targets, 'targets');
      if ('tiles' in question) checkLocalIds(question.tiles, 'tiles');
      if ('categories' in question) checkLocalIds(question.categories, 'categories');
      if ('slots' in question) checkLocalIds(question.slots, 'slots');
      if ('annotations' in question) checkLocalIds(question.annotations, 'annotations');
      if ('choices' in question) checkLocalIds(question.choices, 'choices');
      if ('cells' in question) checkLocalIds(question.cells, 'cells');
    });
  });

  bundle.blueprints.forEach((blueprint, index) => {
    blueprint.questionIds?.forEach((id, questionIndex) => {
      if (!questionIds.has(id)) {
        errors.push(issue(`blueprints.${index}.questionIds.${questionIndex}`, `Unknown question ${id}`, 'unknown-reference'));
      }
    });
  });

  bundle.exams.forEach((exam, examIndex) => {
    if (exam.courseId !== courseId) {
      errors.push(issue(`exams.${examIndex}.courseId`, `Exam must belong to course ${courseId}`, 'course-ownership'));
    }
    if (!blueprintIds.has(exam.blueprintId)) {
      errors.push(issue(`exams.${examIndex}.blueprintId`, `Unknown blueprint ${exam.blueprintId}`, 'unknown-reference'));
    }
    const pageIds = new Set<string>();
    exam.pages.forEach((page, pageIndex) => {
      if (pageIds.has(page.id)) {
        errors.push(issue(`exams.${examIndex}.pages.${pageIndex}.id`, `Duplicate ID ${page.id}`, 'duplicate-id'));
      }
      pageIds.add(page.id);
      page.questionIds.forEach((questionId, questionIndex) => {
        if (!questionIds.has(questionId)) {
          errors.push(issue(`exams.${examIndex}.pages.${pageIndex}.questionIds.${questionIndex}`, `Unknown question ${questionId}`, 'unknown-reference'));
        }
      });
    });
  });

  bundle.attempts?.forEach((attempt, attemptIndex) => {
    if (attempt.courseId !== courseId) {
      errors.push(issue(`attempts.${attemptIndex}.courseId`, `Attempt must belong to course ${courseId}`, 'course-ownership'));
    }
    if (!examIds.has(attempt.examId)) {
      errors.push(issue(`attempts.${attemptIndex}.examId`, `Unknown exam ${attempt.examId}`, 'unknown-reference'));
    }
    Object.keys(attempt.answers).forEach((questionId) => {
      if (!questionIds.has(questionId)) {
        errors.push(issue(`attempts.${attemptIndex}.answers.${questionId}`, `Unknown question ${questionId}`, 'unknown-reference'));
      }
    });
    attempt.flaggedQuestionIds?.forEach((questionId, questionIndex) => {
      if (!questionIds.has(questionId)) {
        errors.push(issue(`attempts.${attemptIndex}.flaggedQuestionIds.${questionIndex}`, `Unknown question ${questionId}`, 'unknown-reference'));
      }
    });
    if (attempt.examSnapshot && attempt.examSnapshot.courseId !== courseId) {
      errors.push(issue(`attempts.${attemptIndex}.examSnapshot.courseId`, `Exam snapshot must belong to course ${courseId}`, 'course-ownership'));
    }
  });

  return errors;
}

export function validateImport(bundle: unknown): ValidationReport {
  const parsed = importBundleSchema.safeParse(bundle);
  if (!parsed.success) {
    return {
      valid: false,
      errors: parsed.error.issues.map((zodIssue) => issue(pathFor(zodIssue.path), zodIssue.message, zodIssue.code)),
      warnings: [],
    };
  }

  const data = parsed.data as unknown as ImportBundle;
  const errors = validateSemanticRules(data);
  return { valid: errors.length === 0, errors, warnings: [], ...(errors.length === 0 ? { data } : {}) };
}
