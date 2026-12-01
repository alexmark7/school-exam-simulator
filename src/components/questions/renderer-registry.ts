import type { ComponentType } from 'react';
import { createElement } from 'react';
import type {
  AnswerValue,
  Question,
  QuestionRenderer as DomainQuestionRenderer,
  RendererContext,
} from '../../domain/types';
import type { QuestionGradeResult } from '../../core/grading/result-types';
import { CategorisationQuestion } from './CategorisationQuestion';
import { CodeAnnotationQuestion } from './CodeAnnotationQuestion';
import { CodeCompletionQuestion } from './CodeCompletionQuestion';
import { MatchingQuestion } from './MatchingQuestion';
import { MatrixQuestion } from './MatrixQuestion';
import { MultiSelectQuestion } from './MultiSelectQuestion';
import { SingleSelectQuestion } from './SingleSelectQuestion';
import { VisualChoiceQuestion } from './VisualChoiceQuestion';
import { VisualCompletionQuestion } from './VisualCompletionQuestion';

/**
 * The React-side question renderer registry.
 *
 * This registry is deliberately separate from the course-independent domain
 * registry in `src/domain/registry.ts`: it maps stable question-type IDs to
 * React components and never knows about courses. `asDomainRenderer` bridges
 * a registered component into the domain `QuestionRenderer` contract so a
 * host that resolves renderers through the Task 2 registry can still obtain
 * a React element; the domain registry itself stays free of React imports.
 */

export type RendererMode = 'exam' | 'review';

export interface QuestionRendererProps<Q extends Question = Question> {
  question: Q;
  answer: AnswerValue;
  onChange: (next: AnswerValue) => void;
  mode: RendererMode;
  /** Grading feedback; only ever rendered in review mode. */
  feedback?: QuestionGradeResult;
  /** Stable DOM-id prefix; defaults to the question id. */
  idPrefix?: string;
}

export type QuestionRendererComponent<Q extends Question = Question> = ComponentType<
  QuestionRendererProps<Q>
>;

const renderers = new Map<string, QuestionRendererComponent<Question>>();

/** Registers or replaces the renderer for one question type. */
export function registerQuestionRenderer(
  type: string,
  component: QuestionRendererComponent<Question>,
): void {
  if (!type.trim()) throw new Error('Renderer type must be a non-empty string');
  renderers.set(type, component);
}

/** Resolves the renderer for a question type; unknown types yield undefined. */
export function getQuestionRenderer(type: string): QuestionRendererComponent<Question> | undefined {
  return renderers.get(type);
}

/*
 * Default registrations. Each family component is authored for its own
 * question shape; the registry owns the invariant that a type maps to a
 * component that accepts exactly that type, so the widening cast lives here
 * and nowhere else.
 */
const defaultRenderers: ReadonlyArray<[string, QuestionRendererComponent<Question>]> = [
  ['single-select', SingleSelectQuestion as QuestionRendererComponent<Question>],
  ['multi-select', MultiSelectQuestion as QuestionRendererComponent<Question>],
  ['matrix', MatrixQuestion as QuestionRendererComponent<Question>],
  ['matching', MatchingQuestion as QuestionRendererComponent<Question>],
  ['categorisation', CategorisationQuestion as QuestionRendererComponent<Question>],
  ['code-completion', CodeCompletionQuestion as QuestionRendererComponent<Question>],
  ['code-annotation', CodeAnnotationQuestion as QuestionRendererComponent<Question>],
  ['visual-choice', VisualChoiceQuestion as QuestionRendererComponent<Question>],
  ['visual-completion', VisualCompletionQuestion as QuestionRendererComponent<Question>],
];

defaultRenderers.forEach(([type, component]) => registerQuestionRenderer(type, component));

/**
 * Adapts a React renderer component into the domain `QuestionRenderer`
 * contract. The caller supplies `onChange` (and optionally `feedback` and
 * `idPrefix`) through the domain `RendererContext`; the returned function
 * produces a React element for the question.
 */
export function asDomainRenderer(
  component: QuestionRendererComponent<Question>,
): DomainQuestionRenderer {
  return (props) => {
    const context: RendererContext = props.context;
    const mode: RendererMode = context.mode === 'review' ? 'review' : 'exam';
    const onChange =
      typeof context.onChange === 'function' ? (context.onChange as (next: AnswerValue) => void) : () => undefined;
    const feedback =
      'feedback' in context && context.feedback !== undefined && context.feedback !== null
        ? (context.feedback as QuestionGradeResult)
        : undefined;
    const idPrefix = typeof context.idPrefix === 'string' ? context.idPrefix : undefined;
    return createElement(component, {
      question: props.question,
      answer: props.answer,
      onChange,
      mode,
      ...(feedback === undefined ? {} : { feedback }),
      ...(idPrefix === undefined ? {} : { idPrefix }),
    });
  };
}
