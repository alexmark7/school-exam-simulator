import { describe, expect, it } from 'vitest';
import { drawableCounts, drawExam, drillPages, type DrawInput } from '../../src/core/exams/draw';
import { resolveExamPages } from '../../src/core/exams/exam-selection';
import { typeKeyOf } from '../../src/core/exams/generators';
import { isPermutation, orderableIds } from '../../src/domain/question-order';
import type { DrawPage, Exam, Question, QuestionGenerator } from '../../src/domain/types';

const NOTES = ['n1', 'n2', 'n3'];

function makeQuestion(note: string, index: number): Question {
  const base = {
    id: `demo.${note}.q${index}`,
    courseId: 'demo',
    prompt: `${note} question ${index}`,
    topics: [note === 'n3' ? 'streams' : 'core'],
    noteId: note,
    provenance: { source: 'generated' as const },
  };
  switch (index % 4) {
    case 0:
      return {
        ...base,
        type: 'single-select',
        grading: { mode: 'exact', expected: 'a', maxPoints: 1 },
        options: ['a', 'b', 'c', 'd'].map((id) => ({ id, label: id.toUpperCase() })),
      };
    case 1:
      return {
        ...base,
        type: 'multi-select',
        grading: { mode: 'all', expected: ['a', 'b'], maxPoints: 1 },
        options: ['a', 'b', 'c'].map((id) => ({ id, label: id.toUpperCase() })),
      };
    case 2:
      return {
        ...base,
        type: 'matrix',
        grading: { mode: 'per-row', expected: { r1: 'True', r2: 'False' }, maxPoints: 2 },
        rows: [
          { id: 'r1', label: 'Row 1' },
          { id: 'r2', label: 'Row 2' },
        ],
        columns: ['True', 'False'],
      };
    default:
      return {
        ...base,
        type: 'code-completion',
        inputMode: 'typed',
        code: 'int x = {{s}};',
        slots: [{ id: 's' }],
        grading: { mode: 'code-slots', expected: { s: '1' }, maxPoints: 1 },
      };
  }
}

const pool: Question[] = NOTES.flatMap((note) => Array.from({ length: 8 }, (_, index) => makeQuestion(note, index)));

const sumGenerator: QuestionGenerator = {
  id: 'demo.gen.sum@1',
  topics: ['core'],
  noteId: 'n1',
  typeKey: 'single-select',
  build: (seed, instanceId) => ({
    questions: [{ ...makeQuestion('n1', 0), id: instanceId, prompt: `Sum for ${seed}` }],
  }),
};

const caseGenerator = (name: string): QuestionGenerator => ({
  id: `demo.case.${name}@1`,
  topics: ['core'],
  typeKey: 'case',
  build: (_seed, instanceId) => ({
    questions: [1, 2].map((index) => ({ ...makeQuestion('n1', 0), id: `${instanceId}.q${index}` })),
    materials: [{ id: `${instanceId}.uml`, type: 'text', content: `Case ${name}` }],
  }),
});

const generators = new Map<string, QuestionGenerator>(
  [sumGenerator, caseGenerator('a'), caseGenerator('b')].map((generator) => [generator.id, generator]),
);

const definition: Exam = {
  id: 'demo.mock',
  courseId: 'demo',
  blueprintId: 'demo.bp',
  title: 'Demo mock',
  version: 1,
  draw: { kind: 'blueprint', blueprintId: 'demo.draw' },
  pages: [{ id: 'placeholder', title: 'Drawn on start', questionIds: [] }],
};

const input = (pages: DrawPage[], overrides: Partial<DrawInput> = {}): DrawInput => ({
  exam: definition,
  pages,
  questions: pool,
  generators,
  seed: 'seed-1',
  recentIds: new Set(),
  ...overrides,
});

const allIds = (exam: Exam) => exam.pages.flatMap((page) => page.questionIds);
const questionById = new Map(pool.map((question) => [question.id, question]));

