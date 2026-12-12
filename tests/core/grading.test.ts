import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { AnswerValue, Provenance, Question } from '../../src/domain/types';
import { gradeExam, gradeQuestion } from '../../src/core/grading/grader';
import { web1CourseBundle } from '../../src/data/web1/course';
import { buildCorrectAnswer, shuffleQuestion } from '../data/helpers/reference-grader';

/* ------------------------------------------------------------------ *
 * Fixtures: small synthetic questions, one per family. The grader must
 * never care about the course ID, so everything runs under a fake course.
 * ------------------------------------------------------------------ */

const FIXTURE_COURSE = 'grading-fixture';
const PROV: Provenance = {
  source: 'generated',
  note: 'Grading fixture.',
  sourceRefs: ['tests/core/grading.test.ts'],
};

const clone = (question: Question): Question => structuredClone(question);

const withMaxPoints = (question: Question, maxPoints: number): Question => {
  const copy = clone(question);
  copy.grading.maxPoints = maxPoints;
  return copy;
};

const withCourseId = (question: Question, courseId: string): Question => {
  const copy = clone(question);
  copy.courseId = courseId;
  return copy;
};

const singleExact: Question = {
  id: 'fixture.single.exact',
  courseId: FIXTURE_COURSE,
  type: 'single-select',
  prompt: 'Pick one.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  options: [
    { id: 'opt-a', label: 'Alpha' },
    { id: 'opt-b', label: 'Beta' },
    { id: 'opt-c', label: 'Gamma' },
  ],
  grading: { mode: 'exact', expected: 'opt-b', maxPoints: 2 },
  explanation: 'Beta is correct.',
};

const singleAny: Question = {
  id: 'fixture.single.any',
  courseId: FIXTURE_COURSE,
  type: 'single-select',
  prompt: 'Pick an accepted one.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  options: [
    { id: 'opt-a', label: 'Alpha' },
    { id: 'opt-b', label: 'Beta' },
    { id: 'opt-c', label: 'Gamma' },
  ],
  grading: { mode: 'any', expected: 'opt-a', acceptedAlternatives: ['opt-c'], maxPoints: 1 },
};

const multiExact: Question = {
  id: 'fixture.multi.exact',
  courseId: FIXTURE_COURSE,
  type: 'multi-select',
  prompt: 'Pick the combined answer.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  options: [
    { id: 'combo-1', label: 'Combination one' },
    { id: 'combo-2', label: 'Combination two' },
  ],
  grading: { mode: 'exact', expected: 'combo-1', maxPoints: 1 },
};

const multiAll: Question = {
  id: 'fixture.multi.all',
  courseId: FIXTURE_COURSE,
  type: 'multi-select',
  prompt: 'Select every correct statement.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  options: [
    { id: 'opt-1', label: 'One' },
    { id: 'opt-2', label: 'Two' },
    { id: 'opt-3', label: 'Three' },
    { id: 'opt-4', label: 'Four' },
    { id: 'opt-5', label: 'Five' },
  ],
  grading: { mode: 'all', expected: ['opt-1', 'opt-3', 'opt-5'], maxPoints: 3 },
};

const multiAllPartial: Question = {
  ...clone(multiAll),
  id: 'fixture.multi.all.partial',
  grading: { ...clone(multiAll).grading, partialCredit: true },
};

const multiAllNoPartial: Question = {
  ...clone(multiAll),
  id: 'fixture.multi.all.no-partial',
  grading: { ...clone(multiAll).grading, partialCredit: false },
};

const matrixRows: Question = {
  id: 'fixture.matrix.rows',
  courseId: FIXTURE_COURSE,
  type: 'matrix',
  prompt: 'Classify each statement.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  rows: [
    { id: 'row-a', label: 'Statement A' },
    { id: 'row-b', label: 'Statement B' },
    { id: 'row-ungraded', label: 'Statement C (not graded)', graded: false },
    { id: 'row-d', label: 'Statement D' },
  ],
  columns: ['true', 'false'],
  grading: {
    mode: 'per-row',
    expected: { 'row-a': 'true', 'row-b': 'false', 'row-d': 'true' },
    maxPoints: 3,
  },
};

const matrixFractional: Question = {
  id: 'fixture.matrix.fractional',
  courseId: FIXTURE_COURSE,
  type: 'matrix',
  prompt: 'Classify each value.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  rows: [
    { id: 'r1', label: 'Value one' },
    { id: 'r2', label: 'Value two' },
    { id: 'r3', label: 'Value three' },
  ],
  columns: ['yes', 'no'],
  grading: { mode: 'per-row', expected: { r1: 'yes', r2: 'no', r3: 'yes' }, maxPoints: 2 },
};

const matrixNoPartial: Question = {
  ...clone(matrixFractional),
  id: 'fixture.matrix.no-partial',
  grading: { ...clone(matrixFractional).grading, partialCredit: false },
};

