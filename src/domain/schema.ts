import { z } from 'zod';
import { QUESTION_TYPES } from './question-types';
import type { JsonValue } from './types';

const nonEmptyId = z.string().trim().min(1);
const jsonValueSchema: z.ZodType<JsonValue> = z.lazy(
  () =>
    z.union([
      z.string(),
      z.number().finite(),
      z.boolean(),
      z.null(),
      z.array(jsonValueSchema),
      z.record(z.string(), jsonValueSchema),
    ]) as z.ZodType<JsonValue>,
);

const answerValueSchema = z.union([
  z.null(),
  z.string(),
  z.array(z.string()),
  z.record(z.string(), z.union([z.string(), z.array(z.string()), z.null(), z.undefined()])),
]);

const provenanceSchema = z
  .object({
    source: z.enum(['reconstructed', 'repaired', 'generated']),
    note: z.string().optional(),
    sourceRefs: z.array(z.string().min(1)).optional(),
    confidence: z.enum(['observed', 'inferred', 'assumed']).optional(),
  })
  .strict();

const materialBaseSchema = z.object({
  id: nonEmptyId,
  title: z.string().optional(),
  titleDa: z.string().optional(),
  description: z.string().optional(),
});

const materialSchemas = [
  materialBaseSchema.extend({ type: z.literal('text'), content: z.string(), contentDa: z.string().optional() }),
  materialBaseSchema.extend({
    type: z.literal('code'),
    language: z.string().trim().min(1),
    content: z.string(),
  }),
  materialBaseSchema.extend({
    type: z.literal('table'),
    columns: z.array(z.string()),
    rows: z.array(z.object({ id: nonEmptyId, cells: z.array(z.string()) }).passthrough()),
  }),
  materialBaseSchema.extend({
    type: z.literal('diagram'),
    nodes: z.array(z.record(z.string(), jsonValueSchema)),
    edges: z.array(z.record(z.string(), jsonValueSchema)).optional(),
  }),
  materialBaseSchema.extend({
    type: z.literal('uml'),
    title: nonEmptyId,
    classes: z.array(z.object({
      name: nonEmptyId,
      x: z.number().int().nonnegative(),
      y: z.number().int().nonnegative(),
      abstract: z.boolean().optional(),
      fields: z.array(z.string()).optional(),
      methods: z.array(z.string()).optional(),
    })).min(1),
    relations: z.array(z.object({
      from: nonEmptyId,
      to: nonEmptyId,
      kind: z.enum(['association', 'aggregation', 'composition', 'generalization']),
      fromMultiplicity: z.string().optional(),
      toMultiplicity: z.string().optional(),
      navigable: z.boolean().optional(),
      vertical: z.boolean().optional(),
    })),
  }),
  materialBaseSchema.extend({ type: z.literal('image'), src: z.string().min(1), alt: z.string() }),
  materialBaseSchema.extend({ type: z.literal('math'), content: z.string() }),
  materialBaseSchema.extend({
    type: z.literal('browser-preview'),
    tiles: z.array(z.record(z.string(), jsonValueSchema)),
    viewport: z.object({ width: z.number().positive(), height: z.number().positive() }).optional(),
  }),
] as const;

export const materialSchema = z.discriminatedUnion('type', materialSchemas);

const optionSchema = z.object({ id: nonEmptyId, label: z.string(), description: z.string().optional() }).passthrough();
const matrixRowSchema = z
  .object({ id: nonEmptyId, label: z.string(), graded: z.boolean().optional(), sourceNote: z.string().optional() })
  .passthrough();
const tileSchema = z.object({ id: nonEmptyId, label: z.string() }).catchall(jsonValueSchema);
const categorySchema = z.object({ id: nonEmptyId, label: z.string() }).catchall(jsonValueSchema);
const slotSchema = z
  .object({
    id: nonEmptyId,
    placeholder: z.string().optional(),
    acceptedAlternatives: z.array(z.string()).optional(),
  })
  .catchall(jsonValueSchema);
const annotationTargetSchema = z
  .object({
    id: nonEmptyId,
    label: z.string().optional(),
    start: z.number().int().nonnegative().optional(),
    end: z.number().int().nonnegative().optional(),
  })
  .catchall(jsonValueSchema);
const layoutCellSchema = z
  .object({
    id: nonEmptyId,
    row: z.number().int().nonnegative(),
    column: z.number().int().nonnegative(),
    rowSpan: z.number().int().positive().optional(),
    columnSpan: z.number().int().positive().optional(),
    labelDa: z.string().optional(),
  })
  .catchall(jsonValueSchema);

