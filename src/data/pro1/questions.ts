import type {
  CategorisationQuestion,
  CodeCompletionQuestion,
  MatrixQuestion,
  Material,
  Question,
  SingleSelectQuestion,
} from '../../domain/types';

export interface TopicContent {
  id: string;
  title: string;
  refresher: string;
  mock: Question[];
  practice: Question[];
}

const courseId = 'pro1';

/** Authors questions for one topic and records the specific notes used for each one. */
export function questionsFor(topic: string, ...notes: string[]) {
  const base = (slug: string, prompt: string, explanation: string) => ({
    id: `${courseId}.${topic}.${slug}`,
    courseId,
    topics: [`${courseId}.${topic}`],
    prompt,
    explanation,
    provenance: {
      source: 'generated' as const,
      note: 'Original practice question based on the semester Java notes.',
      sourceRefs: notes.map((name) => `Semester 1 Java notes / Java Components / ${name}`),
    },
  });

  return {
    choice(
      slug: string,
      prompt: string,
      labels: string[],
      answer: number,
      explanation: string,
      snippet?: string | Material,
    ): Question {
      const common = base(slug, prompt, explanation);
      const options = labels.map((label, index) => ({ id: `option-${index + 1}`, label }));
      const question: SingleSelectQuestion = {
        ...common,
        type: 'single-select',
        options,
        grading: { mode: 'exact', maxPoints: 1, expected: options[answer - 1].id },
        ...(snippet ? {
          material: typeof snippet === 'string'
            ? { id: `${common.id}.snippet`, type: 'code', language: 'java', content: snippet }
            : snippet,
        } : {}),
      };
      return question;
    },
    complete(
      slug: string,
      prompt: string,
      code: string,
      labels: string[],
      answers: Record<string, number>,
      explanation: string,
    ): CodeCompletionQuestion {
      const tokens = labels.map((label, index) => ({ id: `token-${index + 1}`, label }));
      return {
        ...base(slug, prompt, explanation),
        type: 'code-completion',
        code,
        language: 'java',
        tokens,
        slots: Object.keys(answers).map((id) => ({ id })),
        grading: {
          mode: 'code-slots',
          maxPoints: 1,
          partialCredit: true,
          expected: Object.fromEntries(
            Object.entries(answers).map(([slot, index]) => [slot, tokens[index - 1].id]),
          ),
        },
      };
    },
    matrix(
      slug: string,
      prompt: string,
      statements: [label: string, answer: 'True' | 'False'][],
      explanation: string,
    ): MatrixQuestion {
      const rows = statements.map(([label], index) => ({ id: `row-${index + 1}`, label }));
      return {
        ...base(slug, prompt, explanation),
        type: 'matrix',
        columns: ['True', 'False'],
        rows,
        grading: {
          mode: 'per-row',
          maxPoints: 1,
          partialCredit: true,
          expected: Object.fromEntries(rows.map(({ id }, index) => [id, statements[index][1]])),
        },
      };
    },
    categorise(
      slug: string,
      prompt: string,
      labels: string[],
      examples: [label: string, category: number][],
      explanation: string,
    ): CategorisationQuestion {
      const categories = labels.map((label, index) => ({ id: `category-${index + 1}`, label }));
      const tiles = examples.map(([label], index) => ({ id: `example-${index + 1}`, label }));
      return {
        ...base(slug, prompt, explanation),
        type: 'categorisation',
        categories,
        tiles,
        allowReuse: true,
        grading: {
          mode: 'categorisation',
          maxPoints: 1,
          partialCredit: true,
          expected: Object.fromEntries(
            tiles.map(({ id }, index) => [id, categories[examples[index][1] - 1].id]),
          ),
        },
      };
    },
  };
}
