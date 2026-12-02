import type { Exam, GradingMode, ImportBundle, Material, Question, Topic } from './types';
import type { QuestionType } from './question-types';
import { importBundleSchema } from './schema';
import { invalidOrderKeys, isGeneratedQuestionId } from './question-order';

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

type CourseOwners = Map<string, Set<string>>;

const GRADING_MODES_BY_QUESTION_TYPE: Record<QuestionType, readonly GradingMode[]> = {
  'single-select': ['exact', 'any'],
  'multi-select': ['exact', 'all', 'any'],
  matrix: ['per-row'],
  matching: ['matching'],
  categorisation: ['categorisation'],
  'code-completion': ['code-slots'],
  'code-annotation': ['annotation'],
  'visual-choice': ['visual-choice', 'exact'],
  'visual-completion': ['visual-completion'],
};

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

function addStringDuplicateChecks(
  values: string[] | undefined,
  collection: string,
  errors: ValidationIssue[],
): Set<string> {
  const ids = new Set<string>();
  values?.forEach((value, index) => {
    if (ids.has(value)) {
      errors.push(issue(`${collection}.${index}`, `Duplicate ID ${value}`, 'duplicate-id'));
    }
    ids.add(value);
  });
  return ids;
}

function addRecordIdChecks(
  values: Array<Record<string, unknown>> | undefined,
  collection: string,
  errors: ValidationIssue[],
): void {
  const ids = new Set<string>();
  values?.forEach((value, index) => {
    const id = value.id;
    if (typeof id !== 'string') return;
    if (ids.has(id)) {
      errors.push(issue(`${collection}.${index}.id`, `Duplicate ID ${id}`, 'duplicate-id'));
    }
    ids.add(id);
  });
}

function addTopicOwnershipCheck(
  topic: Topic,
  path: string,
  courseId: string,
  errors: ValidationIssue[],
): void {
  if (topic.courseId !== undefined && topic.courseId !== courseId) {
    errors.push(issue(path, `Topic must belong to course ${courseId}`, 'course-ownership'));
  }
}

function addCourseOwner(owners: CourseOwners, id: string, courseId: string): void {
  const courses = owners.get(id) ?? new Set<string>();
  courses.add(courseId);
  owners.set(id, courses);
}

function addMaterialChecks(
  material: Material,
  materialPath: string,
  errors: ValidationIssue[],
): void {
  if (material.type === 'table') {
    addDuplicateChecks(material.rows, `${materialPath}.rows`, errors);
  } else if (material.type === 'diagram') {
    addRecordIdChecks(material.nodes, `${materialPath}.nodes`, errors);
    addRecordIdChecks(material.edges, `${materialPath}.edges`, errors);
  } else if (material.type === 'uml') {
    const classes = addDuplicateChecks(
      material.classes.map(({ name }) => ({ id: name })),
      `${materialPath}.classes`,
      errors,
    );
    material.relations.forEach(({ from, to }, index) => {
      if (!classes.has(from) || !classes.has(to) || from === to) {
        errors.push(issue(`${materialPath}.relations.${index}`, 'A UML link needs two distinct classes from the diagram', 'unknown-reference'));
      }
    });
  } else if (material.type === 'browser-preview') {
    addRecordIdChecks(material.tiles, `${materialPath}.tiles`, errors);
  }
}

function addMaterialCollectionChecks(
  materials: Material[] | undefined,
  collection: string,
  errors: ValidationIssue[],
): void {
  if (!materials) return;
  addDuplicateChecks(materials, collection, errors);
  materials.forEach((material, index) => addMaterialChecks(material, `${collection}.${index}`, errors));
}

function addQuestionReferenceCheck(
  questionId: string,
  path: string,
  courseId: string,
  questionOwners: CourseOwners,
  errors: ValidationIssue[],
): void {
  const owners = questionOwners.get(questionId);
  if (!owners) {
    errors.push(issue(path, `Unknown question ${questionId}`, 'unknown-reference'));
  } else if (!owners.has(courseId)) {
    errors.push(issue(path, `Question must belong to course ${courseId}`, 'course-ownership'));
  }
}

function addQuestionReferencesChecks(
  questionIds: string[],
  collection: string,
  courseId: string,
  questionOwners: CourseOwners,
  errors: ValidationIssue[],
): void {
  questionIds.forEach((questionId, index) => {
    addQuestionReferenceCheck(
      questionId,
      `${collection}.${index}`,
      courseId,
      questionOwners,
      errors,
    );
  });
}

