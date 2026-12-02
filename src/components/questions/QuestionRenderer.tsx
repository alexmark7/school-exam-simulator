import { createElement } from 'react';
import { getQuestionRenderer, type QuestionRendererProps } from './renderer-registry';
import { MaterialView } from './CodeBlock';
import { AnswerReview } from '../results/AnswerReview';

/**
 * The generic question shell.
 *
 * Renders the prompt, the question's own materials, the family renderer
 * resolved from the registry (or an accessible fallback for unknown types),
 * and - only in review mode with feedback present - the answer review block.
 * In strict exam mode nothing keyed to the answer key, provenance, or
 * correctness is ever rendered, even if a host wrongly passes feedback.
 */
export function QuestionRenderer({
  question,
  answer,
  onChange,
  mode,
  feedback,
  idPrefix,
}: QuestionRendererProps) {
  const prefix = idPrefix ?? question.id;
  const FamilyRenderer = getQuestionRenderer(question.type);

  return (
    <article className="question" data-question-id={question.id} data-question-type={question.type} data-mode={mode}>
      <h3 className="question-prompt" id={`${prefix}-prompt`}>
        {question.prompt}
      </h3>
      {question.promptDa ? (
        <p className="question-prompt-translation" lang="da">{question.promptDa}</p>
      ) : null}
      {question.material !== undefined ? (
        <MaterialView material={question.material} idPrefix={`${prefix}-material`} />
      ) : null}
      {(question.materials ?? []).map((material) => (
        <MaterialView key={material.id} material={material} idPrefix={`${prefix}-material-${material.id}`} />
      ))}
      {/* The family renderer is a stable, module-level component resolved
          from the registry; rendering it through createElement keeps the
          lookup dynamic without creating a component during render. */}
      {FamilyRenderer !== undefined
        ? createElement(FamilyRenderer, {
            question,
            answer,
            onChange,
            mode,
            // Strict exam mode drops feedback at this boundary: family
            // renderers never even receive it before submission. Every family
            // additionally gates on its own `mode === 'review'`.
            feedback: mode === 'review' ? feedback : undefined,
            idPrefix: prefix,
          })
        : (
          <p
            role="note"
            className="unsupported-question"
            aria-label="This question type is not supported by this version of the app, so it cannot be answered here."
          >
            This question type is not supported by this version of the app, so it cannot be answered
            here.
          </p>
        )}
      {mode === 'review' && feedback !== undefined ? (
        <AnswerReview question={question} feedback={feedback} />
      ) : null}
    </article>
  );
}
