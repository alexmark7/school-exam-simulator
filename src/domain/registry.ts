import type { QuestionGrader, QuestionRenderer } from './types';

const renderers = new Map<string, QuestionRenderer>();
const graders = new Map<string, QuestionGrader>();

export function registerRenderer(type: string, renderer: QuestionRenderer): void {
  if (!type.trim()) throw new Error('Renderer type must be a non-empty string');
  renderers.set(type, renderer);
}

export function getRenderer(type: string): QuestionRenderer | undefined {
  return renderers.get(type);
}

export function registerGrader(type: string, grader: QuestionGrader): void {
  if (!type.trim()) throw new Error('Grader type must be a non-empty string');
  graders.set(type, grader);
}

export function getGrader(type: string): QuestionGrader | undefined {
  return graders.get(type);
}

export function clearQuestionRegistries(): void {
  renderers.clear();
  graders.clear();
}