const matrixAlternative: Question = {
  id: 'fixture.matrix.alternative',
  courseId: FIXTURE_COURSE,
  type: 'matrix',
  prompt: 'Classify the item; either column is accepted for practice.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  rows: [{ id: 'r1', label: 'The item' }],
  columns: ['left', 'right'],
  grading: {
    mode: 'per-row',
    expected: { r1: 'left' },
    acceptedAlternatives: [{ r1: 'right' }],
    maxPoints: 1,
  },
};

const matchOneToOne: Question = {
  id: 'fixture.matching.one-to-one',
  courseId: FIXTURE_COURSE,
  type: 'matching',
  prompt: 'Match each fragment to its target.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  fragments: [
    { id: 'frag-1', label: 'Fragment one' },
    { id: 'frag-2', label: 'Fragment two' },
    { id: 'frag-3', label: 'Fragment three' },
    { id: 'frag-4', label: 'Fragment four' },
  ],
  targets: [
    { id: 'target-1', label: 'Target one' },
    { id: 'target-2', label: 'Target two' },
    { id: 'target-3', label: 'Target three' },
    { id: 'target-4', label: 'Target four' },
  ],
  oneToOne: true,
  grading: {
    mode: 'matching',
    expected: {
      'frag-1': 'target-1',
      'frag-2': 'target-2',
      'frag-3': 'target-3',
      'frag-4': 'target-4',
    },
    maxPoints: 2,
  },
};

const matchReuse: Question = {
  id: 'fixture.matching.reuse',
  courseId: FIXTURE_COURSE,
  type: 'matching',
  prompt: 'Match each fragment; targets can be reused.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  fragments: [
    { id: 'frag-x', label: 'Fragment X' },
    { id: 'frag-y', label: 'Fragment Y' },
    { id: 'frag-z', label: 'Fragment Z' },
  ],
  targets: [
    { id: 'target-a', label: 'Target A' },
    { id: 'target-b', label: 'Target B' },
  ],
  allowReuse: true,
  grading: {
    mode: 'matching',
    expected: { 'frag-x': 'target-a', 'frag-y': 'target-a', 'frag-z': 'target-b' },
    maxPoints: 2,
  },
};

const categorisation: Question = {
  id: 'fixture.categorisation',
  courseId: FIXTURE_COURSE,
  type: 'categorisation',
  prompt: 'Sort the tiles into categories.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  tiles: [1, 2, 3, 4, 5, 6].map((index) => ({ id: `tile-${index}`, label: `Tile ${index}` })),
  categories: [
    { id: 'cat-x', label: 'Category X' },
    { id: 'cat-y', label: 'Category Y' },
  ],
  grading: {
    mode: 'categorisation',
    expected: {
      'tile-1': 'cat-x',
      'tile-2': 'cat-y',
      'tile-3': 'cat-x',
      'tile-4': 'cat-y',
      'tile-5': 'cat-x',
      'tile-6': 'cat-y',
    },
    maxPoints: 2,
  },
};

const NESTING_PERMUTATIONS = [
  ['token-b-open', 'token-i-open', 'token-u-open'],
  ['token-b-open', 'token-u-open', 'token-i-open'],
  ['token-i-open', 'token-b-open', 'token-u-open'],
  ['token-i-open', 'token-u-open', 'token-b-open'],
  ['token-u-open', 'token-b-open', 'token-i-open'],
  ['token-u-open', 'token-i-open', 'token-b-open'],
];

const nestingMapping = (opens: string[]): Record<string, string> => ({
  'open-1': opens[0],
  'open-2': opens[1],
  'open-3': opens[2],
  'close-1': opens[2].replace('open', 'close'),
  'close-2': opens[1].replace('open', 'close'),
  'close-3': opens[0].replace('open', 'close'),
});

const codeSlotsNesting: Question = {
  id: 'fixture.code.nesting',
  courseId: FIXTURE_COURSE,
  type: 'code-completion',
  prompt: 'Nest the tags correctly.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  code: '<p>\n    {{open-1}}{{open-2}}{{open-3}}text{{close-1}}{{close-2}}{{close-3}}\n</p>',
  slots: ['open-1', 'open-2', 'open-3', 'close-1', 'close-2', 'close-3'].map((id) => ({
    id,
    placeholder: '___',
  })),
  tokens: [
    { id: 'token-b-open', label: '<b>' },
    { id: 'token-b-close', label: '</b>' },
    { id: 'token-i-open', label: '<i>' },
    { id: 'token-i-close', label: '</i>' },
    { id: 'token-u-open', label: '<u>' },
    { id: 'token-u-close', label: '</u>' },
    { id: 'token-s-open', label: '<s>' },
    { id: 'token-s-close', label: '</s>' },
  ],
  grading: {
    mode: 'code-slots',
    maxPoints: 2,
    expected: nestingMapping(NESTING_PERMUTATIONS[0]),
    acceptedAlternatives: NESTING_PERMUTATIONS.slice(1).map((opens) => nestingMapping(opens)),
    sourceNote: 'Any nesting order of the three opening tags is accepted; closes must reverse it.',
  },
};

