import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CodeBlock, CodeText } from '../../src/components/questions/CodeBlock';
import { FormattedText, OptionText } from '../../src/components/questions/FormattedText';
import { highlightCode } from '../../src/components/questions/code-syntax';

describe('highlightCode', () => {
  it.each([
    ['HTML', '<button disabled>OK</button>', 'button', 'syntax-tag'],
    ['css', '.notice { color: red; }', 'color', 'syntax-property'],
    ['  JS ', 'const total = 3;', 'const', 'syntax-keyword'],
    ['java', 'public class Demo {}', 'Demo', 'syntax-class-name'],
    ['json', '{"total": 3}', '"total"', 'syntax-property'],
  ])('uses the %s grammar', (language, code, text, className) => {
    expect(highlightCode(code, language)).toContainEqual(
      expect.objectContaining({
        start: code.indexOf(text),
        end: code.indexOf(text) + text.length,
        className: expect.stringContaining(className),
      }),
    );
  });

  it('keeps nested token ranges in source order using original UTF-16 offsets', () => {
    const code = 'const greeting = `Hello\r\n😀 ${name + 42}!`;\r\n';
    const tokens = highlightCode(code, 'js');
    let previousEnd = 0;
    for (const token of tokens) {
      expect(token.start).toBeGreaterThanOrEqual(previousEnd);
      expect(token.end).toBeGreaterThan(token.start);
      expect(token.end).toBeLessThanOrEqual(code.length);
      previousEnd = token.end;
    }

    expect(tokens).toContainEqual(
      expect.objectContaining({
        start: code.indexOf('42'),
        end: code.indexOf('42') + 2,
        className: expect.stringContaining('syntax-number'),
      }),
    );
    expect(tokens.some(({ start, end }) => code.slice(start, end) === 'Hello\r\n😀 ')).toBe(true);
  });

  it('infers clear snippets but leaves ambiguous or explicitly plain input alone', () => {
    expect(highlightCode('<p>Example</p>').length).toBeGreaterThan(0);
    expect(highlightCode('const total = 3;', 'unrecognised').length).toBeGreaterThan(0);
    expect(highlightCode('The learner should answer in English.', 'unrecognised')).toEqual([]);
    expect(highlightCode('The learner should answer in English.')).toEqual([]);
    expect(highlightCode('<p>Example</p>', 'plain')).toEqual([]);
    expect(highlightCode('const total = 3;', 'text')).toEqual([]);
  });
});

describe('CodeText', () => {
  it('clips a token around an interactive target while preserving gaps', () => {
    const tokens = [
      { start: 5, end: 15, className: 'syntax-string' },
      { start: 19, end: 21, className: 'syntax-number' },
    ];
    const { container } = render(
      <code>
        <CodeText code={'make("red '} tokens={tokens} />
        <button>blue</button>
        <CodeText code={'") + '} tokens={tokens} start={14} />
      </code>,
    );

    expect(container.querySelector('code')?.textContent).toBe('make("red blue") + ');
    expect(
      Array.from(container.querySelectorAll('.syntax-string'), (span) => span.textContent),
    ).toEqual(['"red ', '"']);
    expect(container.querySelector('button')?.childElementCount).toBe(0);
    expect(container.querySelector('.syntax-number')).toBeNull();
  });

  it('renders unstyled slices as bare text', () => {
    const { container } = render(
      <code>
        <CodeText code={'\tname\r\n'} />
      </code>,
    );
    expect(container.querySelector('code')?.textContent).toBe('\tname\r\n');
    expect(container.querySelector('code')?.childElementCount).toBe(0);
  });
});

