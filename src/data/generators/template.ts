import { rngFromSeed, type Rng } from '../../core/random';
import type { GeneratedInstance, QuestionGenerator } from '../../domain/types';
import { poolBuilder } from '../pools/builders';
import { notesManifest } from '../pools/notes-manifest';
import type { T } from '../pools/types';

interface TemplateQuestion {
  prompt: T;
  explanation: T;
  /** The result shown on the correct answer. Result values are the same in both languages. */
  answer: string;
  distractors: string[];
  /** Code shown to the learner. */
  code: string;
  language?: 'java' | 'javascript' | 'css' | 'html';
  /** Executable code: Java statements inside main, a JS module, or an async browser function body returning the result. */
  verifyCode?: string;
}

export function template(
  family: string,
  noteId: string,
  section: string,
  language: NonNullable<GeneratedInstance['verify']>['language'],
  build: (rng: Rng) => TemplateQuestion,
  version: 1 | 2 | 3 = 1,
): QuestionGenerator {
  const note = notesManifest.find(({ id }) => id === noteId);
  if (!note) throw new Error(`Unknown source note ${noteId} for ${family}`);
  const { courseId, topicIds: topics } = note;
  return {
    id: `${courseId}.gen.${family}@${version}`,
    noteId,
    topics,
    typeKey: 'single-select',
    build(seed, instanceId) {
      const rng = rngFromSeed(seed);
      const { prompt, explanation, answer, distractors, code, language: displayLanguage, verifyCode } = build(rng);
      const options = rng.shuffle([...new Set([answer, ...distractors])]);
      if (options.length < 3) throw new Error(`${family} produced fewer than three distinct answers for ${seed}`);
      const question = poolBuilder(courseId, noteId, topics).single({
        slug: family,
        section,
        prompt,
        explanation,
        options: options.map((label) => ({ en: label, da: label })),
        answer: options.indexOf(answer),
        code,
        language: displayLanguage ?? (language === 'browser' ? 'javascript' : language),
      });
      return {
        questions: [{ ...question, id: instanceId, material: { ...question.material!, id: `${instanceId}.code` } }],
        verify: { language, code: verifyCode ?? code, expectedOutput: answer },
      };
    },
  };
}

/** Register the shipped instance alongside the revision used by new draws. */
export function revisedTemplate(
  family: string,
  noteId: string,
  section: string,
  language: NonNullable<GeneratedInstance['verify']>['language'],
  build: (rng: Rng, revised: boolean) => TemplateQuestion,
): QuestionGenerator[] {
  return [
    { ...template(family, noteId, section, language, (rng) => build(rng, false)), retired: true },
    template(family, noteId, section, language, (rng) => build(rng, true), 2),
  ];
}
