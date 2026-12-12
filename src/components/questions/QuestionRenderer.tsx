import { createElement } from 'react';
import { getQuestionRenderer, type QuestionRendererProps } from './renderer-registry';
import { MaterialView } from './CodeBlock';
import { AnswerReview } from '../results/AnswerReview';
import { FormattedText } from './FormattedText';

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
  const language = 'language' in question ? question.language
    : question.material?.type === 'code' ? question.material.language : undefined;
  const interaction = FamilyRenderer !== undefined
    ? createElement(FamilyRenderer, {
        question,
        answer,
        onChange,
        mode,
        feedback: mode === 'review' ? feedback : undefined,
        idPrefix: prefix,
      })
    : (
      <p
        role="note"
        className="unsupported-question"
        aria-label="This question type is not supported by this version of the app, so it cannot be answered here."
      >
        This question type is not supported by this version of the app, so it cannot be answered here.
      </p>
    );

  return (
    <article className="question" data-question-id={question.id} data-question-type={question.type} data-mode={mode}>
      <h3 className="question-prompt" id={`${prefix}-prompt`}>
        <FormattedText text={question.prompt} language={language} />
      </h3>
      {question.promptDa ? (
        <p className="question-prompt-translation" lang="da">
          <FormattedText text={question.promptDa} language={language} />
        </p>
      ) : null}
      {question.material !== undefined ? (
        <MaterialView material={question.material} idPrefix={`${prefix}-material`} />
      ) : null}
      {(question.materials ?? []).map((material) => (
        <MaterialView key={material.id} material={material} idPrefix={`${prefix}-material-${material.id}`} />
      ))}
      {mode === 'review' ? (
        <fieldset className="review-controls" disabled onDragStartCapture={(event) => event.preventDefault()}>
          <legend className="sr-only">Submitted answers</legend>
          {interaction}
        </fieldset>
      ) : interaction}
      {mode === 'review' && feedback !== undefined ? (
        <AnswerReview question={question} answer={answer} feedback={feedback} />
      ) : null}
    </article>
  );
}
