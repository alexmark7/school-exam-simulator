import { describe, expect, it } from 'vitest';
import { gradeQuestion } from '../../src/core/grading/grader';
import { web1CourseBundle } from '../../src/data/web1/course';
import type { Question } from '../../src/domain/types';
import {
  buildCorrectAnswer,
  gradeAnswer,
  gradeMatrixRows,
  labelForId,
} from './helpers/reference-grader';

/**
 * Educational accuracy tests for the provisional WEB1 answer keys.
 *
 * Each assertion re-derives the answer independently - by parsing the shared
 * code materials, applying the real CSS/HTML/JavaScript semantics, or
 * simulating the behaviour - and then compares the result with the key stored
 * in the question data. Nothing here copies the key from the data.
 */

const RECONSTRUCTED_BANK = web1CourseBundle.questionBanks.find(
  (bank) => bank.id === 'web1-reconstructed-v1',
);
const ARCHIVE_BANK = web1CourseBundle.questionBanks.find(
  (bank) => bank.id === 'web1-reconstruction-archive-v1',
);

function question(id: string): Question {
  const found = RECONSTRUCTED_BANK?.questions.find((entry) => entry.id === id);
  if (!found) throw new Error(`Missing question ${id}`);
  return found;
}

function archiveQuestion(id: string): Question {
  const found = ARCHIVE_BANK?.questions.find((entry) => entry.id === id);
  if (!found) throw new Error(`Missing archive question ${id}`);
  return found;
}

function expectedLabel(target: Question, id: string): string {
  return labelForId(target, id) ?? id;
}

function pageMaterialText(pageId: string, materialId: string): string {
  const exam = web1CourseBundle.exams.find((entry) => entry.id === 'web1.reconstructed.exam');
  const page = exam?.pages.find((entry) => entry.id === pageId);
  const material = page?.materials?.find((entry) => entry.id === materialId);
  if (!material || material.type !== 'code') {
    throw new Error(`Missing code material ${materialId}`);
  }
  return material.content;
}

function questionMaterialText(target: Question): string {
  if (target.material?.type === 'code') return target.material.content;
  throw new Error(`Question ${target.id} has no code material`);
}