function addBlueprintReferenceCheck(
  blueprintId: string,
  path: string,
  courseId: string,
  blueprintOwners: CourseOwners,
  errors: ValidationIssue[],
): void {
  const owners = blueprintOwners.get(blueprintId);
  if (!owners) {
    errors.push(issue(path, `Unknown blueprint ${blueprintId}`, 'unknown-reference'));
  } else if (!owners.has(courseId)) {
    errors.push(issue(path, `Blueprint must belong to course ${courseId}`, 'course-ownership'));
  }
}

function addExamReferenceCheck(
  examId: string,
  path: string,
  courseId: string,
  examOwners: CourseOwners,
  errors: ValidationIssue[],
): void {
  const owners = examOwners.get(examId);
  if (!owners) {
    errors.push(issue(path, `Unknown exam ${examId}`, 'unknown-reference'));
  } else if (!owners.has(courseId)) {
    errors.push(issue(path, `Exam must belong to course ${courseId}`, 'course-ownership'));
  }
}

function addExamChecks(
  exam: Exam,
  examPath: string,
  courseId: string,
  blueprintOwners: CourseOwners,
  questionOwners: CourseOwners,
  questionsById: ReadonlyMap<string, Question>,
  errors: ValidationIssue[],
): void {
  if (exam.courseId !== courseId) {
    errors.push(issue(`${examPath}.courseId`, `Exam must belong to course ${courseId}`, 'course-ownership'));
  }
  addBlueprintReferenceCheck(
    exam.blueprintId,
    `${examPath}.blueprintId`,
    courseId,
    blueprintOwners,
    errors,
  );

  const pageIds = new Set<string>();
  exam.pages.forEach((page, pageIndex) => {
    const pagePath = `${examPath}.pages.${pageIndex}`;
    if (pageIds.has(page.id)) {
      errors.push(issue(`${pagePath}.id`, `Duplicate ID ${page.id}`, 'duplicate-id'));
    }
    pageIds.add(page.id);
    addStringDuplicateChecks(page.questionIds, `${pagePath}.questionIds`, errors);
    page.questionIds.forEach((questionId, index) => {
      if (isGeneratedQuestionId(exam, questionId)) return;
      addQuestionReferenceCheck(
        questionId,
        `${pagePath}.questionIds.${index}`,
        courseId,
        questionOwners,
        errors,
      );
    });
    addMaterialCollectionChecks(page.materials, `${pagePath}.materials`, errors);
    addStringDuplicateChecks(page.materialIds, `${pagePath}.materialIds`, errors);
  });

  Object.entries(exam.order ?? {}).forEach(([questionId, order]) => {
    if (isGeneratedQuestionId(exam, questionId)) return;
    const question = questionsById.get(questionId);
    if (!question) return;
    invalidOrderKeys(question, order).forEach((key) => {
      errors.push(
        issue(
          `${examPath}.order.${questionId}.${key}`,
          `Order for ${questionId} is not a permutation of its ${key}`,
          'invalid-order',
        ),
      );
    });
  });
}

function isUsableAnswerCandidate(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.some(isUsableAnswerCandidate);
  if (typeof value === 'object') return Object.keys(value).length > 0;
  return true;
}

function hasUsableExpectedAnswer(question: Question): boolean {
  const grading = question.grading;
  return (
    isUsableAnswerCandidate(grading.expected) ||
    (grading.acceptedAlternatives ?? []).some(isUsableAnswerCandidate)
  );
}

