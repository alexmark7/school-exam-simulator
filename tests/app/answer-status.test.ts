import { describe, expect, it } from 'vitest';
import { answerProgress } from '../../src/app/state/answer-status';
import { questionSchema } from '../../src/domain/schema';
import type { CodeAnnotationQuestion } from '../../src/domain/types';

const annotationWithChoices: CodeAnnotationQuestion = {
  id: 'example.annotation',
  courseId: 'example',
  type: 'code-annotation',
  prompt: 'Place one marker on the declaration.',
  topics: [],
  provenance: { source: 'generated' },
  code: 'let count = 0;\ncount += 1;\nconsole.log(count);',
  targets: [{ id: 'declaration' }, { id: 'assignment' }, { id: 'output' }],
  annotations: [{ id: 'declare', label: 'Declaration' }, { id: 'assign', label: 'Assignment' }],
  requiredPlacements: 1,
  grading: { mode: 'annotation', maxPoints: 1, expected: { declaration: 'declare' } },
};

describe('annotation progress for imported questions', () => {
  it('counts one placement when the question asks for one marker from a set of choices', () => {
    const question = questionSchema.parse(annotationWithChoices);

    expect(answerProgress(question, { output: 'assign' })).toBe('complete');
    expect(answerProgress(question, null)).toBe('unanswered');
  });

  it.each([0, 1.5, 3])('rejects an impossible required placement count of %s', (requiredPlacements) => {
    expect(questionSchema.safeParse({ ...annotationWithChoices, requiredPlacements }).success).toBe(false);
  });
});