const codeSlotsSlotAlts: Question = {
  id: 'fixture.code.slot-alts',
  courseId: FIXTURE_COURSE,
  type: 'code-completion',
  prompt: 'Fill the slots; the first also accepts its alias.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  code: '{{slot-1}} + {{slot-2}}',
  slots: [
    { id: 'slot-1', placeholder: '___', acceptedAlternatives: ['token-a-alias'] },
    { id: 'slot-2', placeholder: '___' },
  ],
  tokens: [
    { id: 'token-a', label: 'a' },
    { id: 'token-a-alias', label: 'a (alias)' },
    { id: 'token-b', label: 'b' },
  ],
  grading: {
    mode: 'code-slots',
    expected: { 'slot-1': 'token-a', 'slot-2': 'token-b' },
    maxPoints: 1,
  },
};

const annotation: Question = {
  id: 'fixture.annotation',
  courseId: FIXTURE_COURSE,
  type: 'code-annotation',
  prompt: 'Annotate the declaration.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  code: 'let x = 1;',
  targets: [{ id: 'target-x', label: 'the x binding' }],
  annotations: [
    { id: 'ann-decl', label: 'Declaration' },
    { id: 'ann-use', label: 'Use' },
  ],
  grading: { mode: 'annotation', expected: { 'target-x': 'ann-decl' }, maxPoints: 1 },
};

const visualChoice: Question = {
  id: 'fixture.visual.choice',
  courseId: FIXTURE_COURSE,
  type: 'visual-choice',
  prompt: 'Which layout is correct?',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  choices: [
    { id: 'choice-a', label: 'Layout A' },
    { id: 'choice-b', label: 'Layout B' },
    { id: 'choice-c', label: 'Layout C' },
  ],
  grading: { mode: 'visual-choice', expected: 'choice-b', maxPoints: 1 },
};

const visualChoiceExact: Question = {
  ...clone(visualChoice),
  id: 'fixture.visual.choice.exact',
  grading: { ...clone(visualChoice).grading, mode: 'exact' },
};

const visualCompletion: Question = {
  id: 'fixture.visual.completion',
  courseId: FIXTURE_COURSE,
  type: 'visual-completion',
  prompt: 'Complete the layout with the tiles.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  tiles: [
    { id: 'tile-a', label: 'Tile A' },
    { id: 'tile-b', label: 'Tile B' },
  ],
  cells: [
    { id: 'cell-1', row: 0, column: 0, label: 'Heading' },
    { id: 'cell-2', row: 1, column: 0, label: 'Paragraph' },
  ],
  grading: {
    mode: 'visual-completion',
    expected: { 'cell-1': 'tile-b', 'cell-2': 'tile-a' },
    maxPoints: 2,
  },
};

const ungraded: Question = {
  id: 'fixture.ungraded',
  courseId: FIXTURE_COURSE,
  type: 'single-select',
  prompt: 'This one is not graded.',
  topics: ['fixture.topic-one'],
  provenance: PROV,
  options: [{ id: 'opt-a', label: 'Alpha' }],
  grading: { mode: 'ungraded', maxPoints: 0 },
};

const multiTopic: Question = {
  ...clone(singleExact),
  id: 'fixture.multi-topic',
  topics: ['fixture.topic-one', 'fixture.topic-two'],
};

const ALL_FAMILIES: Question[] = [
  singleExact,
  singleAny,
  multiExact,
  multiAll,
  matrixRows,
  matchOneToOne,
  matchReuse,
  categorisation,
  codeSlotsNesting,
  codeSlotsSlotAlts,
  annotation,
  visualChoice,
  visualCompletion,
  ungraded,
];

const grade = (question: Question, answer: AnswerValue) => gradeQuestion(question, answer);

/* ------------------------------------------------------------------ *
 * Deterministic shuffle RNG, mirroring the data-suite helper.
 * ------------------------------------------------------------------ */

function testRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/* ------------------------------------------------------------------ *
 * String modes: exact, any, visual-choice
 * ------------------------------------------------------------------ */

describe('grading: exact single select', () => {
  it('awards full credit for the expected option ID', () => {
    const result = grade(singleExact, 'opt-b');
    expect(result).toMatchObject({
      questionId: 'fixture.single.exact',
      type: 'single-select',
      mode: 'exact',
      answered: true,
      correct: true,
      points: 2,
      maxPoints: 2,
    });
  });

  it('awards nothing for a wrong option', () => {
    const result = grade(singleExact, 'opt-a');
    expect(result.points).toBe(0);
    expect(result.correct).toBe(false);
    expect(result.answered).toBe(true);
  });

  it('treats null, blank, empty array, and empty record as unanswered', () => {
    for (const answer of [null, '', [], {}] as AnswerValue[]) {
      const result = grade(singleExact, answer);
      expect(result.answered).toBe(false);
      expect(result.points).toBe(0);
      expect(result.maxPoints).toBe(2);
    }
  });

  it('reports a malformed answer instead of guessing', () => {
    const result = grade(singleExact, ['opt-b'] as unknown as AnswerValue);
    expect(result.points).toBe(0);
    expect(result.answered).toBe(true);
    expect(result.note).toBe('The submitted answer is not in the expected answer format.');
  });

  it('grades identically regardless of the course ID and leaks no course ID', () => {
    const otherCourse = withCourseId(singleExact, 'some-other-course');
    expect(grade(otherCourse, 'opt-b')).toEqual(grade(singleExact, 'opt-b'));
    const result = grade(singleExact, 'opt-b');
    expect(Object.keys(result)).not.toContain('courseId');
    expect(JSON.stringify(result)).not.toContain('courseId');
  });
});

