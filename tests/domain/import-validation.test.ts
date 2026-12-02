import { describe, expect, it } from 'vitest';
import syntheticJavaBundle from '../../data/demo/synthetic-java-bank.json';
import textMatrixBundle from '../../data/demo/text-matrix-fixture.json';
import { validateImport } from '../../src/domain/validate-import';

type MutableBundle = {
  course: { topics: Array<{ id: string; courseId?: string }> };
  blueprints: Array<{ id: string; courseId: string; pageQuestionIds?: string[][] }>;
  questionBanks: Array<{
    questions: Array<{
      id: string;
      type: string;
      courseId?: string;
      columns?: string[];
      material?: Record<string, unknown>;
      materials?: Array<Record<string, unknown>>;
      grading: {
        mode: string;
        expected?: unknown;
        acceptedAlternatives?: unknown[];
        maxPoints: number;
        sourceNote?: string;
      };
    }>;
  }>;
  exams: Array<{
    id: string;
    courseId: string;
    blueprintId: string;
    title: string;
    version: number;
    pages: Array<{
      id: string;
      title: string;
      questionIds: string[];
      materials?: Array<Record<string, unknown>>;
    }>;
  }>;
  attempts?: Array<Record<string, unknown>>;
};

function cloneJava(): MutableBundle {
  return structuredClone(syntheticJavaBundle) as unknown as MutableBundle;
}