const visualChoiceOptionSchema = tileSchema.extend({
  layout: z.array(layoutCellSchema).optional(),
});

export const gradingRuleSchema = z
  .object({
    mode: z.enum([
      'exact',
      'any',
      'all',
      'per-row',
      'matching',
      'categorisation',
      'code-slots',
      'annotation',
      'visual-choice',
      'visual-completion',
      'ungraded',
    ]),
    expected: jsonValueSchema.optional(),
    acceptedAlternatives: z.array(jsonValueSchema).optional(),
    maxPoints: z.number().finite().nonnegative(),
    partialCredit: z.boolean().optional(),
    sourceNote: z.string().optional(),
  })
  .catchall(jsonValueSchema);

const questionBaseSchema = z
  .object({
    id: nonEmptyId,
    courseId: nonEmptyId,
    prompt: z.string(),
    promptDa: z.string().trim().min(1).optional(),
    topics: z.array(nonEmptyId),
    provenance: provenanceSchema,
    material: materialSchema.optional(),
    materials: z.array(materialSchema).optional(),
    difficulty: z.string().optional(),
    grading: gradingRuleSchema,
    explanation: z.string().optional(),
    explanationDa: z.string().optional(),
    noteId: nonEmptyId.optional(),
    noteSection: z.string().optional(),
    fixedOrder: z.boolean().optional(),
    retired: z.boolean().optional(),
    learningObjective: z.string().optional(),
    generationSeed: z.string().optional(),
  })
  .passthrough();

const questionSchemas = [
  questionBaseSchema.extend({ type: z.literal(QUESTION_TYPES[0]), options: z.array(optionSchema).min(1) }),
  questionBaseSchema.extend({ type: z.literal(QUESTION_TYPES[1]), options: z.array(optionSchema).min(1) }),
  questionBaseSchema.extend({
    type: z.literal(QUESTION_TYPES[2]),
    rows: z.array(matrixRowSchema).min(1),
    columns: z.array(nonEmptyId).min(1),
    columnsDa: z.array(z.string()).optional(),
  }),
  questionBaseSchema.extend({
    type: z.literal(QUESTION_TYPES[3]),
    fragments: z.array(tileSchema).min(1),
    targets: z.array(tileSchema).min(1),
    allowReuse: z.boolean().optional(),
    oneToOne: z.boolean().optional(),
  }),
  questionBaseSchema.extend({
    type: z.literal(QUESTION_TYPES[4]),
    tiles: z.array(tileSchema).min(1),
    categories: z.array(categorySchema).min(1),
    allowReuse: z.boolean().optional(),
  }),
  questionBaseSchema.extend({
    type: z.literal(QUESTION_TYPES[5]),
    code: z.string(),
    language: z.string().trim().min(1).optional(),
    slots: z.array(slotSchema).min(1),
    inputMode: z.literal('typed').optional(),
    tokens: z.array(tileSchema).optional(),
    allowTokenReuse: z.boolean().optional(),
    codeCheck: z
      .object({ language: z.enum(['java', 'javascript']), harness: z.string().includes('{{answer') })
      .strict()
      .optional(),
  }),
  questionBaseSchema.extend({
    type: z.literal(QUESTION_TYPES[6]),
    code: z.string(),
    language: z.string().trim().min(1).optional(),
    targets: z.array(annotationTargetSchema).min(1),
    annotations: z.array(tileSchema).min(1),
    requiredPlacements: z.number().int().positive().optional(),
  }).refine(
    ({ requiredPlacements, targets, annotations }) =>
      requiredPlacements === undefined || requiredPlacements <= Math.min(targets.length, annotations.length),
    { path: ['requiredPlacements'], message: 'Required placements cannot exceed the available targets or markers' },
  ),
  questionBaseSchema.extend({
    type: z.literal(QUESTION_TYPES[7]),
    choices: z.array(visualChoiceOptionSchema).min(1),
    layout: z.array(layoutCellSchema).optional(),
  }),
  questionBaseSchema.extend({
    type: z.literal(QUESTION_TYPES[8]),
    tiles: z.array(tileSchema).min(1),
    cells: z.array(layoutCellSchema).min(1),
  }),
] as const;

export const questionSchema = z.discriminatedUnion('type', questionSchemas);

