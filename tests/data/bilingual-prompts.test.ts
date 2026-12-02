import { describe, expect, it } from 'vitest';
import { generateWeb1Mock } from '../../src/data/generate-web1-mock';
import { listCourses } from '../../src/domain/course-registry';

describe('bilingual question descriptions', () => {
  it('provides a distinct Danish prompt for every built-in question', () => {
    const questions = listCourses().flatMap((course) =>
      course.questionBanks.flatMap((bank) => bank.questions),
    );
    const untranslated = questions
      .filter(({ prompt, promptDa }) => !promptDa?.trim() || promptDa === prompt)
      .map(({ id }) => id);
    expect(untranslated).toEqual([]);
  });

  it('preserves generated WEB1 scenario values in the Danish prompts', () => {
    for (const seed of ['translation-check', 'translation-check-2']) {
      const { questions } = generateWeb1Mock(seed).bank;
      expect(questions.find(({ id }) => id === 'web1.gen.p06.q01')?.promptDa).toMatch(
        /formidler information/,
      );
      for (const [id, value] of [
        ['p01.q03', /"([^"]+)"/],
        ['p03.q01', /(\d+px)/],
        ['p06.q01', /([\w-]+\.jpg)/],
        ['p11.q01', /(\d+)(?:nd|rd|th) click/],
      ] as const) {
        const question = questions.find((entry) => entry.id === `web1.gen.${id}`);
        const generatedValue = question?.prompt.match(value)?.[1];
        expect(generatedValue).toBeTruthy();
        expect(question?.promptDa ?? '').toContain(generatedValue);
      }
    }
  });
});
