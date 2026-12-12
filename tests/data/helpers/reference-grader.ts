import type { AnswerValue, GradeResult, Question } from '../../../src/domain/types';

/**
 * Reference grader used by the WEB1 data tests.
 *
 * This is a deliberately small, ID-based oracle for proving DATA properties:
 * that answer keys are stored as stable IDs so option order never affects
 * grading, that ungraded rows never earn or reduce points, and that nesting
 * permutations are accepted. The production grading engine (partial credit,
 * unanswered handling, per-question descriptions) is owned by a later task
 * and is not duplicated here.
 */

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const sameStringSet = (a: string[], b: string[]): boolean => {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((value, index) => value === sortedB[index]);
};

const sameRecord = (a: unknown, b: unknown): boolean => {
  if (!isRecord(a) || !isRecord(b)) return false;
  const keysA = Object.keys(a).sort();
  const keysB = Object.keys(b).sort();
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key, index) => {
    if (key !== keysB[index]) return false;
    const valueA = a[key];
    const valueB = b[key];
    if (Array.isArray(valueA) && Array.isArray(valueB)) return sameStringSet(valueA, valueB);
    return valueA === valueB;
  });
};

export interface ReferenceRowGrade {
  rowId: string;
  graded: boolean;
  points: number;
  expected?: string;
  submitted?: string | string[] | null;
}

/** Builds a full-credit answer from the question's own grading rule. */
export function buildCorrectAnswer(question: Question): AnswerValue {
  const expected = question.grading.expected;
  if (question.grading.mode === 'per-row' && isRecord(expected)) {
    const answer: Record<string, string> = {};
    if ('rows' in question) {
      question.rows.forEach((row) => {
        if (row.graded === false) return;
        const rowExpected = expected[row.id];
        if (typeof rowExpected === 'string') answer[row.id] = rowExpected;
      });
    }
    return answer;
  }
  if (isRecord(expected)) {
    const answer: Record<string, string | string[]> = {};
    for (const [key, value] of Object.entries(expected)) {
      if (typeof value === 'string') {
        answer[key] = value;
      } else if (Array.isArray(value) && value.every((item) => typeof item === 'string')) {
        answer[key] = value as string[];
      }
    }
    return answer;
  }
  if (Array.isArray(expected) && expected.every((value) => typeof value === 'string')) {
    return expected as string[];
  }
  if (typeof expected === 'string') return expected;
  return null;
}

/** Reference grading: full credit only, no partial credit, ID-based everywhere. */
export function gradeAnswer(question: Question, answer: AnswerValue): GradeResult {
  const maxPoints = question.grading.maxPoints;
  const expected = question.grading.expected;

  switch (question.grading.mode) {
    case 'ungraded':
      return { points: 0, maxPoints: 0, correct: true };
    case 'exact':
    case 'visual-choice': {
      const correct = typeof expected === 'string' && answer === expected;
      return { points: correct ? maxPoints : 0, maxPoints, correct };
    }
    case 'any': {
      const alternatives = [expected, ...(question.grading.acceptedAlternatives ?? [])].filter(
        (value): value is string => typeof value === 'string',
      );
      const correct = typeof answer === 'string' && alternatives.includes(answer);
      return { points: correct ? maxPoints : 0, maxPoints, correct };
    }
    case 'all': {
      const correct =
        Array.isArray(expected) &&
        expected.every((value) => typeof value === 'string') &&
        Array.isArray(answer) &&
        sameStringSet(expected as string[], answer);
      return { points: correct ? maxPoints : 0, maxPoints, correct };
    }
    case 'per-row': {
      const rows = gradeMatrixRows(question, answer);
      const points = rows.reduce((total, row) => total + row.points, 0);
      const gradedCount = rows.filter((row) => row.graded).length;
      return {
        points,
        maxPoints: gradedCount === 0 ? 0 : maxPoints,
        correct: gradedCount > 0 && points === maxPoints && gradedCount === Math.round(maxPoints),
      };
    }
    case 'matching':
    case 'categorisation':
    case 'code-slots':
    case 'annotation':
    case 'visual-completion': {
      const alternatives = [expected, ...(question.grading.acceptedAlternatives ?? [])];
      const correct =
        isRecord(answer) && alternatives.some((alternative) => sameRecord(alternative, answer));
      return { points: correct ? maxPoints : 0, maxPoints, correct };
    }
    default:
      return { points: 0, maxPoints, correct: false };
  }
}

