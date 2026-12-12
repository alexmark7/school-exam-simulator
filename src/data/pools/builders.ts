/**
 * Bilingual question builders for note pools. Every learner-facing text is a
 * `T = { en, da }`, so a pool cannot compile without its Danish. Code and
 * printed output stay as plain strings: they read the same in both languages.
 *
 * A builder is bound to one note: question IDs are
 * `<courseId>.<noteId>.<slug>`, and `section` must be one of the note's H2
 * headings in the manifest.
 */
import type {
  AnnotationTarget,
  CategorisationQuestion,
  CodeAnnotationQuestion,
  CodeCompletionQuestion,
  MatchingQuestion,
  MatchingTile,
  MatrixQuestion,
  MultiSelectQuestion,
  QuestionBase,
  SingleSelectQuestion,
} from '../../domain/types';
import { notesManifest } from './notes-manifest';
import type { NoteManifestEntry, T } from './types';

export type { NotePool, T } from './types';

type CodeLanguage = 'java' | 'javascript' | 'css' | 'html';

interface Common {
  slug: string;
  section: string;
  explanation: T;
  /** A subset of the note's topics, for notes that span two sessions. */
  topics?: string[];
}

interface Prompted extends Common {
  prompt: T;
}

export interface SingleArgs extends Prompted {
  options: T[];
  /** Index of the correct option. */
  answer: number;
  /** Code shown above the options. */
  code?: string;
  language?: CodeLanguage;
}

export interface MultiArgs extends Omit<SingleArgs, 'answer'> {
  answers: number[];
}

export interface MatrixArgs extends Prompted {
  /** Each statement with the index of its correct column. */
  rows: [T, number][];
  /** Defaults to True / False. */
  columns?: T[];
}

export interface MatchArgs extends Prompted {
  /** Left side (text or code) → the right-side description it belongs to. */
  pairs: [T | { code: string }, T][];
}

export interface CategoriseArgs extends Prompted {
  categories: T[];
  /** Each item with the index of its category. */
  items: [T, number][];
}

export interface TypedArgs extends Prompted {
  /** Code around the answer, with `{{<slot>}}` where the learner types. */
  code: string;
  expected: string;
  alternatives?: string[];
  /** Harness with `{{answer}}`; must exit non-zero on wrong behaviour. Required for Java and JavaScript. */
  codeCheck?: string;
  language?: CodeLanguage;
  /** Slot name used in `code`; defaults to `answer`. */
  slot?: string;
}

export interface TokensArgs extends Prompted {
  code: string;
  /** Code tokens in the bank. */
  tokens: string[];
  /** Slot → index of its token. */
  answers: Record<string, number>;
  language?: CodeLanguage;
}

export interface AnnotateArgs extends Prompted {
  code: string;
  /** Text to mark in the code (its `occurrence`-th match, default 1st) and a short name for it. */
  targets: { text: string; label: string; occurrence?: number }[];
  annotations: T[];
  /** Per target, the index of its annotation. */
  answers: number[];
  language?: CodeLanguage;
}

export interface OutputArgs extends Common {
  code: string;
  /** Possible outputs, exactly as printed. */
  options: string[];
  /** Localized prose labels for options that describe output rather than quote it. */
  optionLabelsDa?: Record<string, string>;
  answer: number;
  /** Extra context after "What is printed?". */
  prompt?: T;
  language?: CodeLanguage;
  /**
   * How `scripts/check-pool.ts` proves the keyed output. Default: run `code`
   * itself (Java statements are wrapped in a main method with java.util.*
   * imported). A string is a complete program to run instead; `false` skips
   * the run (only for code that cannot run outside a browser).
   */
  run?: string | false;
}

/** Output questions and how to run them, for `scripts/check-pool.ts`; never part of the question. */
export const outputRuns = new WeakMap<object, { language: CodeLanguage; code: string; run?: string | false; answer: string }>();

export interface BugArgs extends Prompted {
  code: string;
  /** 1-based line that holds the bug. */
  line: number;
  language?: CodeLanguage;
}

