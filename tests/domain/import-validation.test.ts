import { describe, expect, it } from 'vitest';
import syntheticJavaBundle from '../../data/demo/synthetic-java-bank.json';
import textMatrixBundle from '../../data/demo/text-matrix-fixture.json';
import { validateImport } from '../../src/domain/validate-import';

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
});