/* ------------------------------------------------------------------ *
 * Page 1 - HTML
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: HTML fundamentals', () => {
  it('gives each head element a distinct bilingual match and retires the ambiguous question', () => {
    const id = 'web1.web.html.05-document-structure.head-elements-roles';
    const pool = web1CourseBundle.questionBanks.find((bank) => bank.id === 'web1.pools.bank');
    const original = pool?.questions.find((entry) => entry.id === id);
    const revised = pool?.questions.find((entry) => entry.id === `${id}.v2`);
    expect(original?.retired).toBe(true);
    expect(revised?.retired).toBeFalsy();
    if (revised?.type !== 'matching') throw new Error('Missing the revised head elements question');

    const roles = [
      ['<title>', /^Names the document/, /^Navngiver dokumentet/],
      ['name="description"', /^Summarizes the page/, /^Opsummerer siden/],
      ['rel="icon"', /^The small icon/, /^Det lille ikon/],
      ['name="author"', /^Identifies the page’s author/, /^Angiver sidens forfatter/],
    ] as const;
    const matches = roles.map(([code, english, danish]) => {
      const fragment = revised.fragments.find(({ label }) => label.includes(code));
      const target = revised.targets.find(({ label }) => english.test(label));
      if (!fragment || !target) throw new Error(`Missing the specific role for ${code}`);
      expect(target.labelDa).toMatch(danish);
      return [fragment.id, target.id] as const;
    });
    expect(gradeQuestion(revised, Object.fromEntries(matches))).toMatchObject({ correct: true, points: 1 });
    expect(original?.grading).toEqual(revised.grading);
  });

  it('classifies semantic and non-semantic elements correctly', () => {
    const target = question('web1.p01.q01');
    expect(target.type).toBe('categorisation');
    if (target.type !== 'categorisation') return;

    const semantic = new Set(['<nav>', '<main>', '<header>', '<section>']);
    target.tiles.forEach((elementTile) => {
      const category = expectedLabel(target, (target.grading.expected as Record<string, string>)[elementTile.id]);
      expect(category).toBe(semantic.has(elementTile.label) ? 'Semantic' : 'Non-semantic');
    });
  });

  it('matches link href forms with their click behaviour', () => {
    const target = question('web1.p01.q02');
    if (target.type !== 'matching') return;
    const expected = target.grading.expected as Record<string, string>;
    const behaviour: Record<string, string> = {
      'frag-schedule': 'Navigates to another page on the same website',
      'frag-mailto': 'Opens the default email application',
      'frag-registration': 'Navigates to a section on the same page',
      'frag-external': 'Opens a new browser tab',
    };
    Object.entries(behaviour).forEach(([fragmentId, label]) => {
      expect(expectedLabel(target, expected[fragmentId])).toBe(label);
    });
  });

  it('answers the relative and absolute URL truth table', () => {
    const target = question('web1.p01.q03');
    if (target.type !== 'matrix') return;
    const expected = target.grading.expected as Record<string, string>;

    // "schedule.html" is relative (true); full server path is never required
    // (false); absolute URLs include protocol (true); relative resolution
    // depends on the current page (true).
    expect(expected['row-a']).toBe('true');
    expect(expected['row-b']).toBe('false');
    expect(expected['row-c']).toBe('true');
    expect(expected['row-d']).toBe('true');
    expect(Object.keys(expected)).toHaveLength(4);
  });

  it('accepts every valid nesting permutation of <b>, <i>, and <u>', () => {
    const target = question('web1.p01.q04');
    expect(target.type).toBe('code-completion');
    if (target.type !== 'code-completion') return;

    const elements = ['b', 'i', 'u'];
    const orders: string[][] = [];
    for (const first of elements) {
      for (const second of elements) {
        for (const third of elements) {
          if (new Set([first, second, third]).size === 3) orders.push([first, second, third]);
        }
      }
    }
    expect(orders).toHaveLength(6);

    const validAnswers = orders.map((order) => ({
      'open-1': `token-${order[0]}-open`,
      'open-2': `token-${order[1]}-open`,
      'open-3': `token-${order[2]}-open`,
      'close-1': `token-${order[2]}-close`,
      'close-2': `token-${order[1]}-close`,
      'close-3': `token-${order[0]}-close`,
    }));

    validAnswers.forEach((answer) => {
      const result = gradeAnswer(target, answer);
      expect(result.correct).toBe(true);
      expect(result.points).toBe(1);
    });

    // With opens fixed as b, i, u: only the exact reverse closing order is
    // valid; every other close permutation is invalid nesting.
    orders.forEach((order) => {
      const answer = {
        'open-1': 'token-b-open',
        'open-2': 'token-i-open',
        'open-3': 'token-u-open',
        'close-1': `token-${order[0]}-close`,
        'close-2': `token-${order[1]}-close`,
        'close-3': `token-${order[2]}-close`,
      };
      expect(gradeAnswer(target, answer).correct).toBe(order.join('') === 'uib');
    });

    // The stored key is exactly the set of structurally valid nestings.
    const accepted = new Set(
      [target.grading.expected, ...(target.grading.acceptedAlternatives ?? [])].map((value) =>
        JSON.stringify(sortRecord(value as Record<string, string>)),
      ),
    );
    expect(accepted).toEqual(new Set(validAnswers.map((answer) => JSON.stringify(sortRecord(answer)))));
  });

  it('completes the 2 x 2 table with a balanced, header-first structure', () => {
    const target = question('web1.p01.q05');
    if (target.type !== 'code-completion') return;
    const expected = target.grading.expected as Record<string, string>;

    // Fill the template from the key and verify the result parses.
    const tokens = new Map(target.tokens?.map((token) => [token.id, token.label]) ?? []);
    const completed = target.code.replace(/\{\{([^}]+)\}\}/g, (_, slotId: string) => tokens.get(expected[slotId]) ?? '');
    const tagSequence = completed.match(/<\/?[a-z]+>/g) ?? [];

    const stack: string[] = [];
    for (const tag of tagSequence) {
      if (tag.startsWith('</')) {
        expect(stack.pop()).toBe(tag.replace('/', ''));
      } else {
        stack.push(tag);
      }
    }
    expect(stack).toEqual([]);

    // First row uses bold, centered <th> cells; second row uses <td>.
    expect(tagSequence.join(' ')).toBe(
      '<table> <tr> <th> </th> <th> </th> </tr> <tr> <td> </td> <td> </td> </tr> </table>',
    );
    expect(target.allowTokenReuse).toBe(true);
  });
});

function sortRecord(value: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)));
}

/* ------------------------------------------------------------------ *
 * Page 2 - CSS
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: CSS fundamentals', () => {
  it('prefers reusable external stylesheets', () => {
    const target = question('web1.p02.q01');
    if (target.type !== 'single-select') return;
    expect(expectedLabel(target, target.grading.expected as string)).toBe(
      'It can be reused across multiple pages.',
    );
  });

  it('orders specificity from element to inline style', () => {
    const target = question('web1.p02.q02');
    if (target.type !== 'matching') return;
    const expected = target.grading.expected as Record<string, string>;
    expect(expectedLabel(target, expected['frag-element'])).toBe('Lowest specificity');
    expect(expectedLabel(target, expected['frag-class'])).toBe('Medium specificity');
    expect(expectedLabel(target, expected['frag-id'])).toBe('High specificity');
    expect(expectedLabel(target, expected['frag-inline'])).toBe('Highest specificity');
  });

  it('applies the cascade: inline red beats the stylesheet, Mission keeps blue', () => {
    const target = question('web1.p02.q03');
    const html = pageMaterialText('web1.reconstructed.page-02', 'web1.p02.mat.html');
    const css = pageMaterialText('web1.reconstructed.page-02', 'web1.p02.mat.css');

    // The #awesomeProducts paragraph carries an inline color; #mission does not.
    expect(html).toMatch(/<p style="color: red;">/);
    expect(css).toMatch(/p \{\s*\n\s*color: blue;/);
    expect(expectedLabel(target, target.grading.expected as string)).toBe(
      '#awesomeProducts = red / #mission p = blue',
    );
  });

  it('computes the content-box total width from the shared CSS', () => {
    const target = question('web1.p02.q04');
    const css = pageMaterialText('web1.reconstructed.page-02', 'web1.p02.mat.css');
    const width = Number(/width:\s*(\d+)px/.exec(css)?.[1]);
    const padding = Number(/padding:\s*(\d+)px/.exec(css)?.[1]);
    const border = Number(/border:\s*(\d+)px/.exec(css)?.[1]);
    const total = width + 2 * padding + 2 * border;

    expect(total).toBe(130);
    expect(expectedLabel(target, target.grading.expected as string)).toBe(`${total}px`);
  });

  it('targets the Mission heading with #mission h2', () => {
    const target = question('web1.p02.q05');
    expect(expectedLabel(target, target.grading.expected as string)).toBe('#mission h2');
  });
});

/* ------------------------------------------------------------------ *
 * Page 3 - Responsive design
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: responsive design', () => {
  it('shows one column at 400px by media-query precedence', () => {
    const target = question('web1.p03.q01');
    const css = questionMaterialText(target);

    // Parse the media queries in source order.
    const mediaRules = Array.from(css.matchAll(/@media \(max-width:\s*(\d+)px\)[\s\S]*?grid-template-columns:\s*([^;]+);/g)).map(
      (match) => ({ threshold: Number(match[1]), columns: match[2].trim().split(/\s+/).length }),
    );
    const baseColumns = /grid-template-columns:\s*([^;]+);/.exec(css)?.[1].trim().split(/\s+/).length ?? 3;
    expect(mediaRules.map((rule) => rule.threshold)).toEqual([800, 500]);

    const width = 400;
    const applicable = mediaRules.filter((rule) => width <= rule.threshold);
    const shown = applicable.length > 0 ? applicable[applicable.length - 1].columns : baseColumns;
    expect(shown).toBe(1);
    expect(expectedLabel(target, target.grading.expected as string)).toBe(`${shown}`);
  });
});

/* ------------------------------------------------------------------ *
 * Page 4 - CSS Grid
 * ------------------------------------------------------------------ */

