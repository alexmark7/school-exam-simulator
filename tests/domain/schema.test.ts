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
  grading?: unknown;
};

type TestBundle = {
  course: { topics: Array<{ id: string }> };
  questionBanks: Array<{ questions: TestQuestion[] }>;
  exams: Array<{ pages: Array<{ questionIds: string[] }> }>;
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
});