export const topicSchema = z
  .object({
    id: nonEmptyId,
    title: z.string().min(1),
    description: z.string().optional(),
    courseId: nonEmptyId.optional(),
    drillOnly: z.boolean().optional(),
  })
  .strict();

export const courseSchema = z
  .object({
    id: nonEmptyId,
    title: z.string().min(1),
    description: z.string().optional(),
    isSynthetic: z.boolean().optional(),
    defaultLanguage: z.string().min(1).optional(),
    supportedLanguages: z.array(z.string().min(1)).optional(),
    topics: z.array(topicSchema),
    blueprintIds: z.array(nonEmptyId),
    examIds: z.array(nonEmptyId).optional(),
  })
  .strict();

export const blueprintSchema = z
  .object({
    id: nonEmptyId,
    courseId: nonEmptyId,
    title: z.string().min(1),
    durationMinutes: z.number().int().positive().optional(),
    language: z.string().min(1).optional(),
    questionIds: z.array(nonEmptyId).optional(),
    pageQuestionIds: z.array(z.array(nonEmptyId)).optional(),
    scoring: z
      .object({ defaultPoints: z.number().finite().nonnegative(), partialCredit: z.boolean().optional() })
      .catchall(jsonValueSchema),
  })
  .passthrough();

export const questionBankSchema = z
  .object({ id: nonEmptyId, courseId: nonEmptyId, version: z.number().int().positive(), questions: z.array(questionSchema) })
  .passthrough();

export const examPageSchema = z
  .object({
    id: nonEmptyId,
    title: z.string().min(1),
    questionIds: z.array(nonEmptyId),
    materials: z.array(materialSchema).optional(),
    materialIds: z.array(nonEmptyId).optional(),
    practiceGroup: nonEmptyId.optional(),
  })
  .passthrough();

const idList = z.array(nonEmptyId);

const questionOrderSchema = z
  .object({
    options: idList.optional(),
    rows: idList.optional(),
    columns: z.array(z.number().int().nonnegative()).optional(),
    fragments: idList.optional(),
    targets: idList.optional(),
    tiles: idList.optional(),
    categories: idList.optional(),
    choices: idList.optional(),
    tokens: idList.optional(),
    annotations: idList.optional(),
  })
  .strict();

const examDrawSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('blueprint'), blueprintId: nonEmptyId }).strict(),
  z
    .object({
      kind: z.literal('drill'),
      topicIds: z.array(nonEmptyId).min(1),
      noteIds: z.array(nonEmptyId).optional(),
      size: z.number().int().positive(),
    })
    .strict(),
]);

const generatedRefSchema = z.object({ generatorId: nonEmptyId, seed: nonEmptyId }).strict();

export const examSchema = z
  .object({
    id: nonEmptyId,
    courseId: nonEmptyId,
    blueprintId: nonEmptyId,
    title: z.string().min(1),
    version: z.number().int().positive(),
    practiceOnly: z.boolean().optional(),
    practiceSelection: z.object({ sourceExamId: nonEmptyId, topicIds: z.array(nonEmptyId).min(1) }).optional(),
    pages: z.array(examPageSchema).min(1),
    draw: examDrawSchema.optional(),
    seed: nonEmptyId.optional(),
    order: z.record(z.string(), questionOrderSchema).optional(),
    generated: z.array(generatedRefSchema).optional(),
  })
  .passthrough();

export const attemptSchema = z
  .object({
    id: nonEmptyId,
    courseId: nonEmptyId,
    examId: nonEmptyId,
    examVersion: z.number().int().positive().optional(),
    examSnapshot: examSchema.optional(),
    answers: z.record(z.string(), answerValueSchema),
    resumePosition: z
      .object({ pageIndex: z.number().int().nonnegative(), questionId: nonEmptyId.optional() })
      .optional()
      .catch(undefined),
    elapsedSeconds: z.number().finite().nonnegative().optional(),
    flaggedQuestionIds: z.array(nonEmptyId).optional(),
    status: z.enum(['in-progress', 'submitted']),
    result: jsonValueSchema.optional(),
  })
  .passthrough();

export const importBundleSchema = z
  .object({
    schemaVersion: z.literal(1),
    course: courseSchema,
    blueprints: z.array(blueprintSchema),
    questionBanks: z.array(questionBankSchema),
    exams: z.array(examSchema),
    attempts: z.array(attemptSchema).optional(),
  });

export type ImportBundleInput = z.input<typeof importBundleSchema>;
