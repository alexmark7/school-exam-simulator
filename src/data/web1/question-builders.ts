import type {
  CategorisationQuestion,
  CodeCompletionQuestion,
  Course,
  Exam,
  ExamBlueprint,
  ExamPage,
  GradingRule,
  MatchingQuestion,
  MatchingTile,
  MatrixQuestion,
  Material,
  MultiSelectQuestion,
  Option,
  Provenance,
  Question,
  QuestionBank,
  SingleSelectQuestion,
  VisualChoiceQuestion,
  VisualCompletionQuestion,
} from '../../domain/types';
import { reconstructedPromptDa } from './prompts-da';

/**
 * Small typed authoring helpers for WEB1 content. They add no behaviour: they
 * only keep the hand-authored reconstruction, archive, and generated data
 * compact and consistently shaped while the domain contracts stay the source
 * of truth.
 */

export const WEB1_COURSE_ID = 'web1';

export const web1Provenance = (source: Provenance['source'], note?: string, extra?: Omit<Provenance, 'source' | 'note'>): Provenance => ({
  source,
  ...(note === undefined ? {} : { note }),
  ...extra,
});

export const web1Grading = (mode: GradingRule['mode'], maxPoints: number, fields: Omit<GradingRule, 'mode' | 'maxPoints'> = {}): GradingRule => ({
  mode,
  maxPoints,
  ...fields,
});

interface BaseFields {
  prompt: string;
  topics: string[];
  provenance: Provenance;
  material?: Material;
  materials?: Material[];
  difficulty?: Question['difficulty'];
  explanation?: string;
}

export const web1Single = (
  id: string,
  fields: BaseFields & { options: Option[]; grading: GradingRule },
): SingleSelectQuestion => ({
  id,
  courseId: WEB1_COURSE_ID,
  type: 'single-select',
  prompt: fields.prompt,
  topics: fields.topics,
  provenance: fields.provenance,
  ...(fields.material === undefined ? {} : { material: fields.material }),
  ...(fields.materials === undefined ? {} : { materials: fields.materials }),
  ...(fields.difficulty === undefined ? {} : { difficulty: fields.difficulty }),
  grading: fields.grading,
  ...(fields.explanation === undefined ? {} : { explanation: fields.explanation }),
  options: fields.options,
});

export const web1Multi = (
  id: string,
  fields: BaseFields & { options: Option[]; grading: GradingRule },
): MultiSelectQuestion => ({
  id,
  courseId: WEB1_COURSE_ID,
  type: 'multi-select',
  prompt: fields.prompt,
  topics: fields.topics,
  provenance: fields.provenance,
  ...(fields.material === undefined ? {} : { material: fields.material }),
  ...(fields.materials === undefined ? {} : { materials: fields.materials }),
  ...(fields.difficulty === undefined ? {} : { difficulty: fields.difficulty }),
  grading: fields.grading,
  ...(fields.explanation === undefined ? {} : { explanation: fields.explanation }),
  options: fields.options,
});

export const web1Matrix = (
  id: string,
  fields: BaseFields & {
    rows: MatrixQuestion['rows'];
    columns: string[];
    grading: GradingRule;
  },
): MatrixQuestion => ({
  id,
  courseId: WEB1_COURSE_ID,
  type: 'matrix',
  prompt: fields.prompt,
  topics: fields.topics,
  provenance: fields.provenance,
  ...(fields.material === undefined ? {} : { material: fields.material }),
  ...(fields.materials === undefined ? {} : { materials: fields.materials }),
  ...(fields.difficulty === undefined ? {} : { difficulty: fields.difficulty }),
  grading: fields.grading,
  ...(fields.explanation === undefined ? {} : { explanation: fields.explanation }),
  rows: fields.rows,
  columns: fields.columns,
});

export const web1Matching = (
  id: string,
  fields: BaseFields & {
    fragments: MatchingTile[];
    targets: MatchingTile[];
    allowReuse?: boolean;
    oneToOne?: boolean;
    grading: GradingRule;
  },
): MatchingQuestion => ({
  id,
  courseId: WEB1_COURSE_ID,
  type: 'matching',
  prompt: fields.prompt,
  topics: fields.topics,
  provenance: fields.provenance,
  ...(fields.material === undefined ? {} : { material: fields.material }),
  ...(fields.materials === undefined ? {} : { materials: fields.materials }),
  ...(fields.difficulty === undefined ? {} : { difficulty: fields.difficulty }),
  grading: fields.grading,
  ...(fields.explanation === undefined ? {} : { explanation: fields.explanation }),
  fragments: fields.fragments,
  targets: fields.targets,
  ...(fields.allowReuse === undefined ? {} : { allowReuse: fields.allowReuse }),
  ...(fields.oneToOne === undefined ? {} : { oneToOne: fields.oneToOne }),
});

