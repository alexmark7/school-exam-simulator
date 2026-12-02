export type SchemaVersion = 1;
export type { QuestionType } from './question-types';

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

export type ProvenanceSource = 'reconstructed' | 'repaired' | 'generated';

export interface Provenance {
  source: ProvenanceSource;
  note?: string;
  sourceRefs?: string[];
  confidence?: 'observed' | 'inferred' | 'assumed';
}

export interface Topic {
  id: string;
  title: string;
  description?: string;
  courseId?: string;
}

export interface Course {
  id: string;
  title: string;
  description?: string;
  isSynthetic?: boolean;
  defaultLanguage?: string;
  supportedLanguages?: string[];
  topics: Topic[];
  blueprintIds: string[];
  examIds?: string[];
}

export interface ScoringConfiguration {
  defaultPoints: number;
  partialCredit?: boolean;
  [key: string]: JsonValue | undefined;
}

export interface ExamBlueprint {
  id: string;
  courseId: string;
  title: string;
  durationMinutes?: number;
  language?: string;
  questionIds?: string[];
  pageQuestionIds?: string[][];
  scoring: ScoringConfiguration;
}

export interface MaterialBase {
  id: string;
  type: string;
  title?: string;
  description?: string;
}

export interface TextMaterial extends MaterialBase {
  type: 'text';
  content: string;
}

export interface CodeMaterial extends MaterialBase {
  type: 'code';
  language: string;
  content: string;
}

export interface TableMaterial extends MaterialBase {
  type: 'table';
  columns: string[];
  rows: Array<{ id: string; cells: string[] }>;
}

export interface DiagramMaterial extends MaterialBase {
  type: 'diagram';
  nodes: Array<Record<string, JsonValue>>;
  edges?: Array<Record<string, JsonValue>>;
}

export interface UmlClass {
  name: string;
  x: number;
  y: number;
  abstract?: boolean;
  fields?: string[];
  methods?: string[];
}

export interface UmlRelation {
  from: string;
  to: string;
  kind: 'association' | 'aggregation' | 'composition' | 'generalization';
  fromMultiplicity?: string;
  toMultiplicity?: string;
  navigable?: boolean;
  vertical?: boolean;
}

export interface UmlMaterial extends MaterialBase {
  type: 'uml';
  title: string;
  classes: UmlClass[];
  relations: UmlRelation[];
}

export interface ImageMaterial extends MaterialBase {
  type: 'image';
  src: string;
  alt: string;
}

export interface MathMaterial extends MaterialBase {
  type: 'math';
  content: string;
}

export interface BrowserPreviewMaterial extends MaterialBase {
  type: 'browser-preview';
  tiles: Array<Record<string, JsonValue>>;
  viewport?: { width: number; height: number };
}

export type Material =
  | TextMaterial
  | CodeMaterial
  | TableMaterial
  | DiagramMaterial
  | UmlMaterial
  | ImageMaterial
  | MathMaterial
  | BrowserPreviewMaterial;

export interface Option {
  id: string;
  label: string;
  description?: string;
}

export interface MatrixRow {
  id: string;
  label: string;
  graded?: boolean;
  sourceNote?: string;
}

export interface MatchingTile {
  id: string;
  label: string;
  [key: string]: JsonValue | undefined;
}

export interface Category {
  id: string;
  label: string;
  [key: string]: JsonValue | undefined;
}

export interface CodeSlot {
  id: string;
  placeholder?: string;
  acceptedAlternatives?: string[];
  [key: string]: JsonValue | undefined;
}

export interface AnnotationTarget {
  id: string;
  label?: string;
  start?: number;
  end?: number;
  [key: string]: JsonValue | undefined;
}

export interface LayoutCell {
  id: string;
  row: number;
  column: number;
  rowSpan?: number;
  columnSpan?: number;
  [key: string]: JsonValue | undefined;
}

export type GradingMode =
  | 'exact'
  | 'any'
  | 'all'
  | 'per-row'
  | 'matching'
  | 'categorisation'
  | 'code-slots'
  | 'annotation'
  | 'visual-choice'
  | 'visual-completion'
  | 'ungraded';

export interface GradingRule {
  mode: GradingMode;
  expected?: JsonValue;
  acceptedAlternatives?: JsonValue[];
  maxPoints: number;
  partialCredit?: boolean;
  sourceNote?: string;
  [key: string]: JsonValue | undefined;
}

export interface QuestionBase {
  id: string;
  courseId: string;
  prompt: string;
  promptDa?: string;
  topics: string[];
  provenance: Provenance;
  material?: Material;
  materials?: Material[];
  difficulty?: 'introductory' | 'intermediate' | 'advanced' | string;
  grading: GradingRule;
  explanation?: string;
  /** Generated practice: the learning objective, stored separately from the learner-visible prompt. */
  learningObjective?: string;
  /** Generated practice: the reproducible seed used to derive this item. */
  generationSeed?: string;
}

