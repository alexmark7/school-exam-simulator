import type { Question } from '../../domain/types';

const filled = (value: string | undefined) => typeof value === 'string' && value.trim() !== '';

/**
 * Fields a learner reads that need Danish. Code is never translated, so code
 * tiles (matching fragments marked `code`, code-completion tokens) and the
 * browser-output tiles of visual completion are exempt.
 */
export function missingDanish(question: Question): string[] {
  const missing: string[] = [];
  const need = (path: string, value: string | undefined) => {
    if (!filled(value)) missing.push(path);
  };
  need('promptDa', question.promptDa);
  if (filled(question.explanation)) need('explanationDa', question.explanationDa);
  switch (question.type) {
    case 'single-select':
    case 'multi-select':
      question.options.forEach((option) => need(`options.${option.id}`, option.labelDa));
      break;
    case 'matrix':
      question.rows.forEach((row) => need(`rows.${row.id}`, row.labelDa));
      question.columns.forEach((column, index) => need(`columns.${column}`, question.columnsDa?.[index]));
      break;
    case 'matching':
      question.fragments.filter((tile) => tile.code !== true).forEach((tile) => need(`fragments.${tile.id}`, tile.labelDa));
      question.targets.forEach((tile) => need(`targets.${tile.id}`, tile.labelDa));
      break;
    case 'categorisation':
      question.tiles.forEach((tile) => need(`tiles.${tile.id}`, tile.labelDa));
      question.categories.forEach((category) => need(`categories.${category.id}`, category.labelDa));
      break;
    case 'code-annotation':
      question.annotations.forEach((tile) => need(`annotations.${tile.id}`, tile.labelDa));
      break;
    case 'visual-choice':
      question.choices.forEach((choice) => need(`choices.${choice.id}`, choice.labelDa));
      break;
    default:
      break;
  }
  return missing;
}