function addQuestionChecks(
  question: Question,
  questionPath: string,
  courseId: string,
  topicIds: Set<string>,
  errors: ValidationIssue[],
): void {
  if (question.courseId !== courseId) {
    errors.push(
      issue(
        `${questionPath}.courseId`,
        `Question must belong to course ${courseId}`,
        'course-ownership',
      ),
    );
  }
  question.topics.forEach((topicId, topicIndex) => {
    if (!topicIds.has(topicId)) {
      errors.push(
        issue(`${questionPath}.topics.${topicIndex}`, `Unknown topic ${topicId}`, 'unknown-reference'),
      );
    }
  });

  const localIds = new Set<string>();
  const checkLocalIds = (values: Array<{ id: string }> | undefined, name: string) => {
    values?.forEach((value, valueIndex) => {
      if (localIds.has(value.id)) {
        errors.push(
          issue(`${questionPath}.${name}.${valueIndex}.id`, `Duplicate ID ${value.id}`, 'duplicate-id'),
        );
      }
      localIds.add(value.id);
    });
  };
  if ('options' in question) checkLocalIds(question.options, 'options');
  if ('rows' in question) checkLocalIds(question.rows, 'rows');
  if ('columns' in question) {
    addStringDuplicateChecks(question.columns, `${questionPath}.columns`, errors);
  }
  if ('fragments' in question) checkLocalIds(question.fragments, 'fragments');
  if ('targets' in question) checkLocalIds(question.targets, 'targets');
  if ('tiles' in question) checkLocalIds(question.tiles, 'tiles');
  if ('categories' in question) checkLocalIds(question.categories, 'categories');
  if ('slots' in question) checkLocalIds(question.slots, 'slots');
  if ('tokens' in question) checkLocalIds(question.tokens, 'tokens');
  if ('annotations' in question) checkLocalIds(question.annotations, 'annotations');
  if ('choices' in question) checkLocalIds(question.choices, 'choices');
  if ('cells' in question) checkLocalIds(question.cells, 'cells');
  if (question.type === 'visual-choice') {
    const layoutCellIds = new Set<string>();
    const checkLayoutCell = (cells: Array<{ id: string }> | undefined, collection: string) => {
      cells?.forEach((cell, cellIndex) => {
        const cellPath = `${questionPath}.${collection}.${cellIndex}.id`;
        if (layoutCellIds.has(cell.id)) {
          errors.push(issue(cellPath, `Duplicate ID ${cell.id}`, 'duplicate-id'));
        }
        layoutCellIds.add(cell.id);
      });
    };
    question.choices.forEach((choice, choiceIndex) => {
      checkLayoutCell(choice.layout, `choices.${choiceIndex}.layout`);
    });
    checkLayoutCell(question.layout, 'layout');
  }

  if (question.material) addMaterialChecks(question.material, `${questionPath}.material`, errors);
  addMaterialCollectionChecks(question.materials, `${questionPath}.materials`, errors);

  if (question.grading.mode !== 'ungraded') {
    const allowedModes = GRADING_MODES_BY_QUESTION_TYPE[question.type];
    if (!allowedModes.includes(question.grading.mode)) {
      errors.push(
        issue(
          `${questionPath}.grading.mode`,
          `Grading mode ${question.grading.mode} does not match question type ${question.type}`,
          'grading-mode-mismatch',
        ),
      );
    }
    if (!hasUsableExpectedAnswer(question)) {
      errors.push(
        issue(
          `${questionPath}.grading`,
          'Graded questions need an expected answer or accepted alternatives',
          'missing-expected-answer',
        ),
      );
    }
  }
}