describe('grading: any mode with accepted alternatives', () => {
  it('accepts the expected ID and every rule-level alternative', () => {
    expect(grade(singleAny, 'opt-a').points).toBe(1);
    expect(grade(singleAny, 'opt-c').points).toBe(1);
    expect(grade(singleAny, 'opt-c').correct).toBe(true);
  });

  it('rejects anything else', () => {
    const result = grade(singleAny, 'opt-b');
    expect(result.points).toBe(0);
    expect(result.acceptedAnswers).toEqual(['opt-a', 'opt-c']);
  });

  it('describes the accepted answers with labels', () => {
    const result = grade(singleAny, 'opt-a');
    expect(result.acceptedDescriptions).toEqual(['Alpha', 'Gamma']);
  });
});

describe('grading: visual choices', () => {
  it('awards full credit for the expected choice ID', () => {
    expect(grade(visualChoice, 'choice-b')).toMatchObject({ points: 1, correct: true });
    expect(grade(visualChoice, 'choice-a')).toMatchObject({ points: 0, correct: false });
  });

  it('supports the exact mode on visual choices', () => {
    expect(grade(visualChoiceExact, 'choice-b')).toMatchObject({ mode: 'exact', points: 1 });
  });
});

/* ------------------------------------------------------------------ *
 * Multi-select
 * ------------------------------------------------------------------ */

describe('grading: multi-select', () => {
  it('awards full credit for the exact mode', () => {
    expect(grade(multiExact, 'combo-1')).toMatchObject({ points: 1, correct: true });
  });

  it('awards full credit for the complete key in any order', () => {
    expect(grade(multiAll, ['opt-1', 'opt-3', 'opt-5']).points).toBe(3);
    expect(grade(multiAll, ['opt-5', 'opt-1', 'opt-3']).points).toBe(3);
    expect(grade(multiAll, ['opt-5', 'opt-1', 'opt-3']).correct).toBe(true);
  });

  it('never awards positive credit to a submission containing a wrong option', () => {
    const result = grade(multiAll, ['opt-1', 'opt-3', 'opt-5', 'opt-4']);
    expect(result.points).toBe(0);
    expect(result.correct).toBe(false);
    expect(result.note).toBe('Contains a wrong option; no points are awarded.');
  });

  it('keeps the wrong-option rule even with partial credit enabled', () => {
    const result = grade(multiAllPartial, ['opt-1', 'opt-2']);
    expect(result.points).toBe(0);
    expect(result.note).toBe('Contains a wrong option; no points are awarded.');
  });

  it('awards proportional partial credit for a correct subset', () => {
    const result = grade(multiAll, ['opt-1']);
    expect(result.points).toBe(1);
    expect(result.correct).toBe(false);
    expect(result.note).toBe('Partial credit for 1 of 3 key options.');
  });

  it('rejects subsets when partial credit is disabled', () => {
    const result = grade(multiAllNoPartial, ['opt-1', 'opt-3']);
    expect(result.points).toBe(0);
    expect(result.note).toBe('Partial credit is disabled for this question.');
  });

  it('reports duplicated selections as malformed', () => {
    const result = grade(multiAll, ['opt-1', 'opt-1', 'opt-3'] as AnswerValue);
    expect(result.points).toBe(0);
    expect(result.note).toBe('The submitted answer is not in the expected answer format.');
  });
});

/* ------------------------------------------------------------------ *
 * Per-row matrices
 * ------------------------------------------------------------------ */

