import { describe, expect, it } from 'vitest';
import { codeTokens, sameCode } from '../../src/core/grading/code-tokens';
import { gradeQuestion } from '../../src/core/grading/grader';
import type { CodeCompletionQuestion } from '../../src/domain/types';

describe('codeTokens', () => {
  it('keeps Java tokenisation: spacing is free, strings and operators are not', () => {
    expect(sameCode('java', 'if (seats<1) {throw new X("seats");}', 'if (seats < 1) { throw new X("seats"); }')).toBe(true);
    expect(sameCode('java', 'x = "a b";', 'x = "a  b";')).toBe(false);
    expect(sameCode('java', 'a >>>= 2', 'a >> >= 2')).toBe(false);
    expect(codeTokens('java', 'list.add(1.5f);')).toEqual(['list', '.', 'add', '(', '1.5f', ')', ';']);
  });

  it('normalises JavaScript quotes and keeps strict operators distinct', () => {
    expect(sameCode('javascript', "const x = 'a';", 'const x="a";')).toBe(true);
    expect(sameCode('javascript', "const x = 'a';", 'const x = "b";')).toBe(false);
    expect(sameCode('javascript', 'a===b', 'a==b')).toBe(false);
    expect(sameCode('javascript', "const s = 'it\"s';", 'const s = "it\\"s";')).toBe(false);
    expect(codeTokens('javascript', 'const f = (a) => a?.b ?? a ** 2;')).toEqual(
      ['const', 'f', '=', '(', 'a', ')', '=>', 'a', '?.', 'b', '??', 'a', '**', '2', ';'],
    );
    expect(codeTokens('javascript', 'msg = `Hi ${name}!`;')).toEqual(['msg', '=', '`Hi ${name}!`', ';']);
  });

  it('treats CSS case-insensitively and makes the last semicolon optional', () => {
    expect(sameCode('css', 'color:RED;', 'color: red')).toBe(true);
    expect(sameCode('css', '.card { font-size: 1.5rem; }', '.card{font-size:1.5REM}')).toBe(true);
    expect(sameCode('css', '.Card { color: red }', '.card { color: red }')).toBe(false);
    expect(sameCode('css', 'margin: 1.5rem', 'margin: 1.5 rem')).toBe(false);
    expect(codeTokens('css', 'font-size: 1.5rem;')).toEqual(['font-size', ':', '1.5rem']);
  });

  it('normalises HTML tag and attribute names, quotes and whitespace between tags', () => {
    expect(sameCode('html', "<INPUT type='email' required>", '<input type="email" required>')).toBe(true);
    expect(sameCode('html', '<ul>\n  <li>One</li>\n</ul>', '<ul><li>One</li></ul>')).toBe(true);
    expect(sameCode('html', '<a href="a.html">', '<a href="b.html">')).toBe(false);
    expect(sameCode('html', "href='index.html'", 'href="index.html"')).toBe(true);
    expect(sameCode('html', '<p>Hello world</p>', '<p>Hello  world</p>')).toBe(true);
  });

  it('falls back to trimmed exact comparison for other languages', () => {
    expect(sameCode('json', ' {"a": 1} ', '{"a": 1}')).toBe(true);
    expect(sameCode(undefined, '{"a": 1}', '{"a":1}')).toBe(false);
  });
});

describe('typed code-completion grading', () => {
  it('grades a typed JavaScript slot by tokens', () => {
    const question: CodeCompletionQuestion = {
      id: 'demo.js.typed',
      courseId: 'demo',
      prompt: 'Declare x.',
      topics: ['demo.js'],
      points: 1,
      provenance: { source: 'generated' },
      type: 'code-completion',
      inputMode: 'typed',
      language: 'javascript',
      code: '{{decl}}',
      slots: [{ id: 'decl' }],
      grading: { mode: 'code-slots', maxPoints: 1, expected: { decl: "const x = 'a';" } },
    } as CodeCompletionQuestion;
    expect(gradeQuestion(question, { decl: 'const x="a"; ' }).correct).toBe(true);
    expect(gradeQuestion(question, { decl: 'let x = "a";' }).correct).toBe(false);
  });
});