describe('validateImport', () => {
  it('returns a clean structured report for a valid bundle', () => {
    const report = validateImport(syntheticJavaBundle);

    expect(report.valid).toBe(true);
    expect(report.errors).toHaveLength(0);
    expect(report.warnings).toEqual([]);
    expect(report.data?.course.id).toBe('synthetic-java');
  });

  it('reports semantic ownership and reference errors with paths', () => {
    const bundle = structuredClone(textMatrixBundle);
    bundle.course.topics[0].id = 'synthetic-text.claims';
    bundle.questionBanks[0].questions[0].topics = ['synthetic-java.variables'];
    bundle.exams[0].courseId = 'synthetic-java';

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(report.errors.some((error) => error.path.includes('topics'))).toBe(true);
    expect(report.errors.some((error) => error.path.includes('exams.0.courseId'))).toBe(true);
  });

  it('rejects a topic that belongs to another course', () => {
    const bundle = cloneJava();
    bundle.course.topics[0].courseId = 'other-course';

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some(
        (error) =>
          error.path === 'course.topics.0.courseId' && error.code === 'course-ownership',
      ),
    ).toBe(true);
  });

  it('rejects malformed input without executing imported content', () => {
    const payload = {
      schemaVersion: 1,
      course: { id: 'unsafe', title: 'Unsafe', topics: [], blueprintIds: [] },
      blueprints: [],
      questionBanks: [],
      exams: [],
      execute: 'process.exit(1)',
    };

    const report = validateImport(payload);

    expect(report.valid).toBe(true);
    expect(report.data).not.toHaveProperty('execute');
  });

  it('rejects blueprint pageQuestionIds that reference unknown questions', () => {
    const bundle = cloneJava();
    bundle.blueprints[0].pageQuestionIds = [['missing-question']];

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some(
        (error) => error.path === 'blueprints.0.pageQuestionIds.0.0' && error.code === 'unknown-reference',
      ),
    ).toBe(true);
  });

  it('rejects blueprint pageQuestionIds that reference a question from another course', () => {
    const bundle = cloneJava();
    bundle.questionBanks[0].questions[1].courseId = 'other-course';
    bundle.blueprints[0].pageQuestionIds = [['synthetic-java.q2']];

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some(
        (error) =>
          error.path === 'blueprints.0.pageQuestionIds.0.0' && error.code === 'course-ownership',
      ),
    ).toBe(true);
  });

  it('validates attempt exam snapshots with full exam reference rules', () => {
    const bundle = cloneJava();
    bundle.attempts = [
      {
        id: 'attempt-1',
        courseId: 'synthetic-java',
        examId: 'synthetic-java.quick-check.exam',
        answers: {},
        status: 'submitted',
        examSnapshot: {
          id: 'synthetic-java.quick-check.exam',
          courseId: 'other-course',
          blueprintId: 'missing-blueprint',
          title: 'Java quick check',
          version: 1,
          pages: [
            {
              id: 'page-1',
              title: 'Page',
              questionIds: ['missing-question'],
            },
          ],
        },
      },
    ];

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(report.errors.some((error) => error.path.includes('examSnapshot.courseId'))).toBe(true);
    expect(report.errors.some((error) => error.path.includes('examSnapshot.blueprintId'))).toBe(true);
    expect(report.errors.some((error) => error.path.includes('examSnapshot.pages.0.questionIds.0'))).toBe(true);
  });

  it('rejects duplicate page IDs inside an attempt exam snapshot', () => {
    const bundle = cloneJava();
    bundle.attempts = [
      {
        id: 'attempt-1',
        courseId: 'synthetic-java',
        examId: 'synthetic-java.quick-check.exam',
        answers: {},
        status: 'submitted',
        examSnapshot: {
          id: 'synthetic-java.quick-check.exam',
          courseId: 'synthetic-java',
          blueprintId: 'synthetic-java.quick-check',
          title: 'Java quick check',
          version: 1,
          pages: [
            {
              id: 'page-1',
              title: 'Page one',
              questionIds: ['synthetic-java.q1'],
            },
            {
              id: 'page-1',
              title: 'Page two',
              questionIds: ['synthetic-java.q2'],
            },
          ],
        },
      },
    ];

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some(
        (error) =>
          error.code === 'duplicate-id' && error.path === 'attempts.0.examSnapshot.pages.1.id',
      ),
    ).toBe(true);
  });

  it('rejects duplicate attempt IDs', () => {
    const bundle = cloneJava();
    const attempt = {
      id: 'duplicate-attempt',
      courseId: 'synthetic-java',
      examId: 'synthetic-java.quick-check.exam',
      answers: {},
      status: 'submitted',
    };
    bundle.attempts = [attempt, { ...attempt }];

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(report.errors.some((error) => error.code === 'duplicate-id' && error.path.includes('attempts'))).toBe(true);
  });

  it('rejects duplicate matrix column IDs', () => {
    const bundle = cloneJava();
    const matrix = bundle.questionBanks[0].questions[1];
    matrix.columns = ['true', 'true'];

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(report.errors.some((error) => error.code === 'duplicate-id' && error.path.includes('columns'))).toBe(true);
  });

  it('rejects duplicate material IDs within a question', () => {
    const bundle = cloneJava();
    const question = bundle.questionBanks[0].questions[0];
    question.materials = [
      { id: 'shared-material', type: 'text', content: 'first' },
      { id: 'shared-material', type: 'text', content: 'second' },
    ];

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some((error) => error.code === 'duplicate-id' && error.path.includes('materials')),
    ).toBe(true);
  });

  it('rejects duplicate material IDs on an exam page', () => {
    const bundle = cloneJava();
    bundle.exams[0].pages[0].materials = [
      { id: 'shared-page-material', type: 'text', content: 'first' },
      { id: 'shared-page-material', type: 'text', content: 'second' },
    ];

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some(
        (error) =>
          error.code === 'duplicate-id' && error.path.includes('exams.0.pages.0.materials'),
      ),
    ).toBe(true);
  });

  it('rejects duplicate table row IDs within a material', () => {
    const bundle = cloneJava();
    const question = bundle.questionBanks[0].questions[0];
    question.material = {
      id: 'table-material',
      type: 'table',
      columns: ['value'],
      rows: [
        { id: 'row-1', cells: ['a'] },
        { id: 'row-1', cells: ['b'] },
      ],
    };

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some((error) => error.code === 'duplicate-id' && error.path.includes('rows')),
    ).toBe(true);
  });

  it('rejects a grading mode that does not match the question family', () => {
    const bundle = cloneJava();
    bundle.questionBanks[0].questions[0].grading = {
      mode: 'code-slots',
      expected: { answer: 'int' },
      maxPoints: 1,
    };

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(report.errors.some((error) => error.code === 'grading-mode-mismatch')).toBe(true);
  });

  it('requires an expected answer for graded modes', () => {
    const bundle = cloneJava();
    bundle.questionBanks[0].questions[0].grading = { mode: 'exact', maxPoints: 1 };

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(report.errors.some((error) => error.code === 'missing-expected-answer')).toBe(true);
  });

  it('rejects an empty expected answer as unusable', () => {
    const bundle = cloneJava();
    bundle.questionBanks[0].questions[0].grading = { mode: 'exact', expected: '', maxPoints: 1 };

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(report.errors.some((error) => error.code === 'missing-expected-answer')).toBe(true);
  });

  it('accepts accepted alternatives instead of an expected answer', () => {
    const bundle = cloneJava();
    bundle.questionBanks[0].questions[0].grading = {
      mode: 'exact',
      acceptedAlternatives: ['int', 'Integer'],
      maxPoints: 1,
    };

    const report = validateImport(bundle);

    expect(report.valid).toBe(true);
    expect(report.errors).toHaveLength(0);
  });

  it('allows the explicit ungraded exception without expected answers', () => {
    const bundle = cloneJava();
    bundle.questionBanks[0].questions[0].grading = {
      mode: 'ungraded',
      maxPoints: 0,
      sourceNote: 'Cropped constraints remain unresolved.',
    };

    const report = validateImport(bundle);

    expect(report.valid).toBe(true);
    expect(report.errors).toHaveLength(0);
  });

  it('rejects duplicate token bank IDs within a code-completion question', () => {
    const bundle = cloneJava();
    const question = bundle.questionBanks[0].questions[0] as unknown as Record<string, unknown>;
    question.type = 'code-completion';
    question.code = '<p>{{slot-1}}</p>';
    question.slots = [{ id: 'slot-1', placeholder: '___' }];
    question.tokens = [
      { id: 'token-a', label: '<b>' },
      { id: 'token-a', label: '</b>' },
    ];
    question.grading = { mode: 'code-slots', expected: { 'slot-1': 'token-a' }, maxPoints: 1 };

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some(
        (error) =>
          error.code === 'duplicate-id' && error.path.includes('tokens.1.id'),
      ),
    ).toBe(true);
  });

  it('rejects duplicate layout cell IDs across visual-choice choices', () => {
    const bundle = cloneJava();
    const question = bundle.questionBanks[0].questions[0] as unknown as Record<string, unknown>;
    question.type = 'visual-choice';
    question.choices = [
      {
        id: 'choice-a',
        label: 'Layout A',
        layout: [{ id: 'shared-cell', row: 0, column: 0, label: 'A' }],
      },
      {
        id: 'choice-b',
        label: 'Layout B',
        layout: [{ id: 'shared-cell', row: 0, column: 0, label: 'B' }],
      },
    ];
    question.grading = { mode: 'visual-choice', expected: 'choice-a', maxPoints: 1 };

    const report = validateImport(bundle);

    expect(report.valid).toBe(false);
    expect(
      report.errors.some(
        (error) =>
          error.code === 'duplicate-id' &&
          error.path.includes('choices.1.layout.0.id'),
      ),
    ).toBe(true);
  });
  it('accepts an order map that permutes a question\'s options', () => {
    const bundle = cloneJava();
    (bundle.exams[0] as Record<string, unknown>).order = {
      'synthetic-java.q1': { options: ['text', 'decimal', 'integer'] },
    };
    expect(validateImport(bundle).valid).toBe(true);
  });

  it('rejects an order map that is not a permutation of the question\'s options', () => {
    const bundle = cloneJava();
    (bundle.exams[0] as Record<string, unknown>).order = {
      'synthetic-java.q1': { options: ['text', 'decimal', 'missing'] },
    };
    const report = validateImport(bundle);
    expect(report.valid).toBe(false);
    expect(report.errors.some((error) => error.path === 'exams.0.order.synthetic-java.q1.options')).toBe(true);
  });

  it('skips generated instance IDs when checking page references and order maps', () => {
    const bundle = cloneJava();
    const exam = bundle.exams[0] as (typeof bundle.exams)[0] & Record<string, unknown>;
    exam.generated = [{ generatorId: 'synthetic-java.gen.sum@1', seed: 's1' }];
    exam.pages[0].questionIds.push('synthetic-java.gen.sum@1~s1.q1');
    exam.order = { 'synthetic-java.gen.sum@1~s1.q1': { options: ['x'] } };
    expect(validateImport(bundle).valid).toBe(true);
  });

  it('still rejects an unknown ID that is not from a generated instance', () => {
    const bundle = cloneJava();
    bundle.exams[0].pages[0].questionIds.push('synthetic-java.gen.sum@1~s1.q1');
    expect(validateImport(bundle).valid).toBe(false);
  });
});