describe('grading: per-row matrices', () => {
  it('awards full credit when every graded row is correct', () => {
    const answer = { 'row-a': 'true', 'row-b': 'false', 'row-d': 'true' };
    const result = grade(matrixRows, answer);
    expect(result).toMatchObject({ points: 3, maxPoints: 3, correct: true, answered: true });
  });

  it('awards partial credit per graded row', () => {
    const result = grade(matrixRows, { 'row-a': 'true', 'row-b': 'false', 'row-d': 'false' });
    expect(result.points).toBe(2);
    expect(result.note).toBe('Partial credit for 2 of 3 graded rows.');
  });

  it('excludes ungraded rows from the maximum and from grading', () => {
    const base = { 'row-a': 'true', 'row-b': 'false', 'row-d': 'true' };
    const correct = grade(matrixRows, { ...base, 'row-ungraded': 'true' });
    const wrong = grade(matrixRows, { ...base, 'row-ungraded': 'false' });
    const missing = grade(matrixRows, base);
    expect(correct.points).toBe(3);
    expect(wrong.points).toBe(3);
    expect(missing.points).toBe(3);
    expect(correct.maxPoints).toBe(3);

    const ungradedRow = correct.rows?.find((row) => row.rowId === 'row-ungraded');
    expect(ungradedRow).toMatchObject({ graded: false, points: 0, maxPoints: 0 });
    expect(correct.rows?.find((row) => row.rowId === 'row-a')).toMatchObject({
      graded: true,
      points: 1,
      maxPoints: 1,
      expected: 'true',
      submitted: 'true',
    });
  });

  it('still reports what was submitted on ungraded rows', () => {
    const result = grade(matrixRows, {
      'row-a': 'true',
      'row-b': 'false',
      'row-d': 'true',
      'row-ungraded': 'false',
    });
    expect(result.rows?.find((row) => row.rowId === 'row-ungraded')?.submitted).toBe('false');
  });

  it('scores unanswered rows as zero without marking the rest wrong', () => {
    const result = grade(matrixRows, { 'row-a': 'true', 'row-b': 'false' });
    expect(result.points).toBe(2);
    expect(result.correct).toBe(false);
  });

  it('treats an empty or all-null record as unanswered', () => {
    expect(grade(matrixRows, {}).answered).toBe(false);
    expect(grade(matrixRows, { 'row-a': null }).answered).toBe(false);
    expect(grade(matrixRows, null).points).toBe(0);
  });

  it('keeps fractional row points exact', () => {
    const result = grade(matrixFractional, { r1: 'yes', r3: 'yes' });
    expect(result.points).toBeCloseTo(4 / 3, 12);
    expect(result.maxPoints).toBe(2);
    expect(result.rows?.find((row) => row.rowId === 'r1')?.maxPoints).toBeCloseTo(2 / 3, 12);
  });

  it('becomes all-or-nothing when partial credit is disabled', () => {
    const twoOfThree = grade(matrixNoPartial, { r1: 'yes', r2: 'no' });
    expect(twoOfThree.points).toBe(0);
    expect(twoOfThree.note).toBe('Partial credit is disabled for this question.');
    expect(grade(matrixNoPartial, { r1: 'yes', r2: 'no', r3: 'yes' }).points).toBe(2);
  });

  it('accepts a full-match alternative row key', () => {
    const result = grade(matrixAlternative, { r1: 'right' });
    expect(result).toMatchObject({ points: 1, correct: true });
    expect(result.note).toBe('Matched an accepted alternative answer key.');
  });
});

/* ------------------------------------------------------------------ *
 * Keyed record modes
 * ------------------------------------------------------------------ */

describe('grading: one-to-one matching', () => {
  const full = {
    'frag-1': 'target-1',
    'frag-2': 'target-2',
    'frag-3': 'target-3',
    'frag-4': 'target-4',
  };

  it('awards full credit for the complete mapping', () => {
    expect(grade(matchOneToOne, full)).toMatchObject({ points: 2, correct: true });
  });

  it('awards nothing when any assignment is wrong', () => {
    const result = grade(matchOneToOne, { ...full, 'frag-2': 'target-1' });
    expect(result.points).toBe(0);
    expect(result.note).toBe('Contains a wrong assignment; no points are awarded.');
  });

  it('awards proportional partial credit for correct unfinished mappings', () => {
    const result = grade(matchOneToOne, { 'frag-1': 'target-1', 'frag-3': 'target-3' });
    expect(result.points).toBe(1);
    expect(result.note).toBe('Partial credit for 2 of 4 assignments.');
  });

  it('rejects partial mappings when partial credit is disabled', () => {
    const noPartial = clone(matchOneToOne);
    noPartial.grading.partialCredit = false;
    expect(grade(noPartial, { 'frag-1': 'target-1' })).toMatchObject({
      points: 0,
      note: 'Partial credit is disabled for this question.',
    });
  });
});

describe('grading: reusable matching', () => {
  it('awards full credit when fragments legitimately share a target', () => {
    const result = grade(matchReuse, {
      'frag-x': 'target-a',
      'frag-y': 'target-a',
      'frag-z': 'target-b',
    });
    expect(result).toMatchObject({ points: 2, correct: true });
  });

  it('awards nothing when reuse differs from the key', () => {
    expect(
      grade(matchReuse, { 'frag-x': 'target-a', 'frag-y': 'target-b', 'frag-z': 'target-b' })
        .points,
    ).toBe(0);
  });
});

describe('grading: categorisation', () => {
  const full = {
    'tile-1': 'cat-x',
    'tile-2': 'cat-y',
    'tile-3': 'cat-x',
    'tile-4': 'cat-y',
    'tile-5': 'cat-x',
    'tile-6': 'cat-y',
  };

  it('awards full credit for the complete categorisation', () => {
    expect(grade(categorisation, full)).toMatchObject({ points: 2, correct: true });
  });

  it('awards nothing when one tile is in the wrong category', () => {
    const result = grade(categorisation, { ...full, 'tile-2': 'cat-x' });
    expect(result.points).toBe(0);
    expect(result.note).toBe('Contains a wrong assignment; no points are awarded.');
  });

  it('awards partial credit for a correct partial categorisation', () => {
    const result = grade(categorisation, { 'tile-1': 'cat-x', 'tile-4': 'cat-y' });
    expect(result.points).toBeCloseTo(2 * (2 / 6), 12);
    expect(result.assignments).toHaveLength(6);
  });
});

