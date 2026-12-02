import { describe, expect, it } from 'vitest';
import { gradeQuestion } from '../../src/core/grading/grader';
import { poolBuilder } from '../../src/data/pools/builders';

const b = poolBuilder('pro1', 'java.26-exceptions', ['pro1.s09']);
const t = (en: string) => ({ en, da: `${en} (da)` });
const section = 'Try-Catch';

describe('poolBuilder', () => {
  it('names questions by course, note and slug and records note, section and Danish', () => {
    const question = b.single({
      slug: 'demo', section, prompt: t('Pick one'), options: [t('A'), t('B')], answer: 1, explanation: t('Because'),
    });
    expect(question).toMatchObject({
      id: 'pro1.java.26-exceptions.demo',
      courseId: 'pro1',
      noteId: 'java.26-exceptions',
      noteSection: section,
      topics: ['pro1.s09'],
      prompt: 'Pick one',
      promptDa: 'Pick one (da)',
      explanation: 'Because',
      explanationDa: 'Because (da)',
    });
    expect(question.type === 'single-select' && question.options[1]).toEqual({ id: 'option-2', label: 'B', labelDa: 'B (da)' });
    expect(gradeQuestion(question, 'option-2').correct).toBe(true);
  });

  it('rejects a section the note does not have and an unknown note', () => {
    expect(() => b.single({ slug: 'x', section: 'Nope', prompt: t('P'), options: [t('A'), t('B')], answer: 0, explanation: t('E') }))
      .toThrow(/section/);
    expect(() => poolBuilder('pro1', 'java.99-nothing', ['pro1.s09'])).toThrow(/note/);
  });

  it('builds output questions whose prompt asks what is printed and whose options read the same in Danish', () => {
    const question = b.output({
      slug: 'out', section, code: 'System.out.print("A");', options: ['A', 'B'], answer: 0, explanation: t('E'),
    });
    expect(question.prompt).toMatch(/^What is printed\?/);
    expect(question.type === 'single-select' && question.options[0]).toMatchObject({ label: 'A', labelDa: 'A' });
    expect(question.material).toMatchObject({ type: 'code', language: 'java', content: 'System.out.print("A");' });
    const logged = poolBuilder('web1', 'web.js.14-strings', ['web1.js-variables-scope']).output({
      slug: 'log', section: poolSection('web.js.14-strings'), code: 'console.log(1);', options: ['1', '2'], answer: 0, explanation: t('E'),
      language: 'javascript',
    });
    expect(logged.prompt).toMatch(/^What is logged\?/);
  });

  it('builds a bug question with one target per code line and only the buggy line keyed', () => {
    const question = b.bug({
      slug: 'bug', section, prompt: t('Find the bug'), code: 'int a = 1;\n\nint b = a / 0;', line: 3, explanation: t('E'),
    });
    if (question.type !== 'code-annotation') throw new Error('expected annotation');
    expect(question.targets.map((target) => target.label)).toEqual(['Line 1', 'Line 3']);
    expect(question.code.slice(question.targets[1].start, question.targets[1].end)).toBe('int b = a / 0;');
    expect(question.annotations).toEqual([{ id: 'bug', label: 'The bug is here', labelDa: 'Fejlen er her' }]);
    expect(gradeQuestion(question, { 'line-3': 'bug' }).correct).toBe(true);
    expect(gradeQuestion(question, { 'line-1': 'bug' }).correct).toBe(false);
  });

  it('builds typed questions with alternatives and a code check, graded by tokens', () => {
    const question = b.typed({
      slug: 'typed', section, prompt: t('Catch it'), code: 'try { f(); } {{answer}}',
      expected: 'catch (Exception e) {}', alternatives: ['catch (Exception ex) {}'],
      codeCheck: 'class Main { public static void main(String[] a) { {{answer}} } }', explanation: t('E'),
    });
    if (question.type !== 'code-completion') throw new Error('expected code completion');
    expect(question).toMatchObject({ inputMode: 'typed', language: 'java', codeCheck: { language: 'java' } });
    expect(gradeQuestion(question, { answer: 'catch(Exception ex){}' }).correct).toBe(true);
  });

  it('builds matrix, match, categorise, tokens, annotate and multi questions with Danish on every label', () => {
    const matrix = b.matrix({ slug: 'm', section, prompt: t('P'), rows: [[t('R1'), 0], [t('R2'), 1]], columns: [t('True'), t('False')], explanation: t('E') });
    expect(matrix).toMatchObject({ columns: ['True', 'False'], columnsDa: ['True (da)', 'False (da)'] });
    expect(gradeQuestion(matrix, { 'row-1': 'True', 'row-2': 'False' }).correct).toBe(true);

    const match = b.match({ slug: 'match', section, prompt: t('P'), pairs: [[{ code: 'throw x;' }, t('Throws')], [t('Catch'), t('Handles')]], explanation: t('E') });
    if (match.type !== 'matching') throw new Error('expected matching');
    expect(match.fragments[0]).toMatchObject({ label: 'throw x;', code: true });
    expect(match.fragments[1]).toMatchObject({ label: 'Catch', labelDa: 'Catch (da)' });
    expect(gradeQuestion(match, { 'fragment-1': 'target-1', 'fragment-2': 'target-2' }).correct).toBe(true);

    const groups = b.categorise({ slug: 'cat', section, prompt: t('P'), categories: [t('Checked'), t('Unchecked')], items: [[t('IOException'), 0], [t('ArithmeticException'), 1]], explanation: t('E') });
    expect(gradeQuestion(groups, { 'item-1': 'category-1', 'item-2': 'category-2' }).correct).toBe(true);

    const tokens = b.tokens({ slug: 'tok', section, prompt: t('P'), code: '{{a}} new X();', tokens: ['throw', 'throws'], answers: { a: 0 }, explanation: t('E') });
    expect(gradeQuestion(tokens, { a: 'token-1' }).correct).toBe(true);

    const annotate = b.annotate({
      slug: 'ann', section, prompt: t('P'), code: 'try {\n  f();\n} finally {\n  g();\n}',
      targets: [{ text: 'try', label: 'try' }, { text: 'finally', label: 'finally' }], annotations: [t('Guarded code'), t('Cleanup')],
      answers: [0, 1], explanation: t('E'),
    });
    if (annotate.type !== 'code-annotation') throw new Error('expected annotation');
    expect(annotate.code.slice(annotate.targets[1].start, annotate.targets[1].end)).toBe('finally');
    expect(gradeQuestion(annotate, { 'target-1': 'annotation-1', 'target-2': 'annotation-2' }).correct).toBe(true);

    const multi = b.multi({ slug: 'multi', section, prompt: t('P'), options: [t('A'), t('B'), t('C')], answers: [0, 2], explanation: t('E') });
    expect(gradeQuestion(multi, ['option-1', 'option-3']).correct).toBe(true);
  });
});

function poolSection(noteId: string): string {
  return poolBuilder.sectionsOf(noteId)[0];
}