function validateSemanticRules(bundle: ImportBundle): ValidationIssue[] {
  const errors: ValidationIssue[] = [];
  const courseId = bundle.course.id;
  const topicIds = addDuplicateChecks(bundle.course.topics, 'course.topics', errors);
  bundle.course.topics.forEach((topic, index) => {
    addTopicOwnershipCheck(topic, `course.topics.${index}.courseId`, courseId, errors);
  });
  addStringDuplicateChecks(bundle.course.blueprintIds, 'course.blueprintIds', errors);
  addStringDuplicateChecks(bundle.course.examIds, 'course.examIds', errors);

  const blueprintIds = addDuplicateChecks(bundle.blueprints, 'blueprints', errors);
  const blueprintOwners: CourseOwners = new Map();
  bundle.blueprints.forEach((blueprint, index) => {
    if (blueprint.courseId !== courseId) {
      errors.push(
        issue(
          `blueprints.${index}.courseId`,
          `Blueprint must belong to course ${courseId}`,
          'course-ownership',
        ),
      );
    }
    addCourseOwner(blueprintOwners, blueprint.id, blueprint.courseId);
  });

  addDuplicateChecks(bundle.questionBanks, 'questionBanks', errors);
  const questionIds = new Set<string>();
  const questionsById = new Map<string, Question>();
  const questionOwners: CourseOwners = new Map();
  bundle.questionBanks.forEach((bank, bankIndex) => {
    if (bank.courseId !== courseId) {
      errors.push(
        issue(
          `questionBanks.${bankIndex}.courseId`,
          `Question bank must belong to course ${courseId}`,
          'course-ownership',
        ),
      );
    }
    bank.questions.forEach((question, questionIndex) => {
      const questionPath = `questionBanks.${bankIndex}.questions.${questionIndex}`;
      if (questionIds.has(question.id)) {
        errors.push(issue(`${questionPath}.id`, `Duplicate ID ${question.id}`, 'duplicate-id'));
      }
      questionIds.add(question.id);
      questionsById.set(question.id, question);
      addCourseOwner(questionOwners, question.id, question.courseId);
      addQuestionChecks(question, questionPath, courseId, topicIds, errors);
    });
  });

  bundle.course.blueprintIds.forEach((id, index) => {
    if (!blueprintIds.has(id)) {
      errors.push(issue(`course.blueprintIds.${index}`, `Unknown blueprint ${id}`, 'unknown-reference'));
    }
  });

  addDuplicateChecks(bundle.exams, 'exams', errors);
  const examOwners: CourseOwners = new Map();
  bundle.exams.forEach((exam) => {
    addCourseOwner(examOwners, exam.id, exam.courseId);
  });
  bundle.course.examIds?.forEach((id, index) => {
    const owners = examOwners.get(id);
    if (!owners) {
      errors.push(issue(`course.examIds.${index}`, `Unknown exam ${id}`, 'unknown-reference'));
    } else if (!owners.has(courseId)) {
      errors.push(
        issue(`course.examIds.${index}`, `Exam must belong to course ${courseId}`, 'course-ownership'),
      );
    }
  });

  bundle.blueprints.forEach((blueprint, blueprintIndex) => {
    addStringDuplicateChecks(blueprint.questionIds, `blueprints.${blueprintIndex}.questionIds`, errors);
    if (blueprint.questionIds) {
      addQuestionReferencesChecks(
        blueprint.questionIds,
        `blueprints.${blueprintIndex}.questionIds`,
        courseId,
        questionOwners,
        errors,
      );
    }
    blueprint.pageQuestionIds?.forEach((pageQuestionIds, pageIndex) => {
      const pagePath = `blueprints.${blueprintIndex}.pageQuestionIds.${pageIndex}`;
      addStringDuplicateChecks(pageQuestionIds, pagePath, errors);
      addQuestionReferencesChecks(pageQuestionIds, pagePath, courseId, questionOwners, errors);
    });
  });

  bundle.exams.forEach((exam, examIndex) => {
    addExamChecks(
      exam,
      `exams.${examIndex}`,
      courseId,
      blueprintOwners,
      questionOwners,
      questionsById,
      errors,
    );
  });

  if (bundle.attempts) {
    addDuplicateChecks(bundle.attempts, 'attempts', errors);
    bundle.attempts.forEach((attempt, attemptIndex) => {
      const attemptPath = `attempts.${attemptIndex}`;
      if (attempt.courseId !== courseId) {
        errors.push(
          issue(
            `${attemptPath}.courseId`,
            `Attempt must belong to course ${courseId}`,
            'course-ownership',
          ),
        );
      }
      addExamReferenceCheck(
        attempt.examId,
        `${attemptPath}.examId`,
        courseId,
        examOwners,
        errors,
      );
      const snapshot = attempt.examSnapshot ?? {};
      Object.keys(attempt.answers).forEach((questionId) => {
        if (isGeneratedQuestionId(snapshot, questionId)) return;
        addQuestionReferenceCheck(
          questionId,
          `${attemptPath}.answers.${questionId}`,
          courseId,
          questionOwners,
          errors,
        );
      });
      attempt.flaggedQuestionIds?.forEach((questionId, questionIndex) => {
        if (isGeneratedQuestionId(snapshot, questionId)) return;
        addQuestionReferenceCheck(
          questionId,
          `${attemptPath}.flaggedQuestionIds.${questionIndex}`,
          courseId,
          questionOwners,
          errors,
        );
      });
      if (attempt.examSnapshot) {
        addExamChecks(
          attempt.examSnapshot,
          `${attemptPath}.examSnapshot`,
          courseId,
          blueprintOwners,
          questionOwners,
          questionsById,
          errors,
        );
      }
    });
  }

  return errors;
}

export function validateImport(bundle: unknown): ValidationReport {
  const parsed = importBundleSchema.safeParse(bundle);
  if (!parsed.success) {
    return {
      valid: false,
      errors: parsed.error.issues.map((zodIssue) =>
        issue(pathFor(zodIssue.path), zodIssue.message, zodIssue.code),
      ),
      warnings: [],
    };
  }

  const data: ImportBundle = parsed.data;
  const errors = validateSemanticRules(data);
  return {
    valid: errors.length === 0,
    errors,
    warnings: [],
    ...(errors.length === 0 ? { data } : {}),
  };
}