interface SimulatedCell {
  row: number;
  column: number;
  label: string;
  columnSpan: number;
}

function simulatePlacement(columns: number, spanFirst: boolean, labels: string[]): SimulatedCell[] {
  const placed: SimulatedCell[] = [];
  if (spanFirst) placed.push({ row: 0, column: 0, label: labels[0], columnSpan: columns });
  let row = spanFirst ? 1 : 0;
  let column = 0;
  for (const label of spanFirst ? labels.slice(1) : labels) {
    if (column >= columns) {
      row += 1;
      column = 0;
    }
    placed.push({ row, column, label, columnSpan: 1 });
    column += 1;
  }
  return placed;
}

function layoutOf(target: Question, choiceId: string): SimulatedCell[] {
  if (target.type !== 'visual-choice') return [];
  const choice = target.choices.find((entry) => entry.id === choiceId);
  return (choice?.layout ?? [])
    .filter((cell) => typeof cell.label === 'string' && cell.label !== '')
    .map((cell) => ({
      row: cell.row,
      column: cell.column,
      label: cell.label as string,
      columnSpan: cell.columnSpan ?? 1,
    }));
}

describe('WEB1 accuracy: CSS Grid', () => {
  it('places A across both columns, B and C on row 2, and D on row 3', () => {
    const target = question('web1.p04.q01');
    const css = pageMaterialText('web1.reconstructed.page-04', 'web1.p04.mat.html');
    const columns = /grid-template-columns:\s*([^;]+);/.exec(css)?.[1].trim().split(/\s+/).length ?? 2;
    const spanEnd = Number(/grid-column:\s*1\s*\/\s*(\d+);/.exec(css)?.[1]);
    expect(columns).toBe(2);
    expect(spanEnd - 1).toBe(2);

    const simulation = simulatePlacement(columns, true, ['A', 'B', 'C', 'D']);
    expect(simulation).toEqual([
      { row: 0, column: 0, label: 'A', columnSpan: 2 },
      { row: 1, column: 0, label: 'B', columnSpan: 1 },
      { row: 1, column: 1, label: 'C', columnSpan: 1 },
      { row: 2, column: 0, label: 'D', columnSpan: 1 },
    ]);

    expect(target.grading.expected).toBe('choice-c');
    expect(layoutOf(target, 'choice-c')).toEqual(simulation);
  });

  it('reads grid-column: 1 / 3 as spanning both columns', () => {
    const target = question('web1.p04.q02');
    expect(expectedLabel(target, target.grading.expected as string)).toBe(
      'Spans across both columns in the CSS grid',
    );
  });

  it('falls back to a plain 2 x 2 grid when the .a rule is removed', () => {
    const target = question('web1.p04.q03');
    const simulation = simulatePlacement(2, false, ['A', 'B', 'C', 'D']);
    expect(target.grading.expected).toBe('choice-d');
    expect(layoutOf(target, 'choice-d')).toEqual(simulation);
  });

  it('reads gap: 10px as spacing between items', () => {
    const target = question('web1.p04.q04');
    expect(expectedLabel(target, target.grading.expected as string)).toBe('Adds space between items');
  });

  it('fills the empty cell beside D in the existing third row', () => {
    const target = question('web1.p04.q05');
    // With A spanning row 1 and B, C on row 2, D lands at row 3 column 1, so
    // the fifth item fills the remaining cell of that existing row.
    expect(expectedLabel(target, target.grading.expected as string)).toContain(
      'fills the empty cell in the existing third row',
    );
  });
});