export const web1Categorisation = (
  id: string,
  fields: BaseFields & {
    tiles: MatchingTile[];
    categories: MatchingTile[];
    allowReuse?: boolean;
    grading: GradingRule;
  },
): CategorisationQuestion => ({
  id,
  courseId: WEB1_COURSE_ID,
  type: 'categorisation',
  prompt: fields.prompt,
  topics: fields.topics,
  provenance: fields.provenance,
  ...(fields.material === undefined ? {} : { material: fields.material }),
  ...(fields.materials === undefined ? {} : { materials: fields.materials }),
  ...(fields.difficulty === undefined ? {} : { difficulty: fields.difficulty }),
  grading: fields.grading,
  ...(fields.explanation === undefined ? {} : { explanation: fields.explanation }),
  tiles: fields.tiles,
  categories: fields.categories,
  ...(fields.allowReuse === undefined ? {} : { allowReuse: fields.allowReuse }),
});

export const web1CodeCompletion = (
  id: string,
  fields: BaseFields & {
    code: string;
    slots: CodeCompletionQuestion['slots'];
    tokens?: MatchingTile[];
    allowTokenReuse?: boolean;
    grading: GradingRule;
  },
): CodeCompletionQuestion => ({
  id,
  courseId: WEB1_COURSE_ID,
  type: 'code-completion',
  prompt: fields.prompt,
  topics: fields.topics,
  provenance: fields.provenance,
  ...(fields.material === undefined ? {} : { material: fields.material }),
  ...(fields.materials === undefined ? {} : { materials: fields.materials }),
  ...(fields.difficulty === undefined ? {} : { difficulty: fields.difficulty }),
  grading: fields.grading,
  ...(fields.explanation === undefined ? {} : { explanation: fields.explanation }),
  code: fields.code,
  slots: fields.slots,
  ...(fields.tokens === undefined ? {} : { tokens: fields.tokens }),
  ...(fields.allowTokenReuse === undefined ? {} : { allowTokenReuse: fields.allowTokenReuse }),
});

export const web1VisualChoice = (
  id: string,
  fields: BaseFields & { choices: VisualChoiceQuestion['choices']; grading: GradingRule },
): VisualChoiceQuestion => ({
  id,
  courseId: WEB1_COURSE_ID,
  type: 'visual-choice',
  prompt: fields.prompt,
  topics: fields.topics,
  provenance: fields.provenance,
  ...(fields.material === undefined ? {} : { material: fields.material }),
  ...(fields.materials === undefined ? {} : { materials: fields.materials }),
  ...(fields.difficulty === undefined ? {} : { difficulty: fields.difficulty }),
  grading: fields.grading,
  ...(fields.explanation === undefined ? {} : { explanation: fields.explanation }),
  choices: fields.choices,
});

export const web1VisualCompletion = (
  id: string,
  fields: BaseFields & { tiles: MatchingTile[]; cells: VisualCompletionQuestion['cells']; grading: GradingRule },
): VisualCompletionQuestion => ({
  id,
  courseId: WEB1_COURSE_ID,
  type: 'visual-completion',
  prompt: fields.prompt,
  topics: fields.topics,
  provenance: fields.provenance,
  ...(fields.material === undefined ? {} : { material: fields.material }),
  ...(fields.materials === undefined ? {} : { materials: fields.materials }),
  ...(fields.difficulty === undefined ? {} : { difficulty: fields.difficulty }),
  grading: fields.grading,
  ...(fields.explanation === undefined ? {} : { explanation: fields.explanation }),
  tiles: fields.tiles,
  cells: fields.cells,
});

export const web1Bank = (id: string, questions: Question[]): QuestionBank => ({
  id,
  courseId: WEB1_COURSE_ID,
  version: 1,
  questions: questions.map((question) => ({
    ...question,
    promptDa: question.promptDa ?? reconstructedPromptDa(question.id),
  })),
});

export const web1Page = (id: string, title: string, questionIds: string[], materials?: Material[]): ExamPage => ({
  id,
  title,
  questionIds,
  ...(materials === undefined || materials.length === 0 ? {} : { materials }),
});

export const web1Exam = (id: string, blueprintId: string, title: string, pages: ExamPage[]): Exam => ({
  id,
  courseId: WEB1_COURSE_ID,
  blueprintId,
  title,
  version: 1,
  pages,
});

export const web1Blueprint = (
  id: string,
  title: string,
  durationMinutes: number,
  pageQuestionIds: string[][],
): ExamBlueprint => ({
  id,
  courseId: WEB1_COURSE_ID,
  title,
  durationMinutes,
  language: 'en',
  pageQuestionIds,
  scoring: { defaultPoints: 1, partialCredit: true },
});

export const web1CourseBase = (blueprintIds: string[], examIds: string[], topics: Course['topics']): Course => ({
  id: WEB1_COURSE_ID,
  title: 'WEB1 Web Development',
  description:
    'Reconstructed WEB1 practice course built from photographed WISEflow exam pages and the course note archive. This is a reconstruction, not an official exam copy.',
  defaultLanguage: 'en',
  topics,
  blueprintIds,
  examIds,
});

export const option = (id: string, label: string, description?: string): Option => ({
  id,
  label,
  ...(description === undefined ? {} : { description }),
});

export const tile = (id: string, label: string, extra?: Record<string, string | number>): MatchingTile => ({
  id,
  label,
  ...(extra ?? {}),
});
