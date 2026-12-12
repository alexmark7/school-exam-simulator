import type { AnswerValue, Question } from '../../domain/types';

/**
 * Pre-submission answer progress.
 *
 * Derives an honest per-question status from the stored answer value and the
 * question's public structure only. Grading rules and expected answers are
 * never consulted, so nothing about the answer key can leak into exam-mode
 * UI. The "complete" state means the required responses are present.
 */

export type AnswerProgress = 'unanswered' | 'partial' | 'complete';

/** The cleared answer value for one question family. */
export function emptyAnswerFor(question: Question): AnswerValue {
  if (question.type === 'multi-select') return [];
  if (question.type === 'categorisation') return {};
  return null;
}

function isFilled(value: unknown): boolean {
  return value !== null && value !== undefined &&
    (typeof value !== 'string' || value.trim().length > 0);
}

/** Record progress across the given keys up to the required number of responses. */
function recordProgress(answer: AnswerValue, keys: readonly string[], required = keys.length): AnswerProgress {
  if (answer === null || typeof answer !== 'object' || Array.isArray(answer)) {
    return required === 0 ? 'complete' : 'unanswered';
  }
  const record = answer as Record<string, unknown>;
  let filled = 0;
  keys.forEach((key) => {
    if (isFilled(record[key])) filled += 1;
  });
  if (filled === 0) return 'unanswered';
  return filled >= required ? 'complete' : 'partial';
}

/** The question's answer progress from its stored answer. */
export function answerProgress(question: Question, answer: AnswerValue): AnswerProgress {
  switch (question.type) {
    case 'multi-select':
      return Array.isArray(answer) && answer.length > 0 ? 'complete' : 'unanswered';
    case 'matrix':
      return recordProgress(
        answer,
        question.rows.filter((row) => row.graded !== false).map((row) => row.id),
      );
    case 'categorisation':
      return recordProgress(answer, question.tiles.map((tile) => tile.id));
    case 'matching':
      return recordProgress(answer, question.fragments.map((fragment) => fragment.id));
    case 'code-completion':
      return recordProgress(answer, question.slots.map((slot) => slot.id));
    case 'code-annotation':
      // Each marker can be placed once. The question may ask for only a subset of the placements.
      return recordProgress(
        answer,
        question.targets.map((target) => target.id),
        question.requiredPlacements ?? Math.min(question.targets.length, question.annotations.length),
      );
    case 'visual-completion':
      return recordProgress(answer, question.cells.map((cell) => cell.id));
    case 'single-select':
    case 'visual-choice':
      return typeof answer === 'string' && answer.length > 0 ? 'complete' : 'unanswered';
    default:
      return isFilled(answer) ? 'complete' : 'unanswered';
  }
}

/** The learner-facing label for one progress state. */
export function answerProgressLabel(progress: AnswerProgress): string {
  if (progress === 'complete') return 'Answered';
  if (progress === 'partial') return 'Partly answered';
  return 'Unanswered';
}
