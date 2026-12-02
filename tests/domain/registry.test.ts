import { describe, expect, it } from 'vitest';
import { getCourse, getExam, listCourses, registerCourse } from '../../src/domain/course-registry';
import { getGrader, getRenderer, registerGrader, registerRenderer } from '../../src/domain/registry';
import { loadDemoCourses } from '../../src/data/loaders';

describe('domain registries', () => {
  it('loads both demo courses through the shared course registry', () => {
    loadDemoCourses();

    const java = getCourse('synthetic-java');
    const text = getCourse('synthetic-text');
    const javaExam = getExam('synthetic-java', 'synthetic-java.quick-check.exam');

    expect(java?.topics.map((topic) => topic.id)).toEqual([
      'synthetic-java.variables',
      'synthetic-java.control-flow',
    ]);
    expect(java?.defaultLanguage).toBe('java');
    expect(java?.examIds).toContain('synthetic-java.quick-check.exam');
    expect(java?.blueprints).toHaveLength(1);
    expect(java?.blueprints[0].questionIds).toHaveLength(2);
    expect(java?.blueprints[0].durationMinutes).toBe(15);
    expect(java?.blueprints[0].language).toBe('java');
    expect(java?.blueprints[0].scoring).toEqual({ defaultPoints: 1, partialCredit: true });
    expect(javaExam?.pages).toHaveLength(1);
    expect(javaExam?.pages[0].questionIds).toHaveLength(2);
    expect(text?.topics.map((topic) => topic.id)).toEqual(['synthetic-text.claims']);
    expect(text?.id).not.toBe(java?.id);
  });

  it('lists registered courses without exposing the mutable registry map', () => {
    const listed = listCourses();

    expect(listed.map((course) => course.id)).toEqual(['synthetic-java', 'synthetic-text', 'web1', 'pro1']);
    expect(listed).not.toBe(listCourses());
    expect(listed[0]).toBe(getCourse('synthetic-java'));
  });

  it('registers renderers and graders by question type without course IDs', () => {
    const renderer = { render: () => null };
    const grader = { grade: () => ({ points: 0, maxPoints: 0, correct: false }) };

    registerRenderer('test-type', renderer);
    registerGrader('test-type', grader);

    expect(getRenderer('test-type')).toBe(renderer);
    expect(getGrader('test-type')).toBe(grader);
  });

  it('rejects an invalid course before adding it to the registry', () => {
    expect(() => registerCourse({ course: { id: 'invalid' } } as never)).toThrow();
    expect(getCourse('invalid')).toBeUndefined();
  });
});
