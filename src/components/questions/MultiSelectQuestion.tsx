import type { MultiSelectQuestion as MultiSelectModel } from '../../domain/types';
import type { QuestionRendererProps } from './renderer-registry';
import { Bilingual } from './answer-controls';
import { danish, englishLabel } from './danish';
import { formatOptionLetter } from './drag-state';

/**
 * Multi-select renderer: native, independent checkboxes over stable option
 * IDs. The emitted array is always a fresh array in question display order;
 * the incoming answer is never mutated and duplicates are never produced.
 */
export function MultiSelectQuestion({
  question,
  answer,
  onChange,
  idPrefix,
}: QuestionRendererProps<MultiSelectModel>) {
  const prefix = idPrefix ?? question.id;
  const selected = Array.isArray(answer)
    ? answer.filter((value): value is string => typeof value === 'string')
    : [];
  const language = question.material?.type === 'code' ? question.material.language : undefined;

  const toggle = (optionId: string) => {
    const chosen = new Set(selected);
    if (chosen.has(optionId)) {
      chosen.delete(optionId);
    } else {
      chosen.add(optionId);
    }
    onChange(question.options.filter((option) => chosen.has(option.id)).map((option) => option.id));
  };

  return (
    <div className="option-list" role="group" aria-labelledby={`${prefix}-prompt`}>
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
            data-selected={selected.includes(option.id) ? 'true' : undefined}
          >
            <input
              type="checkbox"
              id={inputId}
              name={`${prefix}-choice`}
              value={option.id}
              aria-labelledby={translation ? labelledBy : undefined}
              aria-describedby={translation ? `${inputId}-da` : undefined}
              checked={selected.includes(option.id)}
              onChange={() => toggle(option.id)}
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
