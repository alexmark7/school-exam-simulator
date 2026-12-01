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
});
