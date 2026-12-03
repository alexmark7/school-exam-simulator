import { describe, expect, it } from 'vitest';
import { resolveExamQuestions } from '../../src/core/exams/exam-selection';
import { getCourse } from '../../src/domain/course-registry';
import type { Question } from '../../src/domain/types';
import { allPools } from '../../src/data/pools';
import { missingDanish } from '../../src/data/pools/danish';
import { pro1AnswersDa } from '../../src/data/pro1/answers-da';
import { web1AnswersDa } from '../../src/data/web1/answers-da';
import pending from './danish-pending.json';

const GENERATOR_SEEDS = ['danish-1', 'danish-2', 'danish-3', 'danish-4', 'danish-5'];

/**
 * Questions a learner can meet today, by a stable key: every non-retired bank
 * question, every question of a fixed learner exam, and what every generator
 * builds, keyed `<generator ID><suffix>` (e.g. `web1.scenario.page-01@1.q01`).
 */
function reachableQuestions(): Array<{ id: string; question: Question }> {
  return ['pro1', 'web1'].flatMap((courseId) => {
    const course = getCourse(courseId)!;
    const live = course.questionBanks.flatMap((bank) => bank.questions.filter((question) => !question.retired));
    const fixed = course.exams
      .filter((exam) => !exam.draw && !exam.practiceOnly)
      .flatMap((exam) => resolveExamQuestions(exam, course.questionBanks));
    const generated = [...(course.generators?.values() ?? [])].flatMap((generator) =>
      GENERATOR_SEEDS.flatMap((seed) =>
        generator.build(seed, 'instance').questions.map((question) => ({
          id: question.id.replace(/^instance/, generator.id),
          question,
        })),
      ),
    );
    return [...[...live, ...fixed].map((question) => ({ id: question.id, question })), ...generated];
  });
}

describe('Danish completeness', () => {
  it('fills every Danish field of every pool question', () => {
    const gaps = allPools
      .flatMap((pool) => pool.questions)
      .map((question) => [question.id, missingDanish(question)] as const)
      .filter(([, missing]) => missing.length > 0);
    expect(gaps).toEqual([]);
  });

  it('only the questions listed in danish-pending.json still lack Danish, and the list is current', () => {
    const lacking = [
      ...new Set(
        reachableQuestions()
          .filter(({ question }) => missingDanish(question).length > 0)
          .map(({ id }) => id),
      ),
    ].sort();
    expect(lacking, 'Update tests/data/danish-pending.json: remove translated IDs, never add new ones').toEqual(
      [...pending].sort(),
    );
  });

  it('never lets a pool question wait for Danish', () => {
    const poolIds = new Set(allPools.flatMap((pool) => pool.questions.map(({ id }) => id)));
    expect(pending.filter((id) => poolIds.has(id))).toEqual([]);
  });

  it('flags a missing option translation but not a code tile', () => {
    const question = {
      id: 'x', courseId: 'x', topics: ['x'], provenance: { source: 'generated' }, prompt: 'P', promptDa: 'P',
      type: 'matching', grading: { mode: 'matching', maxPoints: 1 },
      fragments: [{ id: 'f', label: 'x = 1;', code: true }], targets: [{ id: 't', label: 'Assignment' }],
    } as Question;
    expect(missingDanish(question)).toEqual(['targets.t']);
  });
});

describe('Danish overlays', () => {
  const overlays = { pro1: pro1AnswersDa, web1: web1AnswersDa };

  it.each(Object.entries(overlays))('%s: every entry names a real field and is translated', (courseId, overlay) => {
    const course = getCourse(courseId)!;
    const byId = new Map(course.questionBanks.flatMap((bank) => bank.questions.map((question) => [question.id, question] as const)));
    const problems: string[] = [];
    Object.entries(overlay).forEach(([id, fields]) => {
      const question = byId.get(id);
      if (!question) return problems.push(`${id}: unknown question`);
      const english = { ...question, promptDa: undefined, explanationDa: undefined, columnsDa: undefined } as Question;
      const paths = new Set(missingDanish(stripDanish(english)));
      Object.entries(fields).forEach(([path, value]) => {
        if (!paths.has(path)) problems.push(`${id}: unknown field ${path}`);
        if (!value.trim() || value.trim() === 'TODO') problems.push(`${id}: ${path} is not translated`);
      });
    });
    expect(problems).toEqual([]);
  });
});

function stripDanish(question: Question): Question {
  const strip = <Item extends object>(items: readonly Item[]) => items.map((item) => ({ ...item, labelDa: undefined }));
  const next = { ...question } as Record<string, unknown>;
  ['options', 'rows', 'fragments', 'targets', 'tiles', 'categories', 'annotations', 'choices'].forEach((key) => {
    if (Array.isArray(next[key])) next[key] = strip(next[key] as object[]);
  });
  return next as unknown as Question;
}

describe('WEB1 scenario labels', () => {
  it('never shows an English sentence as its Danish', () => {
    const english = /\b(the|a|an|is|it|to|of|and|on|opens|creates|cannot|must|has|nothing|specificity)\b/i;
    const leftovers = new Set<string>();
    const scenarios = [...getCourse('web1')!.generators!.values()]
      .filter(({ id }) => id.startsWith('web1.scenario.'));
    scenarios.forEach((generator) =>
      Array.from({ length: 40 }, (_, index) => `label-${index}`).forEach((seed) =>
        generator.build(seed, 'I').questions.forEach((question) => {
          const labels = 'options' in question ? question.options
            : question.type === 'matching' ? [...question.fragments.filter((tile) => !tile.code), ...question.targets]
            : question.type === 'categorisation' ? [...question.tiles, ...question.categories]
            : question.type === 'matrix' ? question.rows : [];
          labels
            .filter((item) => item.labelDa === item.label && /\s/.test(item.label.trim()) && english.test(item.label.replace(/<[^>]*>|"[^"]*"/g, '')))
            .forEach((item) => leftovers.add(item.label));
        }),
      ),
    );
    expect([...leftovers]).toEqual([]);
  });
});