describe('grading: code slots with accepted alternatives', () => {
  it('awards full credit for the primary nesting order', () => {
    const result = grade(codeSlotsNesting, nestingMapping(NESTING_PERMUTATIONS[0]));
    expect(result).toMatchObject({ points: 2, correct: true });
  });

  it('awards full credit for every accepted nesting permutation', () => {
    NESTING_PERMUTATIONS.forEach((opens) => {
      const result = grade(codeSlotsNesting, nestingMapping(opens));
      expect(result.points).toBe(2);
      expect(result.correct).toBe(true);
    });
  });

  it('awards nothing when the closing tags do not reverse the opening order', () => {
    const broken = {
      'open-1': 'token-b-open',
      'open-2': 'token-i-open',
      'open-3': 'token-u-open',
      'close-1': 'token-b-close',
      'close-2': 'token-i-close',
      'close-3': 'token-u-close',
    };
    const result = grade(codeSlotsNesting, broken);
    expect(result.points).toBe(0);
    expect(result.note).toBe('Contains a wrong assignment; no points are awarded.');
  });

  it('does not compose permutations that no single accepted key allows', () => {
    const mixed = {
      'open-1': 'token-i-open',
      'open-2': 'token-b-open',
      'open-3': 'token-u-open',
      'close-1': 'token-i-close',
      'close-2': 'token-b-close',
      'close-3': 'token-u-close',
    };
    expect(grade(codeSlotsNesting, mixed).points).toBe(0);
  });

  it('awards partial credit for a correct partial nesting', () => {
    const result = grade(codeSlotsNesting, {
      'open-1': 'token-b-open',
      'open-2': 'token-i-open',
      'open-3': 'token-u-open',
    });
    expect(result.points).toBe(1);
    expect(result.note).toBe('Partial credit for 3 of 6 assignments.');
  });

  it('honours per-slot accepted alternatives', () => {
    const result = grade(codeSlotsSlotAlts, { 'slot-1': 'token-a-alias', 'slot-2': 'token-b' });
    expect(result).toMatchObject({ points: 1, correct: true });
    expect(grade(codeSlotsSlotAlts, { 'slot-1': 'token-b', 'slot-2': 'token-b' }).points).toBe(0);
  });
});

describe('grading: code annotation', () => {
  it('awards full credit for the expected annotation', () => {
    expect(grade(annotation, { 'target-x': 'ann-decl' })).toMatchObject({
      points: 1,
      correct: true,
    });
  });

  it('awards nothing for a wrong annotation', () => {
    expect(grade(annotation, { 'target-x': 'ann-use' }).points).toBe(0);
  });

  it('treats a missing annotation as unanswered', () => {
    expect(grade(annotation, {}).answered).toBe(false);
  });
});

describe('grading: visual completion', () => {
  it('awards full credit for the complete placement', () => {
    expect(grade(visualCompletion, { 'cell-1': 'tile-b', 'cell-2': 'tile-a' })).toMatchObject({
      points: 2,
      correct: true,
    });
  });

  it('awards nothing when one cell is wrong', () => {
    expect(grade(visualCompletion, { 'cell-1': 'tile-a', 'cell-2': 'tile-a' }).points).toBe(0);
  });

  it('awards partial credit for one correct cell', () => {
    const result = grade(visualCompletion, { 'cell-1': 'tile-b' });
    expect(result.points).toBe(1);
  });
});

describe('grading: ungraded questions', () => {
  it('awards nothing, excludes the maximum, and is never wrong', () => {
    const result = grade(ungraded, 'opt-a');
    expect(result).toMatchObject({ points: 0, maxPoints: 0, correct: true });
    expect(grade(ungraded, null)).toMatchObject({ points: 0, maxPoints: 0, correct: true });
  });
});

/* ------------------------------------------------------------------ *
 * Cross-cutting: max points, unanswered, descriptions, provenance
 * ------------------------------------------------------------------ */

describe('grading: configurable maximum points', () => {
  it('scales string-mode points with the configured maximum', () => {
    expect(grade(withMaxPoints(singleExact, 5), 'opt-b')).toMatchObject({
      points: 5,
      maxPoints: 5,
    });
    expect(grade(withMaxPoints(singleExact, 0.5), 'opt-b')).toMatchObject({ points: 0.5 });
  });

  it('scales per-row points with the configured maximum', () => {
    const scaled = withMaxPoints(matrixRows, 6);
    expect(grade(scaled, { 'row-a': 'true', 'row-b': 'false', 'row-d': 'true' })).toMatchObject({
      points: 6,
      maxPoints: 6,
    });
    expect(
      grade(scaled, { 'row-a': 'true', 'row-b': 'false', 'row-d': 'true', 'row-ungraded': 'false' })
        .points,
    ).toBe(6);
    expect(grade(scaled, { 'row-a': 'true', 'row-b': 'false' }).points).toBe(4);
  });

  it('scales keyed-mode partial credit with the configured maximum', () => {
    const scaled = withMaxPoints(matchOneToOne, 8);
    expect(grade(scaled, { 'frag-2': 'target-2' }).points).toBe(2);
  });
});