/* ------------------------------------------------------------------ *
 * Page 5 - Forms
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: HTML forms and validation', () => {
  const formHtml = pageMaterialText('web1.reconstructed.page-05', 'web1.p05.mat.html');

  it('marks the Email, Age, and Comment rows and keeps First Name ungraded', () => {
    const target = question('web1.p05.q01');
    if (target.type !== 'matrix') return;
    const expected = target.grading.expected as Record<string, string>;

    expect(formHtml).toMatch(/type="email"/);
    expect(formHtml).toMatch(/max="65"/);
    expect(expected['row-email-format']).toBe('true');
    expect(expected['row-age-above-65']).toBe('false');
    expect(expected['row-comment-single-line']).toBe('false');
    expect(expected['row-first-name']).toBeUndefined();
  });

  it('sends fields by name over default GET', () => {
    const target = question('web1.p05.q02');
    if (target.type !== 'multi-select') return;

    // The photographed form fragment shows no method attribute anywhere.
    expect(formHtml).not.toMatch(/<form[^>]*method=/);
    const expected = target.grading.expected as string[];
    expect(expected.map((id) => expectedLabel(target, id))).toEqual([
      'Each field is sent using its "name" attribute, e.g. "firstName=Ada"',
      'The submitted data is visible in the browser\u2019s address bar',
      'With no "method" attribute, the data is sent with GET',
    ]);
  });

  it('accepts the 20-character text and the empty optional textarea', () => {
    const target = question('web1.p05.q03');
    if (target.type !== 'multi-select') return;

    const minlength = Number(/textarea[\s\S]*?minlength="(\d+)"/.exec(formHtml)?.[1]);
    expect(minlength).toBe(10);
    // The photographed textarea opening tag shows no required attribute.
    expect(/<textarea[^>]*>/.exec(formHtml)?.[0]).not.toContain('required');

    const candidates = ['Hello', 'This is the WEB1 exam', 'Hi', ''];
    const acceptable = candidates.filter((value) => value === '' || value.length >= minlength);
    expect(acceptable).toEqual(['This is the WEB1 exam', '']);

    const quotedLabel: Record<string, string> = {
      Hello: '"Hello"',
      'This is the WEB1 exam': '"This is the WEB1 exam"',
      Hi: '"Hi"',
      '': '"" (empty text)',
    };
    const expected = target.grading.expected as string[];
    expect(expected.map((id) => expectedLabel(target, id))).toEqual(acceptable.map((value) => quotedLabel[value]));
  });

  it('validates every phone option against the real pattern', () => {
    const target = question('web1.p05.q04');
    if (target.type !== 'single-select') return;

    const patternSource = /\[0-9\]\{(\d+)\}-\[0-9\]\{(\d+)\}-\[0-9\]\{(\d+)\}/.exec(formHtml)?.[0];
    expect(patternSource).toBe('[0-9]{3}-[0-9]{2}-[0-9]{3}');
    const pattern = new RegExp(`^${patternSource}$`);

    const matching = target.options.filter((option) => pattern.test(option.label)).map((option) => option.label);
    expect(matching).toEqual(['123-45-678']);
    expect(expectedLabel(target, target.grading.expected as string)).toBe('123-45-678');
  });

  it('reclassifies all ten field values against the form constraints', () => {
    const target = question('web1.p05.q05');
    if (target.type !== 'matrix') return;

    const min = Number(/min="(\d+)"/.exec(formHtml)?.[1]);
    const max = Number(/max="(\d+)"/.exec(formHtml)?.[1]);
    expect(min).toBe(18);
    expect(max).toBe(65);

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    const phonePattern = new RegExp(`^${/\[0-9\]\{(\d+)\}-\[0-9\]\{(\d+)\}-\[0-9\]\{(\d+)\}/.exec(formHtml)?.[0]}$`);

    const classification: Record<string, string> = {};
    target.rows.forEach((row) => {
      const value = row.label.replace(/^[A-J]\.\s+/, '');
      let valid = false;
      if (value.startsWith('Age:')) {
        const age = Number(value.replace('Age:', '').trim());
        valid = age >= min && age <= max;
      } else if (value.startsWith('Email:')) {
        valid = emailPattern.test(value.replace('Email:', '').trim());
      } else if (value.startsWith('Phone:')) {
        valid = phonePattern.test(value.replace('Phone:', '').trim());
      }
      classification[row.id] = valid ? 'green-border' : 'red-border';
    });

    expect(classification).toEqual(target.grading.expected as Record<string, string>);
    expect(target.columns).toContain('green-border');
    expect(target.columns).toContain('red-border');
  });
});

/* ------------------------------------------------------------------ *
 * Page 6 - Accessibility
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: web accessibility', () => {
  it('explains skip links, source order, contrast, and CSS removal', () => {
    expect(expectedLabel(question('web1.p06.q01'), question('web1.p06.q01').grading.expected as string)).toBe(
      'Jump directly to important content',
    );

    const truths = question('web1.p06.q02');
    if (truths.type !== 'matrix') return;
    expect(truths.grading.expected as Record<string, string>).toEqual({
      'row-only-blind': 'false',
      'row-source-order': 'true',
      'row-contrast': 'true',
      'row-removing-css': 'true',
    });
  });

  it('flags contrast, generic link text, and missing alt, with the version caveat', () => {
    const target = question('web1.p06.q03');
    if (target.type !== 'multi-select') return;
    const expected = target.grading.expected as string[];
    expect(expected.map((id) => expectedLabel(target, id))).toEqual([
      'Poor color contrast',
      'Generic link text ("Click here")',
      'Missing alt text',
    ]);
    expect(target.provenance.note).toContain('Lighthouse');
  });
});

/* ------------------------------------------------------------------ *
 * Pages 7-9 - JavaScript scope, declarations, functions
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: JavaScript variables and functions', () => {
  it('prints the shadowed local value first', () => {
    expect(expectedLabel(question('web1.p07.q01'), question('web1.p07.q01').grading.expected as string)).toBe('Hi');
  });

  it('keeps the global variable unchanged with two distinct messages', () => {
    const target = question('web1.p07.q02');
    if (target.type !== 'matrix') return;
    expect(target.grading.expected as Record<string, string>).toEqual({
      'row-global-changed': 'false',
      'row-local-scope': 'true',
      'row-two-variables': 'true',
    });
  });

  it('maps const, var, and let onto their statements', () => {
    const target = question('web1.p08.q01');
    if (target.type !== 'matching') return;
    const expected = target.grading.expected as Record<string, string>;
    expect(expectedLabel(target, expected['frag-cannot-reassign'])).toBe('const');
    expect(expectedLabel(target, expected['frag-function-scope'])).toBe('var');
    expect(expectedLabel(target, expected['frag-reassignable-block'])).toBe('let');
    expect(target.allowReuse).toBe(true);
  });

  it('throws on const reassignment before printing anything', () => {
    expect(expectedLabel(question('web1.p08.q02'), question('web1.p08.q02').grading.expected as string)).toBe(
      'An error',
    );
  });

  it('evaluates the nested call as Result: 10 with the global x unchanged', () => {
    expect(expectedLabel(question('web1.p09.q01'), question('web1.p09.q01').grading.expected as string)).toBe(
      'Result: 10',
    );
    expect(expectedLabel(question('web1.p09.q02'), question('web1.p09.q02').grading.expected as string)).toBe('10');
  });

  it('labels the function terminology from the shared code', () => {
    const target = question('web1.p09.q03');
    if (target.type !== 'matching') return;
    const expected = target.grading.expected as Record<string, string>;
    expect(expectedLabel(target, expected['frag-calculate-name'])).toBe('Function name');
    expect(expectedLabel(target, expected['frag-return-x'])).toBe('Return statement');
    expect(expectedLabel(target, expected['frag-parameter-value'])).toBe('Parameter');
    expect(expectedLabel(target, expected['frag-function-call'])).toBe('Function call');
    expect(expectedLabel(target, expected['frag-argument-5'])).toBe('Argument');
  });

  it('starts fresh page 9 attempts with five pointers in the shared JavaScript', () => {
    const exam = web1CourseBundle.exams.find((entry) => entry.id === 'web1.reconstructed.exam');
    const questionId = exam?.pages[8].questionIds[2];
    expect(questionId).toBe('web1.p09.q03.v2');
    if (!questionId) throw new Error('Missing page 9 question 3');
    const target = question(questionId);
    if (target.type !== 'code-annotation') throw new Error('Expected pointers in the code');
    expect(target.code).toBe(pageMaterialText('web1.reconstructed.page-09', 'web1.p09.mat.js'));
    const expected = target.grading.expected as Record<string, string>;
    expect(target.targets.map(({ id, start, end }) => [
      target.code.slice(start, end),
      target.code.slice(0, start).split('\n').length,
      expectedLabel(target, expected[id]),
    ])).toEqual([
      ['calculate', 3, 'Function name'],
      ['return x;', 5, 'Return statement'],
      ['value', 8, 'Parameter'],
      ['calculate', 12, 'Function call'],
      ['5', 12, 'Argument'],
    ]);
    expect(target.targets.every(({ start }, index) => index === 0 || start! >= target.targets[index - 1].end!)).toBe(true);
    expect(gradeQuestion(target, expected)).toMatchObject({ points: 1, maxPoints: 1, correct: true });
    expect(gradeQuestion(target, { ...expected, 'frag-argument-5': 'target-function-call' }).points).toBeLessThan(1);
    expect(question('web1.p09.q03')).toMatchObject({ type: 'matching', retired: true });
  });
});

/* ------------------------------------------------------------------ *
 * Page 10 - DOM output
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: DOM manipulation', () => {
  it('resolves the browser window from the executed script', () => {
    const target = question('web1.p10.q01');
    const js = pageMaterialText('web1.reconstructed.page-10', 'web1.p10.mat.js');

    const headingText = /heading\.textContent = "([^"]+)"/.exec(js)?.[1];
    const paragraphColor = /status\.style\.color = "([^"]+)"/.exec(js)?.[1];
    const paragraphText = /status\.textContent = "([^"]+)"/.exec(js)?.[1];
    expect(headingText).toBe('WEB1 Exam');
    expect(paragraphColor).toBe('red');
    expect(paragraphText).toBe('Ready');

    if (target.type !== 'visual-completion') return;
    const expected = target.grading.expected as Record<string, string>;
    const headingTile = target.tiles.find((tile) => tile.id === expected['cell-heading']);
    const paragraphTile = target.tiles.find((tile) => tile.id === expected['cell-paragraph']);
    // The heading keeps its colour; the paragraph text and colour both change.
    expect(headingTile).toMatchObject({ text: headingText, color: 'black', size: 'large' });
    expect(paragraphTile).toMatchObject({ text: paragraphText, color: paragraphColor, size: 'small' });
    expect(target.tiles).toHaveLength(8);
  });
});

/* ------------------------------------------------------------------ *
 * Page 11 - Event toggling
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: event handling', () => {
  it('toggles Running on odd clicks and Ready on even clicks', () => {
    const js = pageMaterialText('web1.reconstructed.page-11', 'web1.p11.mat.js');
    const initial = /let text = "([^"]+)"/.exec(js)?.[1];
    const alternate = /text = "([^"]+)";\n\s+}/.exec(js)?.[1];
    expect(initial).toBe('Ready');
    expect(alternate).toBe('Running');

    // Simulate the handler.
    let text = initial;
    const click = () => {
      text = text === initial ? alternate : initial;
      return text;
    };
    const first = click();
    let fourth = first;
    for (let index = 2; index <= 4; index += 1) fourth = click();
    expect(first).toBe('Running');
    expect(fourth).toBe('Ready');

    expect(expectedLabel(question('web1.p11.q01'), question('web1.p11.q01').grading.expected as string)).toBe(first);
    expect(expectedLabel(question('web1.p11.q02'), question('web1.p11.q02').grading.expected as string)).toBe(fourth);
  });

  it('labels the event terminology', () => {
    const target = question('web1.p11.q03');
    if (target.type !== 'matching') return;
    const expected = target.grading.expected as Record<string, string>;
    expect(expectedLabel(target, expected['frag-anonymous-function'])).toBe('Event handler');
    expect(expectedLabel(target, expected['frag-registration'])).toBe('Registers an event listener');
    expect(expectedLabel(target, expected['frag-click-type'])).toBe('Event type');
    expect(expectedLabel(target, expected['frag-content-update'])).toBe('Updates content on the page');
  });
});

/* ------------------------------------------------------------------ *
 * Page 12 - JSON and Fetch
 * ------------------------------------------------------------------ */