export interface SingleSelectQuestion extends QuestionBase {
  type: 'single-select';
  options: Option[];
}

export interface MultiSelectQuestion extends QuestionBase {
  type: 'multi-select';
  options: Option[];
}

export interface MatrixQuestion extends QuestionBase {
  type: 'matrix';
  rows: MatrixRow[];
  columns: string[];
}

export interface MatchingQuestion extends QuestionBase {
  type: 'matching';
  fragments: MatchingTile[];
  targets: MatchingTile[];
  allowReuse?: boolean;
  oneToOne?: boolean;
}

export interface CategorisationQuestion extends QuestionBase {
  type: 'categorisation';
  tiles: MatchingTile[];
  categories: Category[];
  allowReuse?: boolean;
}

export interface CodeCompletionQuestion extends QuestionBase {
  type: 'code-completion';
  code: string;
  /** Optional syntax label shown beside the inline code; renderers show a generic label when absent. */
  language?: string;
  slots: CodeSlot[];
  inputMode?: 'typed';
  /** Reusable drag-and-drop token bank shown beside the code. */
  tokens?: MatchingTile[];
  /** Whether one token may fill more than one slot. */
  allowTokenReuse?: boolean;
}

export interface CodeAnnotationQuestion extends QuestionBase {
  type: 'code-annotation';
  code: string;
  /** Optional syntax label shown beside the code; renderers show a generic label when absent. */
  language?: string;
  targets: AnnotationTarget[];
  annotations: MatchingTile[];
}

export interface VisualChoiceOption {
  id: string;
  label: string;
  /** Per-choice visual layout geometry for sketch-style answer options. */
  layout?: LayoutCell[];
  [key: string]: JsonValue | LayoutCell[] | undefined;
}

export interface VisualChoiceQuestion extends QuestionBase {
  type: 'visual-choice';
  choices: VisualChoiceOption[];
  layout?: LayoutCell[];
}

export interface VisualCompletionQuestion extends QuestionBase {
  type: 'visual-completion';
  tiles: MatchingTile[];
  cells: LayoutCell[];
}

export type Question =
  | SingleSelectQuestion
  | MultiSelectQuestion
  | MatrixQuestion
  | MatchingQuestion
  | CategorisationQuestion
  | CodeCompletionQuestion
  | CodeAnnotationQuestion
  | VisualChoiceQuestion
  | VisualCompletionQuestion;

export type AnswerValue =
  | null
  | string
  | string[]
  | { [key: string]: string | string[] | null | undefined };

export interface QuestionBank {
  id: string;
  courseId: string;
  version: number;
  questions: Question[];
}

export interface ExamPage {
  id: string;
  title: string;
  questionIds: string[];
  materials?: Material[];
  materialIds?: string[];
  practiceGroup?: string;
}

export interface Exam {
  id: string;
  courseId: string;
  blueprintId: string;
  title: string;
  version: number;
  practiceOnly?: boolean;
  practiceSelection?: { sourceExamId: string; topicIds: string[] };
  pages: ExamPage[];
}

export interface Attempt {
  id: string;
  courseId: string;
  examId: string;
  examVersion?: number;
  examSnapshot?: Exam;
  answers: Record<string, AnswerValue>;
  resumePosition?: { pageIndex: number; questionId?: string };
  elapsedSeconds?: number;
  flaggedQuestionIds?: string[];
  status: 'in-progress' | 'submitted';
  result?: JsonValue;
}

export interface ImportBundle {
  schemaVersion: SchemaVersion;
  course: Course;
  blueprints: ExamBlueprint[];
  questionBanks: QuestionBank[];
  exams: Exam[];
  attempts?: Attempt[];
}

export interface CourseRegistration extends Course {
  blueprints: ExamBlueprint[];
  questionBanks: QuestionBank[];
  exams: Exam[];
  attempts?: Attempt[];
}

export interface RendererContext {
  mode: 'exam' | 'review';
  [key: string]: unknown;
}

export interface QuestionRendererProps {
  question: Question;
  answer: AnswerValue;
  context: RendererContext;
}

export type QuestionRenderer =
  | ((props: QuestionRendererProps) => unknown)
  | { render(question: Question, answer: AnswerValue, context: RendererContext): unknown };

export interface GradeResult {
  points: number;
  maxPoints: number;
  correct: boolean;
  acceptedAnswers?: JsonValue[];
  explanation?: string;
}

export type QuestionGrader =
  | ((question: Question, answer: AnswerValue) => GradeResult)
  | { grade(question: Question, answer: AnswerValue): GradeResult };