describe('grading: result summaries', () => {
  it('passes provenance, explanation, and topics through', () => {
    const result = grade(singleExact, 'opt-b');
    expect(result.provenance).toEqual(PROV);
    expect(result.explanation).toBe('Beta is correct.');
    expect(result.topics).toEqual(['fixture.topic-one']);
  });

  it('describes submitted answers with labels', () => {
    expect(grade(singleExact, 'opt-b').submittedDescription).toBe('Beta');
    expect(grade(multiAll, ['opt-3', 'opt-1']).submittedDescription).toBe('Three; One');
    expect(grade(matrixRows, { 'row-a': 'true', 'row-b': 'false' }).submittedDescription).toBe(
      'Statement A: true; Statement B: false',
    );
    expect(grade(matchOneToOne, { 'frag-1': 'target-1' }).submittedDescription).toBe(
      'Fragment one → Target one',
    );
    expect(grade(codeSlotsNesting, { 'open-1': 'token-b-open' }).submittedDescription).toContain(
      'open-1 → <b>',
    );
  });

  it('omits the submitted description when unanswered', () => {
    expect(grade(singleExact, null).submittedDescription).toBeUndefined();
    expect(grade(matrixRows, {}).submittedDescription).toBeUndefined();
  });

  it('lists accepted answers with descriptions', () => {
    const result = grade(singleAny, 'opt-b');
    expect(result.acceptedAnswers).toEqual(['opt-a', 'opt-c']);
    expect(result.acceptedDescriptions).toEqual(['Alpha', 'Gamma']);
    const nesting = grade(codeSlotsNesting, null);
    expect(nesting.acceptedAnswers).toHaveLength(6);
    expect(nesting.acceptedDescriptions[0]).toContain('open-1 → <b>');
  });
});

/* ------------------------------------------------------------------ *
 * Stable IDs under shuffling (the Task 3 data contract, production grader)
 * ------------------------------------------------------------------ */

describe('grading: stable IDs through shuffled options and targets', () => {
  it('grades full credit after shuffling every answer-bearing collection', () => {
    ALL_FAMILIES.forEach((question) => {
      const correct = buildCorrectAnswer(question);
      for (let seed = 1; seed <= 5; seed += 1) {
        const shuffled = shuffleQuestion(question, testRng(seed));
        const result = gradeQuestion(shuffled, correct);
        expect(result.points, `${question.id} with seed ${seed}`).toBe(result.maxPoints);
        expect(result.correct, `${question.id} with seed ${seed}`).toBe(true);
      }
    });
  });

  it('grades the full WEB1 course at full credit, shuffled and not', () => {
    const banks = web1CourseBundle.questionBanks;
    const questions = banks.flatMap((bank) => bank.questions);
    questions.forEach((question) => {
      const result = gradeQuestion(question, buildCorrectAnswer(question));
      expect(result.points, question.id).toBe(result.maxPoints);
      expect(result.correct, question.id).toBe(true);
    });
    // A second pass with every collection shuffled: identical scores.
    questions.forEach((question) => {
      for (let seed = 1; seed <= 3; seed += 1) {
        const shuffled = shuffleQuestion(question, testRng(seed));
        const result = gradeQuestion(shuffled, buildCorrectAnswer(question));
        expect(result.points, `${question.id} seed ${seed}`).toBe(result.maxPoints);
      }
    });
  });

  it('grades the reconstructed WEB1 exam at full credit end to end', () => {
    const exam = web1CourseBundle.exams.find((entry) => entry.id === 'web1.reconstructed.exam');
    const bank = web1CourseBundle.questionBanks.find(
      (entry) => entry.id === 'web1-reconstructed-v1',
    );
    if (!exam || !bank) throw new Error('WEB1 exam or bank missing');
    const answers: Record<string, AnswerValue> = {};
    const examIds = new Set(exam.pages.flatMap(({ questionIds }) => questionIds));
    const questions = bank.questions.filter(({ id }) => examIds.has(id));
    questions.forEach((question) => {
      answers[question.id] = buildCorrectAnswer(question);
    });
    const result = gradeExam(exam, answers, bank.questions);
    const expectedMax = questions.reduce(
      (total, question) => total + question.grading.maxPoints,
      0,
    );
    expect(result.maxPoints).toBe(expectedMax);
    expect(result.points).toBe(expectedMax);
    expect(result.correctCount).toBe(40);
    expect(result.unansweredCount).toBe(0);
    expect(result.ignoredAnswerIds).toEqual([]);
  });
});

/* ------------------------------------------------------------------ *
 * Whole-exam grading
 * ------------------------------------------------------------------ */