describe('CodeBlock', () => {
  it('labels a legacy HTTP request by its protocol instead of its HTML response type', () => {
    const request = 'GET /about.html HTTP/1.1\nHost: example.com\nAccept: text/html';
    const { container } = render(<CodeBlock code={request} language="html" />);

    expect(container.querySelector('.code-language')).toHaveTextContent('HTTP');
    expect(container.querySelector('code')?.textContent).toBe(request);
  });

  it('labels an HTTP response with an unfilled status slot after an initial blank line', () => {
    const response = '\nHTTP/1.1 {{status}}\nContent-Type: text/html';
    const { container } = render(<CodeBlock code={response} language="html" />);

    expect(container.querySelector('.code-language')).toHaveTextContent('HTTP');
    expect(container.querySelector('code')?.textContent).toBe(response);
  });

  it('keeps an HTML example labelled as HTML when it contains an HTTP request', () => {
    const { container } = render(<CodeBlock code={'<pre>\nGET / HTTP/1.1\n</pre>'} language="html" />);
    expect(container.querySelector('.code-language')).toHaveTextContent('html');
  });

  it('colors embedded JavaScript without parsing HTML or changing the source', () => {
    const code = '\n<script>\r\n\tconst message = "<b>&amp;</b>";\r\n</script>\r\n';
    const { container } = render(<CodeBlock code={code} language="html" />);
    const renderedCode = container.querySelector('code');

    expect(renderedCode?.textContent).toBe(code);
    expect(renderedCode?.querySelector('script, b')).toBeNull();
    expect(renderedCode?.querySelector('.syntax-tag')?.textContent).toBe('script');
    expect(renderedCode?.querySelector('.syntax-keyword')?.textContent).toBe('const');
    expect(renderedCode?.querySelector('.syntax-string')?.textContent).toBe('"<b>&amp;</b>"');
  });

  it('keeps explicitly plain text unwrapped and preserves the language label', () => {
    const code = '<script>const message = 0;</script>';
    const { container } = render(<CodeBlock code={code} language="text" />);

    expect(container.querySelector('.code-language')?.textContent).toBe('text');
    expect(container.querySelector('code')?.textContent).toBe(code);
    expect(container.querySelector('code')?.childElementCount).toBe(0);
  });
});

describe('FormattedText', () => {
  it('keeps attached and nested selectors together, even in distractors', () => {
    const text = 'Compare input:not(:placeholder-shown):invalid with input:placeholder and :selection.';
    const { container } = render(<FormattedText text={text} language="css" />);

    expect(container.textContent).toBe(text);
    expect(Array.from(container.querySelectorAll('code'), (code) => code.textContent))
      .toEqual(['input:not(:placeholder-shown):invalid', 'input:placeholder', ':selection']);
  });

  it('formats an HTML tag in prose without treating it as markup', () => {
    const { container } = render(<FormattedText text={'Close the <textarea> with </textarea>.'} />);

    expect(Array.from(container.querySelectorAll('code'), (code) => code.textContent)).toEqual(['<textarea>', '</textarea>']);
    expect(container.querySelector('textarea')).toBeNull();
  });

  it('distinguishes HTML attributes from a prose placeholder in angle brackets', () => {
    const text = 'Read notes=<the typed text> from <input name="notes" required>.';
    const { container } = render(<FormattedText text={text} />);

    expect(container.textContent).toBe(text);
    expect(Array.from(container.querySelectorAll('code'), (code) => code.textContent))
      .toEqual(['<input name="notes" required>']);
  });

  it('keeps literal backticks inside a raw HTML attribute', () => {
    const text = 'Use <a title="`literal`"> as the example.';
    const { container } = render(<FormattedText text={text} />);

    expect(container.textContent).toBe(text);
    expect(container.querySelector('code')).toHaveTextContent('<a title="`literal`">');
  });

  it('distinguishes a Java package declaration from the prose punctuation after it', () => {
    const text = 'Declare package com.example.arithmetic;.';
    const { container } = render(<FormattedText text={text} />);

    expect(container.textContent).toBe(text);
    expect(container.querySelector('code')).toHaveTextContent('package com.example.arithmetic;');
  });

  it('formats bare CSS pseudo-selectors alongside backticks without changing the prose', () => {
    const text = ':visited-styling, :nth-child(2n + 1), `a:hover`, https://example.com/:link and :focus-typo.';
    const { container } = render(<FormattedText text={text} language="css" />);

    expect(container.textContent).toBe(text.replaceAll('`', ''));
    expect(Array.from(container.querySelectorAll('code'), (code) => code.textContent))
      .toEqual([':visited', ':nth-child(2n + 1)', 'a:hover']);
  });
});

describe('OptionText', () => {
  it.each([
    ['css', '@keyframes appear { from { opacity: 0; } to { opacity: 1; } }'],
    ['javascript', 'new Date().getTime()'],
    ['java', 'public int freeSeats()'],
    ['javascript', 'outer(inner()); '],
    ['css', 'box-sizing: border-box'],
  ])('displays complete %s snippet choices as code', (language, text) => {
    const { container } = render(<OptionText text={text} language={language} />);

    expect(container.querySelector('code')?.textContent).toBe(text);
  });

  it('leaves a plain hostname unstyled', () => {
    const { container } = render(<OptionText text="example.com" />);

    expect(container.querySelector('code')).toBeNull();
  });
});