describe('WEB1 accuracy: JSON and Fetch', () => {
  it('counts and indexes the parsed JSON records', () => {
    const json = pageMaterialText('web1.reconstructed.page-12', 'web1.p12.mat.json');
    const data = JSON.parse(json) as Array<{ name: string; price: number }>;

    expect(data).toHaveLength(2);
    expect(expectedLabel(question('web1.p12.q01'), question('web1.p12.q01').grading.expected as string)).toBe('2');
    expect(data[1].name).toBe('Mouse');
    expect(expectedLabel(question('web1.p12.q02'), question('web1.p12.q02').grading.expected as string)).toBe('Mouse');
  });

  it('keeps the photographed stringify option with its quote ambiguity', () => {
    const target = question('web1.p12.q03');
    const label = expectedLabel(target, target.grading.expected as string);
    expect(label).toContain('[{"name":"Keyboard","price":299},{"name":"Mouse","price":149}]');
    expect(label.startsWith("'")).toBe(true);
    expect(target.provenance.note).toContain('quotes');
  });

  it('explains .catch for rejected promises and response.ok for HTTP errors', () => {
    const target = question('web1.p12.q05');
    const expectedCode = expectedLabel(target, target.grading.expected as string);
    expect(expectedCode).toContain('.catch');
    expect(expectedCode).not.toContain('.then');
    expect(target.explanation).toContain('response.ok');
    expect(target.provenance.note).toContain('response.ok');
  });
});

