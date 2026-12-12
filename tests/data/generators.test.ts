import { describe, expect, it } from 'vitest';
import { buildGenerated } from '../../src/core/exams/generators';
import { gradeQuestion } from '../../src/core/grading/grader';
import { getCourse } from '../../src/domain/course-registry';
import { instanceIdOf } from '../../src/domain/question-order';
import { questionSchema } from '../../src/domain/schema';
import { missingDanish } from '../../src/data/pools/danish';
import { allPools } from '../../src/data/pools';
import { notesManifest } from '../../src/data/pools/notes-manifest';

const families = {
  pro1: [
    'int-arith', 'casting', 'inc-dec', 'string-methods', 'string-equality', 'ternary-boolean',
    'switch-fallthrough', 'loop-trace', 'nested-count', 'array-index', 'arraylist-ops',
    'exception-flow', 'dispatch',
  ],
  web1: [
    'specificity', 'units', 'box-size', 'grid-span', 'media-match', 'flex-grow', 'js-equality',
    'typeof', 'array-methods', 'scope-hoist', 'js-strings', 'math-round', 'json-roundtrip',
    'bubbling', 'event-loop', 'regex-match',
  ],
};

it('uses the corrected casting feedback in new draws and keeps the shipped version resolvable', () => {
  const course = getCourse('pro1')!;
  const pool = allPools.find(({ noteId }) => noteId === 'java.07-casting');
  expect(pool?.generatorIds).toEqual(['pro1.gen.casting@2']);
  const previous = buildGenerated({ generatorId: 'pro1.gen.casting@1', seed: 'audit-37' }, course.generators!);
  const current = buildGenerated({ generatorId: 'pro1.gen.casting@2', seed: 'audit-37' }, course.generators!);
  expect(current.verify).toEqual(previous.verify);
  expect(current.questions[0].grading).toEqual(previous.questions[0].grading);
  expect(current.questions[0].explanation).toContain('Math.floor(-3.5)');
  expect(previous.questions[0].explanation).toContain('Rounding would give -4');
});

it('explains nearest-integer rounding for the shown non-tie without changing the shipped answer', () => {
  const generators = getCourse('web1')!.generators!;
  const active = [...generators.values()].find(({ id, retired }) => id.startsWith('web1.gen.math-round@') && !retired)!;
  const seed = 'template-test-297';
  const previous = buildGenerated({ generatorId: 'web1.gen.math-round@2', seed }, generators);
  const current = buildGenerated({ generatorId: active.id, seed }, generators);
  expect(current.verify).toEqual(previous.verify);
  expect(current.verify?.expectedOutput).toBe('12 -4');
  expect(current.questions[0].explanation).toContain('-4 is the nearest integer');
  expect(current.questions[0].explanationDa).toContain('-4 er det nærmeste heltal');
  expect(previous.questions[0].explanation).toContain('.5 tie');
});

describe.each(Object.entries(families))('%s seeded template families', (courseId, names) => {
  it.each(names)('%s is drawable and produces varied, bilingual, gradable questions', (name) => {
    const course = getCourse(courseId)!;
    const generators = course.generators!;
    const active = [...generators.values()].filter(({ id, retired }) => !retired && id.startsWith(`${courseId}.gen.${name}@`));
    expect(active).toHaveLength(1);
    const [family] = active;
    const generatorId = family.id;
    const note = notesManifest.find(({ id }) => id === family.noteId);
    expect(note?.courseId).toBe(courseId);
    expect(allPools.find(({ noteId }) => noteId === note!.id)?.generatorIds).toContain(generatorId);

    const variants = new Set<string>();
    const answerPositions = new Set<number>();
    for (let index = 0; index < 200; index += 1) {
      const seed = `template-test-${index}`;
      const instance = buildGenerated({ generatorId, seed }, generators);
      expect(instance.questions).toHaveLength(1);
      const [question] = instance.questions;
      if (question.type !== 'single-select') throw new Error(`${question.id} should be single-select`);
      expect(question.id).toBe(instanceIdOf({ generatorId, seed }));
      expect(question.noteId).toBe(family.noteId);
      expect(note!.sections).toContain(question.noteSection);
      expect(questionSchema.safeParse(question).success, question.id).toBe(true);
      expect(missingDanish(question), question.id).toEqual([]);
      expect(question.options.length).toBeGreaterThanOrEqual(3);
      expect(new Set(question.options.map(({ label }) => label)).size).toBe(question.options.length);
      expect(new Set(question.options.map(({ labelDa }) => labelDa)).size).toBe(question.options.length);
      const answer = question.options.findIndex(({ id }) => id === question.grading.expected);
      expect(answer, question.id).toBeGreaterThanOrEqual(0);
      expect(gradeQuestion(question, question.options[answer].id).points).toBe(question.grading.maxPoints);
      expect(instance.verify?.expectedOutput).toBe(question.options[answer].label);
      answerPositions.add(answer);
      variants.add(JSON.stringify([question.prompt, question.material?.type === 'code' ? question.material.content : null]));
    }
    expect(variants.size).toBeGreaterThanOrEqual(3);
    expect(answerPositions.size).toBeGreaterThan(1);
  });
});

it.each([
  ['int-arith', [/double a =/, /int a =/]],
  ['casting', [/double widened =/, /\(int\) /]],
  ['loop-trace', [/while \(/, /for \(/]],
] as const)('covers both forms of the PRO1 %s lesson', (family, forms) => {
  const generators = getCourse('pro1')!.generators!;
  const generatorId = `pro1.gen.${family}@1`;
  const snippets = Array.from({ length: 200 }, (_, index) =>
    buildGenerated({ generatorId, seed: `template-test-${index}` }, generators).verify!.code,
  );
  for (const form of forms) {
    expect(snippets.some((snippet) => form.test(snippet)), `${family}: missing ${form}`).toBe(true);
  }
});

it('asks for the resulting width after the CSS width constraint', () => {
  const generators = getCourse('web1')!.generators!;
  const { questions: [question], verify } = buildGenerated({ generatorId: 'web1.gen.units@1', seed: 'verify-23' }, generators);
  expect(question.prompt).toMatch(/resulting width/i);
  expect(question.promptDa).toMatch(/bred.*får|hvor bred/i);
  expect(verify?.expectedOutput).toBe('300px');
});

it('explains in Danish that the Java for loop includes both endpoints', () => {
  const generators = getCourse('pro1')!.generators!;
  const { questions: [question], verify } = buildGenerated({ generatorId: 'pro1.gen.loop-trace@1', seed: 'verify-3' }, generators);
  expect(question.explanationDa).toContain('inklusive begge ender');
  expect(verify?.expectedOutput).toBe('2\n3\n4\n5');
});