const manifestById = new Map<string, NoteManifestEntry>(notesManifest.map((note) => [note.id, note]));

function noteOf(noteId: string): NoteManifestEntry {
  const note = manifestById.get(noteId);
  if (!note) throw new Error(`Unknown note ${noteId}; run npm run notes:manifest`);
  return note;
}

const lettersOf = (text: string) => text.trim();

function located(code: string, text: string, occurrence = 1): { start: number; end: number } {
  let start = -1;
  for (let found = 0; found < occurrence; found += 1) {
    start = code.indexOf(text, start + 1);
    if (start === -1) throw new Error(`Annotation target "${text}" (occurrence ${occurrence}) is not in the code`);
  }
  return { start, end: start + text.length };
}

export function poolBuilder(courseId: string, noteId: string, topicIds: string[]) {
  const note = noteOf(noteId);
  if (note.courseId !== courseId) throw new Error(`Note ${noteId} belongs to ${note.courseId}, not ${courseId}`);
  const defaultLanguage: CodeLanguage = courseId === 'pro1' ? 'java' : 'javascript';
  const slugs = new Set<string>();

  function base(args: Common, prompt: T): Omit<QuestionBase, 'grading'> {
    if (!note.sections.includes(args.section)) {
      throw new Error(`Unknown section "${args.section}" for note ${noteId}; use one of: ${note.sections.join(' | ')}`);
    }
    if (slugs.has(args.slug)) throw new Error(`Duplicate slug ${args.slug} in ${noteId}`);
    slugs.add(args.slug);
    const topics = args.topics ?? topicIds;
    topics.forEach((topic) => {
      if (!note.topicIds.includes(topic)) throw new Error(`Topic ${topic} is not a topic of note ${noteId}`);
    });
    return {
      id: `${courseId}.${noteId}.${args.slug}`,
      courseId,
      topics,
      prompt: lettersOf(prompt.en),
      promptDa: lettersOf(prompt.da),
      explanation: args.explanation.en,
      explanationDa: args.explanation.da,
      noteId,
      noteSection: args.section,
      provenance: {
        source: 'generated',
        note: 'Original practice question written from the semester notes.',
        sourceRefs: [`Semester 1 notes / ${note.vaultPath}`],
      },
    };
  }

  const options = (labels: T[]) =>
    labels.map((label, index) => ({ id: `option-${index + 1}`, label: label.en, labelDa: label.da }));

  function codeMaterial(id: string, code: string | undefined, language: CodeLanguage) {
    return code === undefined ? {} : { material: { id: `${id}.code`, type: 'code' as const, language, content: code } };
  }

  function single(args: SingleArgs): SingleSelectQuestion {
    const common = base(args, args.prompt);
    const list = options(args.options);
    if (!list[args.answer]) throw new Error(`${common.id}: answer ${args.answer} is not an option`);
    return {
      ...common,
      type: 'single-select',
      options: list,
      ...codeMaterial(common.id, args.code, args.language ?? defaultLanguage),
      grading: { mode: 'exact', maxPoints: 1, expected: list[args.answer].id },
    };
  }

  return {
    single,

    multi(args: MultiArgs): MultiSelectQuestion {
      const common = base(args, args.prompt);
      const list = options(args.options);
      args.answers.forEach((answer) => {
        if (!list[answer]) throw new Error(`${common.id}: answer ${answer} is not an option`);
      });
      return {
        ...common,
        type: 'multi-select',
        options: list,
        ...codeMaterial(common.id, args.code, args.language ?? defaultLanguage),
        grading: { mode: 'all', maxPoints: 1, expected: args.answers.map((answer) => list[answer].id) },
      };
    },

    matrix(args: MatrixArgs): MatrixQuestion {
      const common = base(args, args.prompt);
      const columns = args.columns ?? [{ en: 'True', da: 'Sandt' }, { en: 'False', da: 'Falsk' }];
      const rows = args.rows.map(([label], index) => ({ id: `row-${index + 1}`, label: label.en, labelDa: label.da }));
      return {
        ...common,
        type: 'matrix',
        columns: columns.map(({ en }) => en),
        columnsDa: columns.map(({ da }) => da),
        rows,
        grading: {
          mode: 'per-row',
          maxPoints: 1,
          partialCredit: true,
          expected: Object.fromEntries(rows.map(({ id }, index) => {
            const column = columns[args.rows[index][1]];
            if (!column) throw new Error(`${common.id}: row ${index + 1} names a missing column`);
            return [id, column.en];
          })),
        },
      };
    },

    match(args: MatchArgs): MatchingQuestion {
      const common = base(args, args.prompt);
      const fragments: MatchingTile[] = args.pairs.map(([left], index) => ('code' in left
        ? { id: `fragment-${index + 1}`, label: left.code, code: true }
        : { id: `fragment-${index + 1}`, label: left.en, labelDa: left.da }));
      const targets: MatchingTile[] = args.pairs.map(([, right], index) => ({
        id: `target-${index + 1}`, label: right.en, labelDa: right.da,
      }));
      return {
        ...common,
        type: 'matching',
        fragments,
        // Never list the targets already lined up with their fragments.
        targets: [...targets.slice(1), targets[0]],
        oneToOne: true,
        grading: {
          mode: 'matching',
          maxPoints: 1,
          partialCredit: true,
          expected: Object.fromEntries(fragments.map(({ id }, index) => [id, targets[index].id])),
        },
      };
    },

    categorise(args: CategoriseArgs): CategorisationQuestion {
      const common = base(args, args.prompt);
      const categories = args.categories.map((label, index) => ({ id: `category-${index + 1}`, label: label.en, labelDa: label.da }));
      const tiles = args.items.map(([label], index) => ({ id: `item-${index + 1}`, label: label.en, labelDa: label.da }));
      return {
        ...common,
        type: 'categorisation',
        categories,
        tiles,
        allowReuse: true,
        grading: {
          mode: 'categorisation',
          maxPoints: 1,
          partialCredit: true,
          expected: Object.fromEntries(tiles.map(({ id }, index) => {
            const category = categories[args.items[index][1]];
            if (!category) throw new Error(`${common.id}: item ${index + 1} names a missing category`);
            return [id, category.id];
          })),
        },
      };
    },

    typed(args: TypedArgs): CodeCompletionQuestion {
      const common = base(args, args.prompt);
      const slot = args.slot ?? 'answer';
      const language = args.language ?? defaultLanguage;
      if (!args.code.includes(`{{${slot}}}`)) throw new Error(`${common.id}: code has no {{${slot}}} slot`);
      if (args.codeCheck !== undefined && !args.codeCheck.includes('{{answer')) {
        throw new Error(`${common.id}: codeCheck has no {{answer}} placeholder`);
      }
      const checked = language === 'java' || language === 'javascript';
      return {
        ...common,
        type: 'code-completion',
        inputMode: 'typed',
        language,
        code: args.code,
        slots: [{ id: slot, ...(args.alternatives?.length ? { acceptedAlternatives: args.alternatives } : {}) }],
        ...(checked && args.codeCheck !== undefined ? { codeCheck: { language, harness: args.codeCheck } } : {}),
        grading: { mode: 'code-slots', maxPoints: 1, expected: { [slot]: args.expected } },
      };
    },

    revisedTyped(args: TypedArgs, prompt: T, extraAlternatives: string[]): CodeCompletionQuestion[] {
      return [
        { ...this.typed(args), retired: true },
        this.typed({
          ...args,
          slug: `${args.slug}-v2`,
          prompt,
          alternatives: [...(args.alternatives ?? []), ...extraAlternatives],
        }),
      ];
    },

    tokens(args: TokensArgs): CodeCompletionQuestion {
      const common = base(args, args.prompt);
      const tokens = args.tokens.map((label, index) => ({ id: `token-${index + 1}`, label }));
      Object.keys(args.answers).forEach((slot) => {
        if (!args.code.includes(`{{${slot}}}`)) throw new Error(`${common.id}: code has no {{${slot}}} slot`);
      });
      return {
        ...common,
        type: 'code-completion',
        language: args.language ?? defaultLanguage,
        code: args.code,
        tokens,
        slots: Object.keys(args.answers).map((id) => ({ id })),
        grading: {
          mode: 'code-slots',
          maxPoints: 1,
          partialCredit: true,
          expected: Object.fromEntries(Object.entries(args.answers).map(([slot, index]) => {
            if (!tokens[index]) throw new Error(`${common.id}: slot ${slot} names a missing token`);
            return [slot, tokens[index].id];
          })),
        },
      };
    },

    annotate(args: AnnotateArgs): CodeAnnotationQuestion {
      const common = base(args, args.prompt);
      const targets: AnnotationTarget[] = args.targets.map((target, index) => ({
        id: `target-${index + 1}`,
        label: target.label,
        ...located(args.code, target.text, target.occurrence),
      }));
      const annotations = args.annotations.map((label, index) => ({ id: `annotation-${index + 1}`, label: label.en, labelDa: label.da }));
      if (args.answers.length !== targets.length) throw new Error(`${common.id}: one answer per target`);
      return {
        ...common,
        type: 'code-annotation',
        language: args.language ?? defaultLanguage,
        code: args.code,
        targets,
        annotations,
        grading: {
          mode: 'annotation',
          maxPoints: 1,
          partialCredit: true,
          expected: Object.fromEntries(targets.map(({ id }, index) => {
            const annotation = annotations[args.answers[index]];
            if (!annotation) throw new Error(`${common.id}: target ${index + 1} names a missing annotation`);
            return [id, annotation.id];
          })),
        },
      };
    },

    /** Output prediction: a single choice whose prompt asks what the code prints or logs. */
    output(args: OutputArgs): SingleSelectQuestion {
      const language = args.language ?? defaultLanguage;
      const ask: T = language === 'javascript'
        ? { en: 'What is logged?', da: 'Hvad bliver logget?' }
        : { en: 'What is printed?', da: 'Hvad bliver udskrevet?' };
      const prompt = args.prompt ? { en: `${ask.en} ${args.prompt.en}`, da: `${ask.da} ${args.prompt.da}` } : ask;
      const { run, optionLabelsDa, ...rest } = args;
      const question = single({
        ...rest,
        prompt,
        language,
        options: args.options.map((output) => ({ en: output, da: optionLabelsDa?.[output] ?? output })),
      });
      outputRuns.set(question, { language, code: args.code, run, answer: args.options[args.answer] });
      return question;
    },

    /** Spot the bug: the learner marks the one line that is wrong. */
    bug(args: BugArgs): CodeAnnotationQuestion {
      const common = base(args, args.prompt);
      const lines = args.code.split('\n');
      if (!lines[args.line - 1]?.trim()) throw new Error(`${common.id}: line ${args.line} is empty or missing`);
      let offset = 0;
      const targets: AnnotationTarget[] = [];
      lines.forEach((line, index) => {
        const indent = line.length - line.trimStart().length;
        const text = line.trim();
        if (text !== '') {
          targets.push({ id: `line-${index + 1}`, label: `Line ${index + 1}`, start: offset + indent, end: offset + indent + text.length });
        }
        offset += line.length + 1;
      });
      return {
        ...common,
        type: 'code-annotation',
        language: args.language ?? defaultLanguage,
        code: args.code,
        targets,
        annotations: [{ id: 'bug', label: 'The bug is here', labelDa: 'Fejlen er her' }],
        grading: { mode: 'annotation', maxPoints: 1, partialCredit: false, expected: { [`line-${args.line}`]: 'bug' } },
      };
    },
  };
}

/** The H2 sections a pool for `noteId` must cover. */
poolBuilder.sectionsOf = (noteId: string): string[] => noteOf(noteId).sections;
