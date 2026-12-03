import { describe, expect, it } from 'vitest';
import fingerprints from '../../src/data/content-fingerprints.json';
import { listCourses } from '../../src/domain/course-registry';
import {
  collectRegisteredContent,
  fingerprintGenerator,
  fingerprintQuestion,
} from '../../src/core/exams/fingerprint';

const stored = fingerprints as { questions: Record<string, string>; generators: Record<string, string> };

describe('shipped content fingerprints', () => {
  const { questions, generators } = collectRegisteredContent(listCourses());

  it('records at least every question that shipped before drawn exams', () => {
    expect(Object.keys(stored.questions).length).toBeGreaterThan(200);
  });

  it.each(Object.entries(stored.questions))('question %s keeps its meaning', (id, fingerprint) => {
    const question = questions.get(id);
    expect(question, `Question ${id} was removed; keep shipped questions registered`).toBeDefined();
    expect(
      fingerprintQuestion(question!),
      `Question ${id} changed meaning; give the changed question a new ID`,
    ).toBe(fingerprint);
  });

  it.each(Object.entries(stored.generators))('generator %s keeps its output', (id, fingerprint) => {
    const generator = generators.get(id);
    expect(generator, `Generator ${id} was removed; keep shipped generator versions registered`).toBeDefined();
    expect(
      fingerprintGenerator(generator!),
      `Generator ${id} changed output; ship the change as a new version`,
    ).toBe(fingerprint);
  });

  it('ignores wording but not answers', () => {
    const [first] = questions.values();
    expect(fingerprintQuestion({ ...first, prompt: 'Reworded', promptDa: 'Omformuleret' })).toBe(
      fingerprintQuestion(first),
    );
    expect(
      fingerprintQuestion({ ...first, grading: { ...first.grading, expected: '__changed__' } }),
    ).not.toBe(fingerprintQuestion(first));
  });

  it('freezes the displayed code and answer text of a seeded template even when its grade key stays the same', () => {
    const generator = sampleTemplate('System.out.println(1);', '1');
    expect(fingerprintGenerator(generator)).not.toBe(fingerprintGenerator(
      sampleTemplate('System.out.println(2);', '2'),
    ));
  });

  it('detects changes to typed grading inputs even when the expected answer is unchanged', () => {
    const question = questions.get('web1.web.css.23-design-systems.button-focus-rule');
    if (question?.type !== 'code-completion') throw new Error('Expected a typed CSS question');
    const original = fingerprintQuestion(question);
    const slots = question.slots.map((slot) => ({ ...slot, acceptedAlternatives: undefined }));
    expect(fingerprintQuestion({ ...question, slots })).not.toBe(original);
    expect(fingerprintQuestion({ ...question, inputMode: undefined })).not.toBe(original);
    expect(fingerprintQuestion({ ...question, language: 'java' })).not.toBe(original);
  });

  it('detects changed WEB1 scenario answer content even when the IDs and grading are unchanged', () => {
    const scenario = generators.get('web1.scenario.page-01@1')!;
    const changed = {
      ...scenario,
      build(seed: string, instanceId: string) {
        const instance = scenario.build(seed, instanceId);
        return {
          ...instance,
          questions: instance.questions.map((question) => {
            if (question.type !== 'matching') return question;
            return { ...question, fragments: question.fragments.map((tile) => ({ ...tile, label: `${tile.label} changed` })) };
          }),
        };
      },
    };
    expect(fingerprintGenerator(changed)).not.toBe(fingerprintGenerator(scenario));
  });
});

function sampleTemplate(code: string, answer: string) {
  const sample = [...collectRegisteredContent(listCourses()).questions.values()].find((q) => q.type === 'single-select')!;
  return {
    id: 'template@1',
    topics: sample.topics,
    typeKey: 'single-select' as const,
    build: (_seed: string, id: string) => ({
      questions: [{
        ...sample, id,
        material: { id: `${id}.code`, type: 'code' as const, language: 'java' as const, content: code },
        options: sample.options.map((option) => option.id === sample.grading.expected ? { ...option, label: answer } : option),
      }],
      verify: { language: 'java' as const, code, expectedOutput: answer },
    }),
  };
}