/** Per-row reference grading for matrix questions; ungraded rows never earn points. */
export function gradeMatrixRows(question: Question, answer: AnswerValue): ReferenceRowGrade[] {
  if (question.type !== 'matrix') return [];
  const expected = isRecord(question.grading.expected) ? question.grading.expected : {};
  const submitted = isRecord(answer) ? answer : {};
  const gradedRows = question.rows.filter((row) => row.graded !== false);
  const rowPoints = gradedRows.length === 0 ? 0 : question.grading.maxPoints / gradedRows.length;
  return question.rows.map((row) => {
    if (row.graded === false) {
      return {
        rowId: row.id,
        graded: false,
        points: 0,
        submitted: submitted[row.id] as string | string[] | null | undefined,
      };
    }
    const rowExpected = expected[row.id];
    const rowSubmitted = submitted[row.id];
    const correct = typeof rowExpected === 'string' && rowSubmitted === rowExpected;
    return {
      rowId: row.id,
      graded: true,
      points: correct ? rowPoints : 0,
      expected: typeof rowExpected === 'string' ? rowExpected : undefined,
      submitted: rowSubmitted as string | string[] | null | undefined,
    };
  });
}

/** Deep-clones a question and shuffles every answer-bearing collection. */
export function shuffleQuestion(question: Question, rng: () => number): Question {
  const shuffled = structuredClone(question) as Question;
  const shuffle = <T,>(items: T[]): T[] => {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(rng() * (index + 1));
      [copy[index], copy[swap]] = [copy[swap], copy[index]];
    }
    return copy;
  };
  if ('options' in shuffled) shuffled.options = shuffle(shuffled.options);
  if ('rows' in shuffled) shuffled.rows = shuffle(shuffled.rows);
  if ('columns' in shuffled) shuffled.columns = shuffle(shuffled.columns);
  if ('fragments' in shuffled) shuffled.fragments = shuffle(shuffled.fragments);
  if ('targets' in shuffled) shuffled.targets = shuffle([...shuffled.targets]) as typeof shuffled.targets;
  if ('tiles' in shuffled) shuffled.tiles = shuffle(shuffled.tiles);
  if ('categories' in shuffled) shuffled.categories = shuffle(shuffled.categories);
  if ('tokens' in shuffled && shuffled.tokens) shuffled.tokens = shuffle(shuffled.tokens);
  if ('annotations' in shuffled) shuffled.annotations = shuffle(shuffled.annotations);
  if ('choices' in shuffled) shuffled.choices = shuffle(shuffled.choices);
  return shuffled;
}

/** Collects every stable answer-bearing ID collection of a question. */
export function answerableCollections(question: Question): Array<{ kind: string; ids: string[] }> {
  const collections: Array<{ kind: string; ids: string[] }> = [];
  const collect = (kind: string, values: Array<{ id: string }> | undefined) => {
    if (values && values.length > 0) collections.push({ kind, ids: values.map((value) => value.id) });
  };
  collect('options', 'options' in question ? (question.options as Array<{ id: string }>) : undefined);
  collect('rows', 'rows' in question ? (question.rows as Array<{ id: string }>) : undefined);
  collect('fragments', 'fragments' in question ? question.fragments : undefined);
  collect('targets', 'targets' in question ? question.targets : undefined);
  collect('tiles', 'tiles' in question ? question.tiles : undefined);
  collect('categories', 'categories' in question ? question.categories : undefined);
  collect('tokens', 'tokens' in question ? question.tokens : undefined);
  collect('annotations', 'annotations' in question ? question.annotations : undefined);
  collect('choices', 'choices' in question ? question.choices : undefined);
  collect('cells', 'cells' in question ? question.cells : undefined);
  return collections;
}

/** Resolves an ID to the label it points at, across all labelled collections. */
export function labelForId(question: Question, id: string): string | undefined {
  const owners = new Map<string, string | undefined>();
  const push = (values: Array<{ id: string; label?: string }> | undefined) => {
    values?.forEach((value) => owners.set(value.id, value.label));
  };
  if ('options' in question) push(question.options);
  if ('rows' in question) push(question.rows);
  if ('fragments' in question) push(question.fragments);
  if ('targets' in question) push(question.targets);
  if ('tiles' in question) push(question.tiles);
  if ('categories' in question) push(question.categories);
  if ('tokens' in question) push(question.tokens);
  if ('annotations' in question) push(question.annotations);
  if ('choices' in question) push(question.choices);
  if ('cells' in question) push(question.cells as unknown as Array<{ id: string; label?: string }>);
  if ('columns' in question) {
    question.columns.forEach((column) => owners.set(column, column));
  }
  return owners.get(id);
}