const fixtureExam = {
  id: 'fixture.exam',
  courseId: FIXTURE_COURSE,
  blueprintId: 'fixture.blueprint',
  title: 'Fixture exam',
  version: 3,
  pages: [
    {
      id: 'fixture.page-1',
      title: 'Page one',
      questionIds: ['fixture.single.exact', 'fixture.matrix.rows', 'fixture.multi-topic'],
    },
    {
      id: 'fixture.page-2',
      title: 'Page two',
      questionIds: ['fixture.matching.one-to-one', 'fixture.ungraded'],
    },
  ],
};

const fixtureQuestions = [singleExact, matrixRows, multiTopic, matchOneToOne, ungraded];

describe('grading: gradeExam', () => {
  it('sums points, maxima, and counts across pages in order', () => {
    const answers: Record<string, AnswerValue> = {
      'fixture.single.exact': 'opt-b',
      'fixture.matrix.rows': { 'row-a': 'true', 'row-b': 'false', 'row-d': 'true' },
      'fixture.multi-topic': 'opt-b',
      'fixture.matching.one-to-one': {
        'frag-1': 'target-1',
        'frag-2': 'target-2',
        'frag-3': 'target-3',
        'frag-4': 'target-4',
      },
    };
    const result = gradeExam(fixtureExam, answers, fixtureQuestions);
    expect(result).toMatchObject({
      examId: 'fixture.exam',
      examVersion: 3,
      points: 9,
      maxPoints: 9,
      correctCount: 5,
      incorrectCount: 0,
      unansweredCount: 1,
      questionCount: 5,
      ignoredAnswerIds: [],
    });
    expect(result.questionResults.map((entry) => entry.questionId)).toEqual([
      'fixture.single.exact',
      'fixture.matrix.rows',
      'fixture.multi-topic',
      'fixture.matching.one-to-one',
      'fixture.ungraded',
    ]);
    expect(result.incorrectCount).toBe(0);
    expect(JSON.stringify(result)).not.toContain('courseId');
  });

  it('totals topics, counting multi-topic questions in each topic', () => {
    const answers: Record<string, AnswerValue> = { 'fixture.single.exact': 'opt-b' };
    const result = gradeExam(fixtureExam, answers, fixtureQuestions);
    const topicOne = result.topicTotals.find((total) => total.topicId === 'fixture.topic-one');
    const topicTwo = result.topicTotals.find((total) => total.topicId === 'fixture.topic-two');
    expect(topicOne).toMatchObject({
      points: 2,
      maxPoints: 9,
      questionCount: 5,
      correctCount: 2,
      unansweredCount: 4,
    });
    expect(topicTwo).toMatchObject({
      points: 0,
      maxPoints: 2,
      questionCount: 1,
      unansweredCount: 1,
    });
    expect(result.topicTotals.map((total) => total.topicId)).toEqual([
      'fixture.topic-one',
      'fixture.topic-two',
    ]);
  });

  it('reports answers that belong to no exam question instead of grading them', () => {
    const answers: Record<string, AnswerValue> = {
      'fixture.single.exact': 'opt-b',
      'stale.question': 'whatever',
      'another.stale': null,
    };
    const result = gradeExam(fixtureExam, answers, fixtureQuestions);
    expect(result.ignoredAnswerIds).toEqual(['another.stale', 'stale.question']);
    expect(result.questionCount).toBe(5);
  });

  it('throws when the exam references a question missing from the source', () => {
    const answers: Record<string, AnswerValue> = {};
    expect(() => gradeExam(fixtureExam, answers, [singleExact])).toThrow(
      'question fixture.matrix.rows is missing from the provided questions',
    );
  });

  it('throws when a question ID appears on more than one page', () => {
    const duplicated = {
      ...fixtureExam,
      pages: [
        ...fixtureExam.pages,
        { id: 'fixture.page-3', title: 'Page three', questionIds: ['fixture.single.exact'] },
      ],
    };
    expect(() => gradeExam(duplicated, {}, fixtureQuestions)).toThrow('more than one page');
  });

  it('accepts an ID-keyed question record as the source', () => {
    const record: Record<string, Question> = {};
    fixtureQuestions.forEach((question) => {
      record[question.id] = question;
    });
    const result = gradeExam(fixtureExam, { 'fixture.single.exact': 'opt-b' }, record);
    expect(result.questionCount).toBe(5);
    expect(result.points).toBe(2);
  });
});

/* ------------------------------------------------------------------ *
 * Purity: the grading core never touches React, storage, or the registry
 * ------------------------------------------------------------------ */

describe('grading: purity', () => {
  const gradingDir = 'src/core/grading';

  it('contains no React import, storage access, or registry dependency', () => {
    readdirSync(gradingDir)
      .filter((name) => name.endsWith('.ts'))
      .forEach((name) => {
        const source = readFileSync(join(gradingDir, name), 'utf8');
        expect(source, name).not.toMatch(/from 'react'|from "react"/);
        expect(source, name).not.toContain('localStorage');
        expect(source, name).not.toContain('course-registry');
      });
  });

  it('grades the same question twice with identical results', () => {
    const first = grade(singleExact, 'opt-b');
    const second = grade(singleExact, 'opt-b');
    expect(first).toEqual(second);
  });
});