describe('drawExam', () => {
  const twoPages: DrawPage[] = [
    { id: 'p1', title: 'One', count: 6, noteIds: NOTES },
    { id: 'p2', title: 'Two', count: 6, noteIds: NOTES },
  ];

  it('is deterministic for a seed and varies across seeds', () => {
    const first = drawExam(input(twoPages));
    expect(drawExam(input(twoPages))).toEqual(first);
    const other = drawExam(input(twoPages, { seed: 'seed-2' }));
    expect(allIds(other)).not.toEqual(allIds(first));
    expect(first.seed).toBe('seed-1');
    expect(first.draw).toEqual(definition.draw);
  });

  it('meets minimum type counts', () => {
    const exam = drawExam(input([{ id: 'p1', title: 'One', count: 6, noteIds: NOTES, minTypes: { typed: 2 } }]));
    const typed = exam.pages[0].questionIds.filter((id) => {
      const question = questionById.get(id);
      return question && typeKeyOf(question) === 'typed';
    });
    expect(typed.length).toBeGreaterThanOrEqual(2);
  });

  it('respects maximum type counts', () => {
    const exam = drawExam(
      input([{ id: 'p1', title: 'One', count: 12, noteIds: NOTES, maxTypes: { matrix: 1, typed: 0 } }]),
    );
    const kinds = exam.pages[0].questionIds.map((id) => questionById.get(id) && typeKeyOf(questionById.get(id)!));
    expect(kinds.filter((kind) => kind === 'matrix')).toHaveLength(1);
    expect(kinds).not.toContain('typed');
  });

  it('never repeats a question across pages', () => {
    for (const seed of ['a', 'b', 'c', 'd', 'e']) {
      const ids = allIds(drawExam(input(twoPages, { seed })));
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('prefers questions that were not seen recently', () => {
    const fresh = new Set(['demo.n1.q0', 'demo.n2.q1', 'demo.n2.q2', 'demo.n3.q3']);
    const recentIds = new Set([...pool.map((question) => question.id), sumGenerator.id].filter((id) => !fresh.has(id)));
    const exam = drawExam(input([{ id: 'p1', title: 'One', count: 4, noteIds: NOTES }], { recentIds }));
    expect(new Set(exam.pages[0].questionIds)).toEqual(fresh);
  });

  it('spreads questions evenly across notes', () => {
    const exam = drawExam(input([{ id: 'p1', title: 'One', count: 6, noteIds: NOTES }]));
    const perNote = NOTES.map(
      (note) => exam.pages[0].questionIds.filter((id) => (questionById.get(id)?.noteId ?? 'n1') === note).length,
    );
    expect(perNote).toEqual([2, 2, 2]);
  });

  it('mixes interaction types even when one type dominates the pool, without leaving the page short', () => {
    const lopsided: Question[] = [
      ...Array.from({ length: 12 }, (_, index) => ({ ...makeQuestion('n1', 0), id: `demo.n1.single${index}` })),
      ...[1, 2, 3].flatMap((kind) => [0, 1].map((copy) => ({ ...makeQuestion('n1', kind), id: `demo.n1.k${kind}.${copy}` }))),
    ];
    const kindsOf = (exam: Exam) =>
      exam.pages[0].questionIds.map((id) => typeKeyOf(lopsided.find((question) => question.id === id)!));
    for (const seed of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']) {
      const page = (count: number) => [{ id: 'p1', title: 'One', count, noteIds: ['n1'] }];
      const small = kindsOf(drawExam(input(page(6), { seed, questions: lopsided, generators: new Map() })));
      expect(new Set(small).size, seed).toBe(4);
      expect(small.filter((kind) => kind === 'single-select').length, seed).toBeLessThanOrEqual(3);
      expect(kindsOf(drawExam(input(page(18), { seed, questions: lopsided, generators: new Map() })))).toHaveLength(18);
    }
  });

  it('returns everything available when the pool is smaller than the page', () => {
    const exam = drawExam(
      input([{ id: 'p1', title: 'One', count: 20, noteIds: ['n2'] }], { generators: new Map() }),
    );
    expect(exam.pages[0].questionIds).toHaveLength(8);
    expect(new Set(exam.pages[0].questionIds).size).toBe(8);
  });

  it('stores a valid option order for shuffled questions and none for fixed-order ones', () => {
    const fixedPool = pool.map((question) => (question.id === 'demo.n1.q0' ? { ...question, fixedOrder: true } : question));
    const exam = drawExam(input([{ id: 'p1', title: 'One', count: 24, noteIds: NOTES }], { questions: fixedPool }));
    expect(exam.order?.['demo.n1.q0']).toBeUndefined();
    const single = exam.order?.['demo.n2.q0'];
    expect(single?.options && isPermutation(single.options, orderableIds(questionById.get('demo.n2.q0')!).options!)).toBe(
      true,
    );
  });

  it('fills a scenario page from one case generator with its materials', () => {
    const exam = drawExam(
      input([{ id: 'case', title: 'Case', count: 2, scenario: { generatorIds: ['demo.case.a@1', 'demo.case.b@1'] } }]),
    );
    expect(exam.generated).toHaveLength(1);
    const [ref] = exam.generated!;
    expect(ref.seed).toBe('seed-1:case');
    expect(exam.pages[0].questionIds).toEqual([`${ref.generatorId}~${ref.seed}.q1`, `${ref.generatorId}~${ref.seed}.q2`]);
    expect(resolveExamPages(exam, generators)[0].materials?.[0]).toMatchObject({ type: 'text' });
  });

  it('gives every scenario page of one exam a different case, preferring cases not seen recently', () => {
    const cases = ['a', 'b', 'c', 'd'].map(caseGenerator);
    const caseMap = new Map(cases.map((generator) => [generator.id, generator]));
    const ids = cases.map((generator) => generator.id);
    const pages: DrawPage[] = [1, 2, 3].map((index) => ({
      id: `case${index}`,
      title: 'Case',
      count: 2,
      scenario: { generatorIds: ids },
    }));
    for (const seed of ['s1', 's2', 's3', 's4', 's5', 's6']) {
      const exam = drawExam(input(pages, { seed, generators: caseMap }));
      expect(new Set(exam.generated?.map((ref) => ref.generatorId)).size, seed).toBe(3);
      const avoided = drawExam(
        input(pages, { seed, generators: caseMap, recentIds: new Set(['demo.case.a@1', 'demo.case.b@1']) }),
      );
      expect(avoided.generated?.map((ref) => ref.generatorId).slice(0, 2).sort(), seed).toEqual([
        'demo.case.c@1',
        'demo.case.d@1',
      ]);
    }
  });

  it('titles a scenario page after its case and shuffles the case questions like pool questions', () => {
    const titled: QuestionGenerator = {
      ...caseGenerator('t'),
      build: (seed, instanceId) => ({ ...caseGenerator('t').build(seed, instanceId), title: 'The titled case' }),
    };
    const exam = drawExam(
      input([{ id: 'case', title: 'Case', count: 2, scenario: { generatorIds: [titled.id] } }], {
        generators: new Map([[titled.id, titled]]),
      }),
    );
    expect(exam.pages[0].title).toBe('The titled case');
    expect(exam.pages[0].questionIds.every((id) => exam.order?.[id]?.options?.length === 4)).toBe(true);
  });

  it('stores only the page materials and rebuilds scenario materials after them', () => {
    const refresher = { id: 'refresher', type: 'text' as const, content: 'Remember this.' };
    const exam = drawExam(
      input([
        { id: 'p1', title: 'One', count: 2, noteIds: ['n2'], materials: [refresher] },
        { id: 'case', title: 'Case', count: 2, materials: [refresher], scenario: { generatorIds: ['demo.case.a@1'] } },
      ]),
    );
    expect(exam.pages.map((page) => page.materials)).toEqual([[refresher], [refresher]]);
    const pages = resolveExamPages(exam, generators);
    expect(pages[0].materials).toEqual([refresher]);
    expect(pages[1].materials?.map((material) => material.id)).toEqual(['refresher', 'demo.case.a@1~seed-1:case.uml']);
    expect(resolveExamPages(exam, generators)).toEqual(pages);
  });

  it('refuses to draw an exam that matches no questions, rather than starting it empty', () => {
    expect(() => drawExam(input([{ id: 'p1', title: 'One', count: 5, topicIds: ['nothing'] }]))).toThrow(
      /No questions are available for Demo mock yet/,
    );
  });

  it('counts non-typing practice questions per topic and note, one per single-question generator', () => {
    const counts = drawableCounts(pool, generators);
    const live = pool.filter((question) => !question.retired && typeKeyOf(question) !== 'typed');
    expect(counts.notes.get('n1')).toBe(live.filter((question) => question.noteId === 'n1').length + 1);
    expect(counts.notes.get('n2')).toBe(live.filter((question) => question.noteId === 'n2').length);
    expect(counts.topics.get('nothing')).toBeUndefined();
  });

  it('draws single-question generators as candidates with their own seed', () => {
    const ids = new Set<string>();
    for (const seed of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']) {
      const exam = drawExam(input([{ id: 'p1', title: 'One', count: 9, noteIds: ['n1'] }], { seed }));
      exam.pages[0].questionIds.forEach((id) => ids.add(id));
      exam.generated?.forEach((ref) => expect(ref.seed).toBe(`${seed}:p1:${sumGenerator.id}`));
    }
    expect([...ids].some((id) => id.startsWith('demo.gen.sum@1~'))).toBe(true);
  });

  it('excludes topics', () => {
    for (const seed of ['a', 'b', 'c']) {
      const exam = drawExam(
        input([{ id: 'p1', title: 'One', count: 12, topicIds: ['core', 'streams'], excludeTopicIds: ['streams'] }], {
          seed,
        }),
      );
      exam.pages[0].questionIds.forEach((id) => expect(questionById.get(id)?.topics ?? ['core']).not.toContain('streams'));
    }
  });
});

describe('drillPages', () => {
  const notes = NOTES.map((id) => ({ id, title: `Note ${id}`, topicIds: ['core'] }));

  it('builds one page without typed questions', () => {
    expect(drillPages(['core'], undefined, 10, notes, [{ id: 'core', title: 'Core' }])).toEqual([
      { id: 'drill', title: 'Core', count: 10, topicIds: ['core'], maxTypes: { typed: 0 } },
    ]);
  });

  it('narrows to chosen notes and has no minimum for small drills', () => {
    expect(drillPages(['core'], ['n1', 'n2'], 5, notes, [{ id: 'core', title: 'Core' }])).toEqual([
      { id: 'drill', title: 'Note n1 · Note n2', count: 5, topicIds: ['core'], noteIds: ['n1', 'n2'], maxTypes: { typed: 0 } },
    ]);
  });
});