/* ------------------------------------------------------------------ *
 * Unresolved rows and ungraded archive items
 * ------------------------------------------------------------------ */

describe('WEB1 unresolved and ungraded items', () => {
  it('gives the First Name row no points without reducing the maximum', () => {
    const target = question('web1.p05.q01');
    const correct = buildCorrectAnswer(target);
    const rows = gradeMatrixRows(target, correct);

    const firstName = rows.find((row) => row.rowId === 'row-first-name');
    expect(firstName?.graded).toBe(false);
    expect(firstName?.points).toBe(0);

    const graded = rows.filter((row) => row.graded);
    expect(graded).toHaveLength(3);
    expect(graded.every((row) => row.points === 1)).toBe(true);

    const result = gradeAnswer(target, correct);
    expect(result.points).toBe(3);
    expect(result.maxPoints).toBe(3);
    expect(result.correct).toBe(true);

    // Answering the unresolved row must never change the score.
    const gradedAnswers = correct as Record<string, string>;
    const withUnresolved = gradeAnswer(target, { ...gradedAnswers, 'row-first-name': 'true' });
    expect(withUnresolved.points).toBe(3);
    const wrongUnresolved = gradeAnswer(target, { ...gradedAnswers, 'row-first-name': 'false' });
    expect(wrongUnresolved.points).toBe(3);
  });

  it('keeps the archive items that cannot be graded at zero points', () => {
    ['web1.archive.p01.q05', 'web1.archive.p03.q01', 'web1.archive.p04.q01', 'web1.archive.p04.q03', 'web1.archive.p04.q05'].forEach(
      (id) => {
        const target = archiveQuestion(id);
        expect(target.grading.mode).toBe('ungraded');
        expect(target.grading.sourceNote?.length ?? 0).toBeGreaterThan(0);
        const result = gradeAnswer(target, 'anything');
        expect(result.points).toBe(0);
        expect(result.maxPoints).toBe(0);
      },
    );
  });
});
