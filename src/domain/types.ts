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
  /** Offered as a topic drill but never drawn into a full mock. */
  drillOnly?: boolean;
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
  /** Danish display title; the English title and any content stay unchanged. */
  titleDa?: string;
  description?: string;
}

export interface TextMaterial extends MaterialBase {
  type: 'text';
  content: string;
  contentDa?: string;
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
  labelDa?: string;
  description?: string;
}

export interface MatrixRow {
  id: string;
  label: string;
  labelDa?: string;
  graded?: boolean;
  sourceNote?: string;
}

export interface MatchingTile {
  id: string;
  label: string;
  labelDa?: string;
  [key: string]: JsonValue | undefined;
}

export interface Category {
  id: string;
  label: string;
  labelDa?: string;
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
  /** Danish display label for the cell; the English label stays unchanged. */
  labelDa?: string;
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
  explanationDa?: string;
  /** The vault note this question tests, e.g. `java.26-exceptions`. */
  noteId?: string;
  /** The H2 section of that note the question covers. */
  noteSection?: string;
  /** Option order carries meaning, so drawn exams never shuffle it. */
  fixedOrder?: boolean;
  /** Kept only so old attempts resolve; never drawn into new exams. */
  retired?: boolean;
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
  columnsDa?: string[];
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
  /**
   * Offline check for typed answers. `harness` contains `{{answer}}` (or
   * `{{answer:<slotId>}}`) and must exit non-zero on wrong behaviour. Never rendered.
   */
  codeCheck?: { language: 'java' | 'javascript'; harness: string };
}

export interface CodeAnnotationQuestion extends QuestionBase {
  type: 'code-annotation';
  code: string;
  /** Optional syntax label shown beside the code; renderers show a generic label when absent. */
  language?: string;
  targets: AnnotationTarget[];
  annotations: MatchingTile[];
  /** Number of placements requested when fewer than the available markers or targets are needed. */
  requiredPlacements?: number;
}

export interface VisualChoiceOption {
  id: string;
  label: string;
  labelDa?: string;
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

/** Shuffled ID order per collection of one question; `columns` is an index permutation. */
export interface QuestionOrder {
  options?: string[];
  rows?: string[];
  columns?: number[];
  fragments?: string[];
  targets?: string[];
  tiles?: string[];
  categories?: string[];
  choices?: string[];
  tokens?: string[];
  annotations?: string[];
}

/** A generated instance, rebuilt from its versioned generator and seed. */
export interface GeneratedRef {
  generatorId: string;
  seed: string;
}

export type ExamDraw =
  | { kind: 'blueprint'; blueprintId: string }
  | { kind: 'drill'; topicIds: string[]; noteIds?: string[]; size: number };

export interface Exam {
  id: string;
  courseId: string;
  blueprintId: string;
  title: string;
  version: number;
  practiceOnly?: boolean;
  practiceSelection?: { sourceExamId: string; topicIds: string[] };
  pages: ExamPage[];
  /** Set on definitions that are drawn fresh for every attempt. */
  draw?: ExamDraw;
  /** Set once drawn; a drawn exam with a seed is never drawn again. */
  seed?: string;
  order?: Record<string, QuestionOrder>;
  generated?: GeneratedRef[];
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

/** Question types plus `typed`, which is code completion answered by typing. */
export type TypeKey = Question['type'] | 'typed';

export interface GeneratedInstance {
  questions: Question[];
  materials?: Material[];
  /** A scenario's own page title, e.g. the case name. */
  title?: string;
  /** Executable reference for the offline template checker. */
  verify?: { language: 'java' | 'javascript' | 'browser'; code: string; expectedOutput: string };
}

/**
 * A versioned source of seeded questions. The ID carries the version
 * (`…@1`); once a version has shipped its output is frozen by the
 * fingerprint test, and a fix ships as a new version.
 */
export interface QuestionGenerator {
  id: string;
  topics: string[];
  noteId?: string;
  /** Available to rebuild saved attempts, but excluded from new pool draws. */
  retired?: boolean;
  /** `case` generators fill a whole scenario page; the rest yield one question. */
  typeKey: TypeKey | 'case';
  build(seed: string, instanceId: string): GeneratedInstance;
}

export type GeneratorMap = ReadonlyMap<string, QuestionGenerator>;

/** A vault note a question pool is written against. */
export interface NoteInfo {
  id: string;
  title: string;
  topicIds: string[];
}

/** One page of a drawn exam: where its questions come from and how many. */
export interface DrawPage {
  id: string;
  title: string;
  count: number;
  topicIds?: string[];
  noteIds?: string[];
  excludeTopicIds?: string[];
  minTypes?: Partial<Record<TypeKey, number>>;
  maxTypes?: Partial<Record<TypeKey, number>>;
  /** Fill the page from one case generator, picked at random. */
  scenario?: { generatorIds: string[] };
  /** Shown on the drawn page before any scenario materials, e.g. a refresher. */
  materials?: Material[];
}

export interface DrawBlueprint {
  id: string;
  pages: DrawPage[];
}

export interface CourseRegistration extends Course {
  blueprints: ExamBlueprint[];
  questionBanks: QuestionBank[];
  exams: Exam[];
  attempts?: Attempt[];
  /** Code-only extensions; never part of an import bundle. */
  generators?: GeneratorMap;
  drawBlueprints?: DrawBlueprint[];
  notes?: NoteInfo[];
}

/** The code-only parts of a registration, attached by `registerCourse`. */
export type CourseExtensions = Required<Pick<CourseRegistration, 'generators' | 'drawBlueprints' | 'notes'>>;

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
