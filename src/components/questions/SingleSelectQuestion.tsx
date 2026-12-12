import type { SingleSelectQuestion as SingleSelectModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import { Bilingual } from './answer-controls';
import { danish, englishLabel } from './danish';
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
  const language = question.material?.type === 'code' ? question.material.language : undefined;

  return (
    <div className="option-list" role="radiogroup" aria-labelledby={`${prefix}-prompt`}>
      {question.options.map((option, index) => {
        const inputId = `${prefix}-option-${option.id}`;
        const english = englishLabel(option.label, option.labelDa);
        const translation = danish(english, option.labelDa);
        const letter = formatOptionLetter(index, option.label);
        const labelledBy = option.description !== undefined ? `${inputId}-en ${inputId}-desc` : `${inputId}-en`;
        return (
          <label
            key={option.id}
            className="option"
            data-option-id={option.id}
            data-selected={selected === option.id ? 'true' : undefined}
          >
            <input
              type="radio"
              id={inputId}
              name={`${prefix}-choice`}
              value={option.id}
              aria-labelledby={translation ? labelledBy : undefined}
              aria-describedby={translation ? `${inputId}-da` : undefined}
              checked={selected === option.id}
              onChange={() => onChange(option.id)}
            />
            <span className="option-body">
              {letter !== null ? (
                <span className="option-letter" aria-hidden="true">
                  {letter}
                </span>
              ) : null}
              <Bilingual
                className="option-label"
                en={option.label}
                da={option.labelDa}
                enId={`${inputId}-en`}
                daId={`${inputId}-da`}
                formatCode
                language={language}
              />
              {option.description !== undefined ? (
                <span className="option-description" id={`${inputId}-desc`}>
                  {option.description}
                </span>
              ) : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}
