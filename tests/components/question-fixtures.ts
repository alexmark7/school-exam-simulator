import { createElement, useState } from 'react';
import { render, type RenderResult } from '@testing-library/react';
import { userEvent, type UserEvent } from '@testing-library/user-event';
import { vi } from 'vitest';
import type { AnswerValue, CodeAnnotationQuestion, Question } from '../../src/domain/types';
import type { QuestionGradeResult } from '../../src/core/grading/result-types';
import type { RendererMode } from '../../src/components/questions/renderer-registry';
import { QuestionRenderer } from '../../src/components/questions/QuestionRenderer';
import { web1ReconstructedQuestions } from '../../src/data/web1/reconstructed-exam';

/**
 * Shared component-test fixtures.
 *
 * Questions come from the shipped WEB1 reconstructed payloads wherever one
 * exists, so the renderers are tested against real domain data. WEB1 ships no
 * photographed code-annotation item, so `annotationFixture` is a clearly
 * labelled synthetic fixture: it lives only in tests, is registered in no
 * course or exam, and is never presented as authentic WEB1 content.
 */

/** Finds one reconstructed WEB1 question and narrows it to its question type. */
export function findWeb1Question<T extends Question['type']>(
  id: string,
  type: T,
): Extract<Question, { type: T }> {
  const found = web1ReconstructedQuestions.find((question) => question.id === id && question.type === type);
  if (found === undefined) {
    throw new Error(`Missing reconstructed WEB1 question ${id} of type ${type}`);
  }
  return found as Extract<Question, { type: T }>;
}

/**
 * The cleared answer value for a question family: `null` for single-select,
 * visual-choice, and the zone-keyed drag families (matching, code completion,
 * code annotation, visual completion), `[]` for multi-select, and `{}` for
 * categorisation, whose answer is inherently a tile-to-category record.
 */
export function emptyAnswerFor(question: Question): AnswerValue {
  if (question.type === 'multi-select') return [];
  if (question.type === 'categorisation') return {};
  return null;
}

/** A minimal dataTransfer stub for jsdom drag-event simulation. */
export function makeDataTransfer(): DataTransfer {
  const data = new Map<string, string>();
  return {
    setData: (type: string, value: string) => void data.set(type, value),
    getData: (type: string) => data.get(type) ?? '',
  } as unknown as DataTransfer;
}

export interface RenderedQuestion extends RenderResult {
  user: UserEvent;
  latestAnswer: () => AnswerValue;
  onChangeSpy: ReturnType<typeof vi.fn>;
}

/**
 * Renders one question through the renderer shell with a controlled answer,
 * exactly the way an exam screen would: every `onChange` updates the harness
 * state so the UI reflects the new answer, and the spy records the emitted
 * values.
 */
export function renderQuestion(
  question: Question,
  options: { answer?: AnswerValue; mode?: RendererMode; feedback?: QuestionGradeResult } = {},
): RenderedQuestion {
  const { answer: initialAnswer = emptyAnswerFor(question), mode = 'exam', feedback } = options;
  const onChangeSpy = vi.fn();
  let latest: AnswerValue = initialAnswer;

  function Harness() {
    const [answer, setAnswer] = useState<AnswerValue>(initialAnswer);
    latest = answer;
    const handleChange = (next: AnswerValue) => {
      latest = next;
      onChangeSpy(next);
      setAnswer(next);
    };
    return createElement(QuestionRenderer, {
      question,
      answer,
      onChange: handleChange,
      mode,
      ...(feedback === undefined ? {} : { feedback }),
      idPrefix: `q-${question.id}`,
    });
  }

  const utils = render(createElement(Harness));
  return { ...utils, user: userEvent.setup(), latestAnswer: () => latest, onChangeSpy };
}

/**
 * Synthetic code-annotation fixture (WEB1 has no real annotation item).
 * One target carries a valid character range for in-place highlighting; one
 * has no offsets and exercises the labelled-marker fallback.
 */
export const annotationFixture: CodeAnnotationQuestion = {
  id: 'fixture.code-annotation.q01',
  courseId: 'fixture-annotation',
  type: 'code-annotation',
  prompt: 'Label each marked part of the JavaScript function.',
  topics: ['fixture.js-annotations'],
  provenance: {
    source: 'generated',
    note: 'Synthetic test fixture; not part of any registered course or exam.',
  },
  language: 'javascript',
  code: 'function greet(name) {\n    return "Hi " + name;\n}',
  targets: [
    { id: 'target-function-name', label: 'greet (the function name)', start: 9, end: 14 },
    { id: 'target-parameter', label: 'name (the parameter)', start: 15, end: 19 },
    { id: 'target-return', label: 'The return statement' },
  ],
  annotations: [
    { id: 'annotation-function-name', label: 'Function name' },
    { id: 'annotation-parameter', label: 'Parameter' },
    { id: 'annotation-return-statement', label: 'Return statement' },
  ],
  grading: {
    mode: 'annotation',
    maxPoints: 3,
    expected: {
      'target-function-name': 'annotation-function-name',
      'target-parameter': 'annotation-parameter',
      'target-return': 'annotation-return-statement',
    },
  },
};

/** The fully correct answer for a question, read from its answer key. Tests may read keys; renderers may not. */
export function correctAnswerFor(question: Question): AnswerValue {
  const expected = question.grading.expected;
  switch (question.type) {
    case 'single-select':
    case 'visual-choice':
      return typeof expected === 'string' ? expected : null;
    case 'multi-select':
      return Array.isArray(expected)
        ? expected.filter((value): value is string => typeof value === 'string')
        : [];
    default:
      return expected !== null && typeof expected === 'object' && !Array.isArray(expected)
        ? { ...(expected as Record<string, string>) }
        : {};
  }
}
