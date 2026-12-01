import type { SingleSelectQuestion as SingleSelectModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import { formatOptionLetter } from './drag-state';

/**
 * Single-select renderer: a native radio group over stable option IDs.
 *
 * The DOM id of each option derives from the option's stable ID, so option
 * reordering never moves an answer. Position letters are decorative
 * (`aria-hidden`) and never part of the accessible name, the emitted answer,
 * or a grading decision. No answer-key order is assumed or read.
 */
export function SingleSelectQuestion({
  question,
  answer,
  onChange,
  idPrefix,
}: QuestionRendererProps<SingleSelectModel>) {
  const prefix = idPrefix ?? question.id;
  const selected = typeof answer === 'string' ? answer : null;

  return (
    <div className="option-list" role="radiogroup" aria-labelledby={`${prefix}-prompt`}>
      {question.options.map((option, index) => {
        const inputId = `${prefix}-option-${option.id}`;
        const letter = formatOptionLetter(index, option.label);
        return (
          <div key={option.id} className="option" data-option-id={option.id}>
            <input
              type="radio"
              id={inputId}
              name={`${prefix}-choice`}
              value={option.id}
              checked={selected === option.id}
              onChange={() => onChange(option.id)}
            />
            <label htmlFor={inputId}>
              {letter !== null ? (
                <span className="option-letter" aria-hidden="true">
                  {letter}
                </span>
              ) : null}
              <span className="option-label">{option.label}</span>
              {option.description !== undefined ? (
                <span className="option-description">{option.description}</span>
              ) : null}
            </label>
          </div>
        );
      })}
    </div>
  );
}
