import { describe, expect, it } from 'vitest';
import syntheticJavaBundle from '../../data/demo/synthetic-java-bank.json';
import textMatrixBundle from '../../data/demo/text-matrix-fixture.json';
import { importBundleSchema } from '../../src/domain/schema';
import { validateImport } from '../../src/domain/validate-import';

type TestQuestion = Record<string, unknown> & {
  id: string;
  topics: string[];
  courseId: string;
  type: string;
  provenance: { source: string };
  grading?: { mode?: string; expected?: unknown };
  code?: string;
  slots?: Array<{ id: string }>;
  columns?: string[];
  material?: Record<string, unknown>;
  materials?: Array<Record<string, unknown>>;
};

type TestBundle = {
  course: { topics: Array<{ id: string }> };
  blueprints: Array<{ id: string; courseId: string; pageQuestionIds?: string[][] }>;
  questionBanks: Array<{ questions: TestQuestion[] }>;
  exams: Array<{ pages: Array<{ questionIds: string[] }> }>;
  attempts?: Array<Record<string, unknown>>;
};

describe('domain import schema', () => {
  it('accepts the supplied Java and text matrix bundles', () => {
    const javaResult = importBundleSchema.safeParse(syntheticJavaBundle);
    const textResult = importBundleSchema.safeParse(textMatrixBundle);

    expect(javaResult.success).toBe(true);
    expect(textResult.success).toBe(true);
  });

  it('preserves stable IDs, Java code material, and matrix payloads', () => {
    const result = importBundleSchema.parse(syntheticJavaBundle);
    const bank = result.questionBanks[0];
    const codeQuestion = bank.questions.find((question) => question.id.endsWith('.q1'));
    const matrixQuestion = bank.questions.find((question) => question.type === 'matrix');

    expect(codeQuestion?.material).toMatchObject({ type: 'code', language: 'java' });
    expect(codeQuestion?.id).toBe('synthetic-java.q1');
    expect(matrixQuestion).toMatchObject({
      type: 'matrix',
      columns: ['true', 'false'],
    });
    expect(matrixQuestion && 'rows' in matrixQuestion ? matrixQuestion.rows[0].id : undefined).toBe(
      'prints-two-values',
    );
  });

  it.each([
    ['duplicate question IDs', (bundle: TestBundle) => {
      bundle.questionBanks[0].questions[1].id = bundle.questionBanks[0].questions[0].id;
    }],
    ['unknown topic IDs', (bundle: TestBundle) => {
      bundle.questionBanks[0].questions[0].topics = ['missing-topic'];
    }],
    ['cross-course questions', (bundle: TestBundle) => {
      bundle.questionBanks[0].questions[0].courseId = 'other-course';
    }],
    ['unsupported question types', (bundle: TestBundle) => {
      bundle.questionBanks[0].questions[0].type = 'essay';
    }],
    ['missing grading rules', (bundle: TestBundle) => {
      delete bundle.questionBanks[0].questions[0].grading;
    }],
    ['invalid provenance', (bundle: TestBundle) => {
      bundle.questionBanks[0].questions[0].provenance.source = 'guessed';
    }],
    ['malformed exam page references', (bundle: TestBundle) => {
      bundle.exams[0].pages[0].questionIds = ['missing-question'];
    }],
  ])('rejects %s', (_name, mutate) => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    mutate(bundle);

    expect(validateImport(bundle).valid).toBe(false);
  });

  it('rejects a code-completion question without required code', () => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    const question = bundle.questionBanks[0].questions[0];
    question.type = 'code-completion';
    question.code = undefined;
    delete question.code;
    question.slots = [{ id: 'answer' }];
    question.grading = { mode: 'code-slots', expected: { answer: 'int' } };

    const result = importBundleSchema.safeParse(bundle);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path.includes('code'))).toBe(true);
    }
  });

  it('rejects attempt answers that are not AnswerValue-shaped', () => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    bundle.attempts = [
      {
        id: 'attempt-1',
        courseId: 'synthetic-java',
        examId: 'synthetic-java.quick-check.exam',
        answers: { 'synthetic-java.q1': 42 },
        status: 'submitted',
      },
    ];

    const result = importBundleSchema.safeParse(bundle);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path.includes('answers'))).toBe(true);
    }
  });

  it.each([
    ['a numeric value', 42],
    ['a boolean value', true],
    ['an object with a numeric member', { 'prints-two-values': 42 }],
    ['an array with a non-string member', ['valid', 42]],
  ])('rejects %s as an attempt answer', (_name, value) => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    bundle.attempts = [
      {
        id: 'attempt-1',
        courseId: 'synthetic-java',
        examId: 'synthetic-java.quick-check.exam',
        answers: { 'synthetic-java.q1': value },
        status: 'submitted',
      },
    ];

    const result = importBundleSchema.safeParse(bundle);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path.includes('answers'))).toBe(true);
    }
  });

  it('accepts null, string, string-array, and object AnswerValue shapes', () => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    bundle.attempts = [
      {
        id: 'attempt-1',
        courseId: 'synthetic-java',
        examId: 'synthetic-java.quick-check.exam',
        answers: {
          'synthetic-java.q1': 'integer',
          'synthetic-java.q2': { 'prints-two-values': 'true' },
          extra: null,
          list: ['a', 'b'],
        },
        status: 'in-progress',
      },
    ];

    expect(importBundleSchema.safeParse(bundle).success).toBe(true);
  });

  it('preserves WEB1 payload extensions: tokens, per-choice layouts, learning metadata', () => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    const question = bundle.questionBanks[0].questions[0] as unknown as Record<string, unknown>;
    question.type = 'code-completion';
    question.code = '<p>{{slot-1}}</p>';
    question.slots = [{ id: 'slot-1', placeholder: '___' }];
    question.tokens = [
      { id: 'token-a', label: '<b>' },
      { id: 'token-b', label: '</b>' },
    ];
    question.allowTokenReuse = true;
    question.learningObjective = 'Close opened elements in the correct order.';
    question.generationSeed = 'web1:v1:attempt-1:base';
    question.grading = { mode: 'code-slots', expected: { 'slot-1': 'token-a' }, maxPoints: 1 };

    const result = importBundleSchema.parse(bundle);
    const parsed = result.questionBanks[0].questions[0];
    if (parsed.type !== 'code-completion') throw new Error('expected code-completion');
    expect(parsed.tokens?.map((token) => token.id)).toEqual(['token-a', 'token-b']);
    expect(parsed.allowTokenReuse).toBe(true);
    expect(parsed.learningObjective).toBe('Close opened elements in the correct order.');
    expect(parsed.generationSeed).toBe('web1:v1:attempt-1:base');

    const visual = {
      ...question,
      id: 'synthetic-java.q2',
      type: 'visual-choice',
      choices: [
        {
          id: 'choice-a',
          label: 'Layout A',
          layout: [{ id: 'choice-a-r0c0', row: 0, column: 0, columnSpan: 2, label: 'A' }],
        },
        {
          id: 'choice-b',
          label: 'Layout B',
          layout: [
            { id: 'choice-b-r0c0', row: 0, column: 0, label: 'B' },
            { id: 'choice-b-r0c1', row: 0, column: 1, label: '' },
          ],
        },
      ],
      grading: { mode: 'visual-choice', expected: 'choice-a', maxPoints: 1 },
    } as unknown as Record<string, unknown>;
    type BundleQuestion = (typeof bundle.questionBanks)[0]['questions'][number];
    bundle.questionBanks[0].questions[1] = visual as unknown as BundleQuestion;
    const visualResult = importBundleSchema.parse(bundle);
    const parsedVisual = visualResult.questionBanks[0].questions[1];
    if (parsedVisual.type !== 'visual-choice') throw new Error('expected visual-choice');
    expect(parsedVisual.choices[0].layout?.[0]).toMatchObject({ columnSpan: 2, label: 'A' });
    expect(parsedVisual.grading.expected).toBe('choice-a');
  });

  it('keeps Danish answer text, note tags, and fixed option order', () => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    const single = bundle.questionBanks[0].questions[0] as unknown as Record<string, unknown> & {
      options: Array<Record<string, unknown>>;
    };
    single.options[0].labelDa = 'heltal';
    single.explanationDa = 'Forklaring på dansk.';
    single.noteId = 'java.04-variables';
    single.noteSection = 'Primitive types';
    single.fixedOrder = true;
    bundle.questionBanks[0].questions[1].columnsDa = ['Sand', 'Falsk'];
    (bundle.course.topics[0] as Record<string, unknown>).drillOnly = true;

    const result = importBundleSchema.parse(bundle);
    const parsed = result.questionBanks[0].questions[0];
    if (parsed.type !== 'single-select') throw new Error('expected single-select');
    expect(parsed.options[0].labelDa).toBe('heltal');
    expect(parsed).toMatchObject({
      explanationDa: 'Forklaring på dansk.',
      noteId: 'java.04-variables',
      noteSection: 'Primitive types',
      fixedOrder: true,
    });
    const matrix = result.questionBanks[0].questions[1];
    if (matrix.type !== 'matrix') throw new Error('expected matrix');
    expect(matrix.columnsDa).toEqual(['Sand', 'Falsk']);
    expect(result.course.topics[0].drillOnly).toBe(true);
  });

  it('keeps draw, seed, order, and generated references on exams', () => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    const exam = bundle.exams[0] as unknown as Record<string, unknown>;
    exam.draw = { kind: 'drill', topicIds: ['synthetic-java.variables'], size: 10 };
    exam.seed = 'abc123def456';
    exam.order = { 'synthetic-java.q1': { options: ['decimal', 'integer', 'text'] } };
    exam.generated = [{ generatorId: 'synthetic-java.gen.sum@1', seed: 'abc123def456:p1' }];

    const result = importBundleSchema.parse(bundle);
    expect(result.exams[0]).toMatchObject({
      draw: { kind: 'drill', topicIds: ['synthetic-java.variables'], size: 10 },
      seed: 'abc123def456',
      order: { 'synthetic-java.q1': { options: ['decimal', 'integer', 'text'] } },
      generated: [{ generatorId: 'synthetic-java.gen.sum@1', seed: 'abc123def456:p1' }],
    });
  });

  it('rejects a malformed draw description', () => {
    const bundle = structuredClone(syntheticJavaBundle) as unknown as TestBundle;
    (bundle.exams[0] as unknown as Record<string, unknown>).draw = { kind: 'drill', topicIds: [], size: 0 };
    expect(importBundleSchema.safeParse(bundle).success).toBe(false);
  });
});
