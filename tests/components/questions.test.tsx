import { isValidElement, type ReactElement } from 'react';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { AnswerValue, Material, Question, RendererContext, SingleSelectQuestion as SingleSelectModel } from '../../src/domain/types';
import { clearQuestionRegistries, getRenderer, registerRenderer } from '../../src/domain/registry';
import { QUESTION_TYPES } from '../../src/domain/question-types';
import { questionSchema } from '../../src/domain/schema';
import { getCourse } from '../../src/domain/course-registry';
import { gradeQuestion } from '../../src/core/grading/grader';
import {
  asDomainRenderer,
  getQuestionRenderer,
  registerQuestionRenderer,
  type QuestionRendererComponent,
  type QuestionRendererProps,
} from '../../src/components/questions/renderer-registry';
import { MaterialView } from '../../src/components/questions/CodeBlock';
import { pool as cssSelectorsPool } from '../../src/data/pools/css/02-selectors';
import { pool as cssDisplayPool } from '../../src/data/pools/css/06-display';
import { pool as htmlRequestPool } from '../../src/data/pools/html/02-request-lifecycle';
import { pool as htmlListsPool } from '../../src/data/pools/html/08-lists';
import { pool as htmlLinksPool } from '../../src/data/pools/html/09-links';
import { pool as htmlImagesPool } from '../../src/data/pools/html/10-images';
import { pool as jsDomPool } from '../../src/data/pools/js/22-dom';
import { pro1PracticeVariants } from '../../src/data/pro1/practice-variants';
import {
  annotationFixture,
  correctAnswerFor,
  findWeb1Question,
  renderQuestion,
} from './question-fixtures';

const singleQ = findWeb1Question('web1.p02.q01', 'single-select');
const multiQ = findWeb1Question('web1.p05.q02', 'multi-select');
const matrixQ = findWeb1Question('web1.p05.q01', 'matrix');
const matrixWideQ = findWeb1Question('web1.p05.q05', 'matrix');
const matchingQ = findWeb1Question('web1.p01.q02', 'matching');
const categorisationQ = findWeb1Question('web1.p01.q01', 'categorisation');
const completionQ = findWeb1Question('web1.p01.q04', 'code-completion');
const visualChoiceQ = findWeb1Question('web1.p04.q01', 'visual-choice');
const visualCompletionQ = findWeb1Question('web1.p10.q01', 'visual-completion');
const jsMaterialQ = findWeb1Question('web1.p08.q02', 'single-select');

it('shows each language once for legacy PRO1 matching labels and review', () => {
  const question = pro1PracticeVariants
    .flatMap(({ variants }) => variants.flatMap(({ questions }) => questions))
    .find(({ id }) => id === 'pro1.s05.practice-loop-control');
  if (question?.type !== 'matching') throw new Error('Missing loop control question');
  const answer = correctAnswerFor(question);
  const { container } = renderQuestion(question, { answer, mode: 'review', feedback: gradeQuestion(question, answer) });

  const fragment = container.querySelector('.zone-label');
  expect(fragment?.querySelector('code')).toBeInTheDocument();
  expect(fragment?.querySelector('[lang="da"]')).toBeNull();
  const bank = screen.getByRole('group', { name: 'Answer options' });
  const tile = within(bank).getByRole('button', { name: 'Ends the inner loop' });
  expect(tile.textContent).toBe('Ends the inner loop Afbryder den inderste løkke');
  expect(container.querySelector('.accepted-list .bi-en')).not.toHaveTextContent('Afbryder den inderste løkke');
});

it('formats CSS selectors in bilingual matrix column labels', () => {
  const { container } = renderQuestion({
    ...matrixWideQ,
    columns: ['Green border (:focus-visible)', 'Red border (:invalid)'],
    columnsDa: ['Grøn kant (:focus-visible)', 'Rød kant (:invalid)'],
  });

  expect(container.querySelector('.matrix-option .bi-en code')).toHaveTextContent(':focus-visible');
  expect(container.querySelector('.matrix-option [lang="da"] code')).toHaveTextContent(':focus-visible');
});

it('keeps bilingual matrix statements that start with CSS declarations in prose', () => {
  const question = cssDisplayPool.questions.find(({ id }) => id.endsWith('.hiding-comparison'));
  if (question?.type !== 'matrix') throw new Error('Missing CSS hiding question');
  const { container } = renderQuestion(question);

  expect(screen.getByText(/^display: none removes/)).toBeInTheDocument();
  expect(screen.getByText(/^display: none fjerner/)).toBeInTheDocument();
  expect(container.querySelector('.matrix-rows .matching-code')).toBeNull();
});

it('formats standalone CSS declarations as code and keeps commentary in normal text', () => {
  const { container } = renderQuestion({
    ...singleQ,
    options: [
      { id: 'display', label: 'display: inline flow-root' },
      { id: 'grid', label: 'grid-column: 1 / 3' },
      { id: 'grid-function', label: 'grid-template-columns: repeat(4, 1fr)' },
      { id: 'invalid-css', label: 'font-size: 16' },
      { id: 'description', label: 'width: 100% on the fieldset', labelDa: 'width: 100% på fieldsettet' },
    ],
  });

  expect(Array.from(container.querySelectorAll('.matching-code'), (code) => code.textContent))
    .toEqual(['display: inline flow-root', 'grid-column: 1 / 3', 'grid-template-columns: repeat(4, 1fr)', 'font-size: 16']);
});

it('labels an HTTP request with annotation targets as HTTP', () => {
  const question = htmlRequestPool.questions.find(({ id }) => id.endsWith('.wrong-host-header'));
  if (question?.type !== 'code-annotation') throw new Error('Missing HTTP annotation question');
  const { container } = renderQuestion(question);

  expect(container.querySelector('.code-annotation .code-language')).toHaveTextContent(/^HTTP$/);
  expect(screen.getByRole('button', { name: /Annotation target .*Line 2/ })).toHaveTextContent('Host: /about.html');
});

it('preserves literal backticks in a code tile’s accessible name', () => {
  const snippet = 'const s = `value`;';
  renderQuestion({ ...matchingQ, targets: [{ id: 'target-code', label: snippet }] });

  expect(screen.getByRole('button', { name: snippet })).toBeInTheDocument();
});

it('strips a bilingual label suffix once and still exposes the translation', () => {
  renderQuestion({ ...singleQ, options: [{ id: 'practice', label: 'X / X / X', labelDa: 'X' }] });
  const option = screen.getByRole('radio', { name: 'X / X' });

  expect(option).toHaveAccessibleDescription('X');
});

it('keeps each complete code choice formatted in multi-select review', () => {
  const answer = ['first', 'second'];
  const question = {
    ...multiQ,
    options: [
      { id: 'first', label: 'console.log(x);' },
      { id: 'second', label: 'console.log(y);' },
    ],
    grading: { ...multiQ.grading, expected: answer },
  };
  const { container } = renderQuestion(question, { answer, mode: 'review', feedback: gradeQuestion(question, answer) });

  expect(Array.from(container.querySelectorAll('.review-facts dd:first-of-type code'), (code) => code.textContent))
    .toEqual(['console.log(x);', 'console.log(y);', 'console.log(x);', 'console.log(y);']);
});

it('preserves replacement characters in a legacy bilingual matching label in review', () => {
  const question = {
    ...matchingQ,
    targets: matchingQ.targets.map((target, index) =>
      index === 0 ? { ...target, label: 'Return "$&" / Retur', labelDa: 'Retur' } : target,
    ),
  };
  const answer = correctAnswerFor(question);
  const { container } = renderQuestion(question, { answer, mode: 'review', feedback: gradeQuestion(question, answer) });

  const shown = container.querySelector('.accepted-list .bi-en');
  expect(shown).toHaveTextContent('Return "$&"');
  expect(shown).not.toHaveTextContent('/ Retur');
});

it('formats both valid and invalid selector pairs the same way', () => {
  const question = cssSelectorsPool.questions.find(({ id }) => id.endsWith('.selection-and-placeholder-pseudo-elements'));
  if (!question) throw new Error('Missing pseudo-elements question');
  const { container } = renderQuestion(question);
  const choices = container.querySelectorAll('.option-label .bi-en');

  expect(Array.from(choices, (choice) =>
    Array.from(choice.querySelectorAll('code'), (code) => code.textContent),
  )).toEqual([
    ['input::placeholder', '::selection'],
    ['input:placeholder', ':selection'],
    ['input::hint', '::marked'],
    ['input::placeholder', '::highlight'],
  ]);
});

it('omits the reconstruction note from the WEB1 grid answer choice', () => {
  const question = findWeb1Question('web1.p04.q05', 'single-select');
  renderQuestion(question);

  expect(screen.getByRole('radio', { name: 'It fills the empty cell in the existing third row' })).toBeInTheDocument();
});

it('shows Danish alongside the English PRO1 topic refresher', () => {
  const refresher = getCourse('pro1')?.exams
    .flatMap((exam) => exam.pages ?? [])
    .flatMap((page) => page.materials ?? [])
    .find(({ id }) => id === 'pro1.practice.s06.refresher');
  if (refresher?.type !== 'text') throw new Error('Missing array refresher');
  const { container } = render(<MaterialView material={refresher} />);

  expect(container.querySelector('.text-material:not([lang])')).toHaveTextContent('For a non-empty array');
  expect(container.querySelector('.text-material[lang="da"]')).toHaveTextContent('For et ikke-tomt array');
});

function findJsDomQuestion(slug: string): Question {
  const question = jsDomPool.questions.find((entry) => entry.id.endsWith(`.${slug}`));
  if (question === undefined) throw new Error(`Missing JS DOM practice question ${slug}`);
  return question;
}

describe('question renderer registry', () => {
  it('registers a renderer for every supported question type', () => {
    QUESTION_TYPES.forEach((type) => {
      expect(getQuestionRenderer(type)).toBeDefined();
    });
  });

  it('renders an accessible fallback for unknown question types', () => {
    const bogus = { ...singleQ, type: 'experimental-type' } as unknown as Question;
    renderQuestion(bogus);

    expect(screen.getByRole('heading', { level: 3, name: bogus.prompt })).toBeInTheDocument();
    expect(
      screen.getByRole('note', { name: /not supported by this version of the app/ }),
    ).toBeInTheDocument();
  });

  it('bridges React renderers into the course-independent domain registry', () => {
    const component = getQuestionRenderer('single-select');
    expect(component).toBeDefined();
    const bridge = asDomainRenderer(component!);
    const onChange = vi.fn();

    registerRenderer('bridge-single-select', bridge);
    try {
      const resolved = getRenderer('bridge-single-select');
      expect(resolved).toBe(bridge);

      const produce = resolved as unknown as (
        props: { question: Question; answer: AnswerValue; context: RendererContext },
      ) => unknown;
      const context: RendererContext = { mode: 'exam', onChange };
      const produced = produce({ question: singleQ, answer: null, context });
      expect(isValidElement(produced)).toBe(true);
      const element = produced as ReactElement<QuestionRendererProps>;
      expect(element.props.question).toBe(singleQ);
      expect(element.props.mode).toBe('exam');
      expect(element.props.onChange).toBe(onChange);

      const feedback = gradeQuestion(singleQ, 'opt-reusable');
      const reviewProduced = produce({
        question: singleQ,
        answer: 'opt-reusable',
        context: { mode: 'review', onChange, feedback },
      });
      const reviewElement = reviewProduced as ReactElement<QuestionRendererProps>;
      expect(reviewElement.props.mode).toBe('review');
      expect(reviewElement.props.feedback).toBe(feedback);
    } finally {
      clearQuestionRegistries();
    }
  });
});

describe('strict exam-mode leakage with placed answers', () => {
  it('does not add correctness attributes to an annotation target after placement', async () => {
    const rendered = renderQuestion(annotationFixture);
    const annotation = screen.getByRole('button', { name: 'Function name' });
    const target = screen.getByRole('button', { name: /Annotation target 1/ });

    await rendered.user.click(annotation);
    await rendered.user.click(target);

    expect(rendered.container.querySelectorAll('[data-correct]')).toHaveLength(0);
    expect(rendered.container.textContent).not.toMatch(/correct|expected|accepted/i);
  });
});

describe('single-select rendering', () => {
  it('shows the prompt, answer letters, and a radio group with stable option IDs', () => {
    renderQuestion(singleQ);

    expect(screen.getByRole('heading', { level: 3, name: singleQ.prompt })).toBeInTheDocument();
    const group = screen.getByRole('radiogroup', { name: singleQ.prompt });
    expect(within(group).getAllByRole('radio')).toHaveLength(4);

    const letters = document.querySelectorAll('.option-letter');
    expect(letters).toHaveLength(4);
    expect(letters[0].textContent).toBe('A');
    expect(letters[0].getAttribute('aria-hidden')).toBe('true');

    const reusable = screen.getByRole('radio', { name: 'It can be reused across multiple pages.' });
    expect(reusable.id).toBe('q-web1.p02.q01-option-opt-reusable');
  });

  it('emits the selected option ID and renders it as checked', async () => {
    const rendered = renderQuestion(singleQ);

    await rendered.user.click(
      screen.getByRole('radio', { name: 'It can be reused across multiple pages.' }),
    );

    expect(rendered.latestAnswer()).toBe('opt-reusable');
    expect(rendered.onChangeSpy).toHaveBeenCalledWith('opt-reusable');
    expect(
      screen.getByRole('radio', { name: 'It can be reused across multiple pages.' }),
    ).toBeChecked();
  });

  it('keeps option IDs stable when the option order is shuffled', () => {
    const reversed = {
      ...singleQ,
      options: [...singleQ.options].reverse(),
    } as SingleSelectModel;
    const rendered = renderQuestion(reversed, { answer: 'opt-reusable' });

    const radio = screen.getByRole('radio', { name: 'It can be reused across multiple pages.' });
    expect(radio).toBeChecked();
    expect(radio.id).toBe('q-web1.p02.q01-option-opt-reusable');
    expect(rendered.latestAnswer()).toBe('opt-reusable');
  });

  it('shows no feedback or accepted answers in exam mode even when feedback is supplied', () => {
    const feedback = gradeQuestion(singleQ, 'opt-reusable');
    const rendered = renderQuestion(singleQ, { answer: 'opt-reusable', feedback });

    expect(rendered.container.textContent).not.toContain('Points:');
    expect(rendered.container.textContent).not.toContain('Accepted answer');
    expect(rendered.container.textContent).not.toContain('one stylesheet is reused');
    expect(rendered.container.querySelectorAll('.answer-review')).toHaveLength(0);
  });
});

describe('multi-select rendering', () => {
  it('toggles independent checkboxes and emits fresh arrays in option order', async () => {
    const rendered = renderQuestion(multiQ);

    const group = screen.getByRole('group', { name: multiQ.prompt });
    expect(within(group).getAllByRole('checkbox')).toHaveLength(5);

    await rendered.user.click(screen.getByRole('checkbox', { name: /sent using its "name" attribute/ }));
    expect(rendered.latestAnswer()).toEqual(['opt-name-attribute']);

    await rendered.user.click(
      screen.getByRole('checkbox', { name: 'With no "method" attribute, the data is sent with GET' }),
    );
    expect(rendered.latestAnswer()).toEqual(['opt-name-attribute', 'opt-default-get']);

    await rendered.user.click(screen.getByRole('checkbox', { name: /sent using its "name" attribute/ }));
    expect(rendered.latestAnswer()).toEqual(['opt-default-get']);
    expect(
      screen.getByRole('checkbox', { name: /sent using its "name" attribute/ }),
    ).not.toBeChecked();
  });

  it('marks the recorded selections as checked without duplicating entries', () => {
    renderQuestion(multiQ, { answer: ['opt-default-get', 'opt-name-attribute', 'opt-name-attribute'] });

    expect(screen.getByRole('checkbox', { name: /sent using its "name" attribute/ })).toBeChecked();
    expect(
      screen.getByRole('checkbox', { name: 'With no "method" attribute, the data is sent with GET' }),
    ).toBeChecked();
    expect(
      screen.getByRole('checkbox', { name: /visible in the browser\u2019s address bar/ }),
    ).not.toBeChecked();
  });
});

describe('matrix rendering', () => {
  it('formats inline HTML code in the visible row and its accessible name', () => {
    const question = htmlListsPool.questions.find(({ id }) => id.endsWith('.numbering-attributes'))!;
    const { container } = renderQuestion(question);

    expect(container.querySelector('.matrix-row code')).toHaveTextContent('start="3"');
    expect(screen.getByRole('group', { name: /start="3"/ })).toHaveAccessibleName(expect.not.stringContaining('`'));
  });

  it('uses shared True/False columns without changing the saved values from practice pools', async () => {
    const matrix = { ...matrixQ, columns: ['True', 'False'] };
    const rendered = renderQuestion(matrix);

    expect(rendered.container.querySelector('.matrix-columns')).toHaveTextContent('True');
    const row = screen.getByRole('group', { name: matrix.rows[0].label });
    await rendered.user.click(within(row).getByRole('radio', { name: 'False' }));
    expect(rendered.latestAnswer()).toEqual({ [matrix.rows[0].id]: 'False' });
  });

  it('renders one independent radio group per row with humanized column labels', async () => {
    const rendered = renderQuestion(matrixWideQ);

    const rows = screen.getAllByRole('group');
    expect(rows).toHaveLength(10);

    const rowA = screen.getByText('A. Age: 16').closest('li');
    expect(rowA).not.toBeNull();
    if (rowA === null) throw new Error('missing row');
    const green = within(rowA).getByRole('radio', { name: 'Green border' });
    const red = within(rowA).getByRole('radio', { name: 'Red border' });
    expect(within(rowA).getAllByRole('radio')).toHaveLength(2);

    await rendered.user.click(green);
    expect(rendered.latestAnswer()).toEqual({ 'row-a': 'green-border' });

    const rowB = screen.getByText('B. Email: @via.dk').closest('li');
    expect(rowB).not.toBeNull();
    if (rowB === null) throw new Error('missing row');
    await rendered.user.click(within(rowB).getByRole('radio', { name: 'Red border' }));
    expect(rendered.latestAnswer()).toEqual({ 'row-a': 'green-border', 'row-b': 'red-border' });
    expect(green).toBeChecked();
    expect(red).not.toBeChecked();

    expect(rendered.container.textContent).not.toContain('green-border');
    expect(rendered.container.textContent).not.toContain('red-border');
  });

  it('renders ungraded rows like any other row in exam mode', async () => {
    const rendered = renderQuestion(matrixQ);

    expect(rendered.container.textContent).not.toMatch(/not graded/i);
    expect(rendered.container.textContent).not.toContain('this row is not graded');
    expect(screen.getAllByRole('group')).toHaveLength(4);

    const firstNameRow = screen.getByText('The First Name field must contain at least 2 characters');
    const row = firstNameRow.closest('li');
    expect(row).not.toBeNull();
    if (row === null) throw new Error('missing row');
    await rendered.user.click(within(row).getByRole('radio', { name: 'True' }));
    expect(rendered.latestAnswer()).toEqual({ 'row-first-name': 'true' });
  });

  it('renders defensively when the stored answer has the wrong shape', () => {
    const rendered = renderQuestion(matrixQ, { answer: 'not-a-record' });

    const allUnchecked = screen
      .getAllByRole('radio')
      .every((radio) => !(radio as HTMLInputElement).checked);
    expect(allUnchecked).toBe(true);
    expect(rendered.container.textContent).toContain(matrixQ.prompt);
  });
});

describe('code materials render as data', () => {
  it('shows a visible language label and preserves whitespace exactly', () => {
    const rendered = renderQuestion(jsMaterialQ);
    const material = jsMaterialQ.material as Material;

    expect(rendered.container.querySelector('.code-language')?.textContent).toBe('javascript');
    expect(rendered.container.querySelector('pre')?.textContent).toBe(
      'const age = 20;\nage = 21;\n\nconsole.log(age);',
    );
    expect(material.type).toBe('code');
  });

  it('never parses or executes imported markup', () => {
    const htmlMaterial: Material = {
      id: 'test-html-material',
      type: 'code',
      language: 'html',
      title: 'Suspicious HTML',
      content: '<h1>Not a real heading</h1>\n<script>window.executedFromMaterial = true;</script>',
    };
    const question = { ...singleQ, material: htmlMaterial } as unknown as Question;
    const rendered = renderQuestion(question);

    expect(rendered.container.querySelectorAll('script')).toHaveLength(0);
    expect(screen.queryByRole('heading', { name: 'Not a real heading' })).toBeNull();
    expect(rendered.container.querySelector('pre')?.textContent).toContain(
      '<script>window.executedFromMaterial = true;</script>',
    );
  });

  it('falls back honestly for material types this version does not render', () => {
    render(
      <MaterialView
        material={{
          id: 'test-table',
          type: 'table',
          columns: ['a'],
          rows: [{ id: 'r1', cells: ['b'] }],
        }}
      />,
    );
    expect(screen.getByRole('note', { name: /not shown by this version of the app/ })).toBeInTheDocument();
  });
});

describe('strict exam mode leaks nothing before submission', () => {
  const enrich = (question: Question): Question =>
    ({
      ...question,
      explanation: 'SECRET-EXPLANATION-TEXT',
      learningObjective: 'SECRET-OBJECTIVE-TEXT',
      generationSeed: 'SECRET-SEED-42',
      provenance: { ...question.provenance, note: 'SECRET-PROVENANCE-NOTE' },
      grading: { ...question.grading, sourceNote: 'SECRET-SOURCE-NOTE' },
    }) as Question;

  const leakyQuestions: Question[] = [
    enrich(singleQ),
    enrich(multiQ),
    enrich(matrixQ),
    enrich(matchingQ),
    enrich(categorisationQ),
    enrich(completionQ),
    enrich(annotationFixture),
    enrich(visualChoiceQ),
    enrich(visualCompletionQ),
  ];

  const forbiddenStrings = [
    'SECRET-EXPLANATION-TEXT',
    'SECRET-OBJECTIVE-TEXT',
    'SECRET-SEED-42',
    'SECRET-SOURCE-NOTE',
    'SECRET-PROVENANCE-NOTE',
    'this row is not graded',
    'Points:',
    'Accepted answer',
    'Your answer',
    'Explanation',
    'Partially correct',
    'Not answered',
    'Not graded',
    'Expected:',
  ];

  it.each(leakyQuestions.map((question) => [question.type, question] as const))(
    'renders %s without grading expectations, feedback, or provenance in the DOM',
    (_type, question) => {
      // A misbehaving host even supplies feedback in exam mode; the renderer must ignore it.
      const feedback = gradeQuestion(question, correctAnswerFor(question));
      const rendered = renderQuestion(question, { feedback });

      const text = rendered.container.textContent ?? '';
      forbiddenStrings.forEach((forbidden) => {
        expect(text).not.toContain(forbidden);
      });
      expect(rendered.container.querySelectorAll('[data-correct]')).toHaveLength(0);
      expect(rendered.container.querySelectorAll('[data-ungraded]')).toHaveLength(0);
      expect(rendered.container.querySelectorAll('.answer-review, .review-badge')).toHaveLength(0);
    },
  );

  it('keeps visual completion cells empty instead of prefilled with the expected after state', () => {
    const rendered = renderQuestion(visualCompletionQ, {
      feedback: gradeQuestion(visualCompletionQ, correctAnswerFor(visualCompletionQ)),
    });

    const zones = rendered.container.querySelectorAll('.completion-cell .zone-button');
    expect(zones).toHaveLength(2);
    zones.forEach((zone) => {
      expect(zone.textContent).toBe('Drop or place a tile here');
    });
  });

  it('drops feedback at the shell boundary before any family renderer sees it in exam mode', () => {
    // A spy family renderer records exactly what the shell hands over. The
    // shell must strip feedback in exam mode and forward it in review mode.
    const original = getQuestionRenderer('single-select');
    expect(original).toBeDefined();
    const seen: QuestionRendererProps[] = [];
    const spy: QuestionRendererComponent<Question> = (props) => {
      seen.push(props);
      return <p>spy renderer</p>;
    };
    registerQuestionRenderer('single-select', spy);
    try {
      const feedback = gradeQuestion(singleQ, 'opt-reusable');

      const examRender = renderQuestion(singleQ, { mode: 'exam', feedback });
      expect(seen).toHaveLength(1);
      expect(seen[0].question).toBe(singleQ);
      expect(seen[0].mode).toBe('exam');
      expect(seen[0].feedback).toBeUndefined();
      expect(examRender.container.querySelector('.answer-review')).toBeNull();
      examRender.unmount();

      renderQuestion(singleQ, { mode: 'review', feedback });
      expect(seen).toHaveLength(2);
      expect(seen[1].mode).toBe('review');
      expect(seen[1].feedback).toBe(feedback);
    } finally {
      registerQuestionRenderer('single-select', original!);
    }
  });

  it('announces operations only, never correctness', async () => {
    const rendered = renderQuestion(matchingQ);
    await rendered.user.click(screen.getByRole('button', { name: 'Opens a new browser tab' }));
    await rendered.user.click(screen.getByRole('button', { name: 'Answer area for href="schedule.html"' }));

    const announcement = screen.getByRole('status').textContent ?? '';
    expect(announcement).toMatch(/Placed|Moved|Selected/);
    expect(announcement).not.toMatch(/correct|expected|accepted|answer key/i);
  });
});

describe('review mode feedback from QuestionGradeResult', () => {
  it('formats link-state selectors in bilingual choices and review', () => {
    const question = htmlLinksPool.questions.find(({ id }) => id.endsWith('.link-state-facts.v2'));
    if (question?.type !== 'multi-select') throw new Error('Missing link-state question');
    const visited = question.options.find(({ label }) => label.startsWith(':visited'))!;
    const link = question.options.find(({ label }) => label.startsWith(':link'))!;
    const answer = [visited.id, link.id];
    const feedback = gradeQuestion(question, answer);
    const { container } = renderQuestion(question, { answer, mode: 'review', feedback });

    const choice = screen.getByRole('checkbox', { name: /^:link matches/ }).closest('label');
    expect(choice?.querySelector('.bi-en code')).toHaveTextContent(':link');
    expect(choice?.querySelector('[lang="da"] code')).toHaveTextContent(':link');
    expect(container.querySelector('.review-facts dd [lang="da"] code')).toHaveTextContent(':visited');
    expect(container.querySelector('.accepted-list [lang="da"] code')).toHaveTextContent(':visited');
    expect(container.querySelector('.review-explanation [lang="da"] code')).toHaveTextContent(':visited');
    expect(feedback.correct).toBe(false);
  });
  const iconLink = htmlImagesPool.questions.find(({ id }) => id.endsWith('.unnamed-icon-link'))!;

  it('renders saved line feedback when the raw accepted answer field is malformed', () => {
    const answer = correctAnswerFor(iconLink);
    const feedback = gradeQuestion(iconLink, answer);
    Object.assign(feedback, { acceptedAnswers: 'legacy answer data' });
    renderQuestion(iconLink, { answer, mode: 'review', feedback });

    const review = screen.getByRole('region', { name: 'Answer review' });
    expect(within(review).getAllByRole('definition')[1]).toHaveTextContent('Line 2');
    expect(within(review).getByText('Points: 1 of 1')).toBeInTheDocument();
  });

  it('shows the grading diagnostic when an imported annotation has no primary key', () => {
    const answer = correctAnswerFor(iconLink);
    const question = questionSchema.parse({
      ...iconLink,
      grading: { ...iconLink.grading, expected: undefined, acceptedAlternatives: [answer] },
    });
    const feedback = gradeQuestion(question, answer);
    renderQuestion(question, { answer, mode: 'review', feedback });

    const review = screen.getByRole('region', { name: 'Answer review' });
    expect(within(review).getByText('The answer key is missing or malformed; the question cannot be graded.')).toBeInTheDocument();
  });

  it('keeps the WEB1 return statement intact in the Danish answer summary', () => {
    const question = findWeb1Question('web1.p09.q03.v2', 'code-annotation');
    const answer = correctAnswerFor(question);
    const feedback = gradeQuestion(question, answer);
    const { container } = renderQuestion(question, { answer, mode: 'review', feedback });

    expect(container.querySelectorAll('.annotation-target')).toHaveLength(5);
    expect(container.querySelector('.review-facts dd [lang="da"]')).toHaveTextContent('return x; → Return-sætning');
  });

  it('keeps submitted choices visible but prevents selecting another answer in review', async () => {
    const answer = 'opt-reusable';
    const rendered = renderQuestion(singleQ, { answer, mode: 'review', feedback: gradeQuestion(singleQ, answer) });
    const radios = screen.getAllByRole('radio');
    const submitted = radios.find((radio) => (radio as HTMLInputElement).checked);
    const other = radios.find((radio) => radio !== submitted)!;

    expect(submitted).toBeChecked();
    expect(other).toBeDisabled();
    await rendered.user.click(other);
    expect(submitted).toBeChecked();
    expect(rendered.onChangeSpy).not.toHaveBeenCalled();
  });

  it('shows scores and explanations without exposing source or provenance', () => {
    const answer = {
      'row-email-format': 'true',
      'row-age-above-65': 'true',
      'row-comment-single-line': 'false',
    };
    const feedback = gradeQuestion(matrixQ, answer);
    expect(feedback.points).toBe(2);

    const rendered = renderQuestion(matrixQ, { answer, mode: 'review', feedback });

    expect(screen.getByText('Points: 2 of 3')).toBeInTheDocument();
    expect(screen.getByText('Partially correct')).toBeInTheDocument();
    expect(screen.getByText('Accepted answer')).toBeInTheDocument();
    expect(screen.getByText('Your answer')).toBeInTheDocument();
    expect(screen.getByText(/browser checks the format/)).toBeInTheDocument();
    expect(screen.queryByText('Source', { exact: true })).not.toBeInTheDocument();
    expect(screen.queryByText(/First Name source is missing/)).not.toBeInTheDocument();

    // The row label legitimately appears twice in review mode: once as the
    // matrix row legend and once in the AnswerReview summary. Scope these
    // assertions to the matrix rows so each query stays unambiguous.
    const matrixRows = rendered.container.querySelector('.matrix-rows') as HTMLElement;
    const emailRow = within(matrixRows).getByText(
      'The Email field checks whether the input looks like an email address',
    );
    expect(emailRow.closest('li')?.getAttribute('data-correct')).toBe('true');
    const ageRow = within(matrixRows).getByText('The Age field accepts values above 65');
    expect(ageRow.closest('li')?.getAttribute('data-correct')).toBe('false');

    expect(screen.getAllByText('Not graded — excluded from the score')).toHaveLength(2);
    expect(rendered.container.textContent).toContain('Expected: False');
  });

  it('marks matching assignments per fragment with the accepted target', () => {
    const answer = correctAnswerFor(matchingQ) as Record<string, string>;
    const feedback = gradeQuestion(matchingQ, answer);

    const rendered = renderQuestion(matchingQ, { answer, mode: 'review', feedback });

    expect(screen.getByText('Points: 1 of 1')).toBeInTheDocument();
    expect(rendered.container.querySelector('.review-badge.is-correct')?.textContent).toBe('Correct');
    expect(rendered.container.querySelectorAll('.zone-row[data-correct="true"]')).toHaveLength(4);
    expect(rendered.container.textContent).toContain('Expected: Opens a new browser tab');
  });

  it('keeps the same question fully silent in exam mode', () => {
    const answer = 'opt-reusable';
    const feedback = gradeQuestion(singleQ, answer);
    const rendered = renderQuestion(singleQ, { answer, mode: 'exam', feedback });

    expect(rendered.container.textContent).not.toContain('Points:');
    expect(rendered.container.textContent).not.toContain('one stylesheet is reused across multiple pages');
    expect(rendered.container.textContent).not.toContain('Reconstructed');
  });

  it('shows the English and Danish answer labels together in review', () => {
    const question = findJsDomQuestion('untrusted-text-property');
    const answer = 'option-1';
    const feedback = gradeQuestion(question, answer);
    expect(feedback.correct).toBe(true);

    const rendered = renderQuestion(question, { answer, mode: 'review', feedback });
    const review = rendered.container.querySelector('.answer-review') as HTMLElement;

    expect(within(review).getAllByText('Set textContent to the comment text.').length).toBeGreaterThan(0);
    expect(
      within(review).getAllByText('Sæt textContent til kommentarens tekst.').length,
    ).toBeGreaterThan(0);
  });

  it('shows Danish row and column labels in per-row review detail', () => {
    const question = findJsDomQuestion('node-tree-facts');
    const answer = question.grading.expected as Record<string, string>;
    const feedback = gradeQuestion(question, answer);

    const rendered = renderQuestion(question, { answer, mode: 'review', feedback });
    const reviewRows = rendered.container.querySelector('.review-rows') as HTMLElement;

    expect(within(reviewRows).getByText('Afsnittet er en elementnode.')).toBeInTheDocument();
    expect(within(reviewRows).getAllByText('Sandt').length).toBeGreaterThan(0);
    expect(within(reviewRows).getAllByText('Falsk').length).toBeGreaterThan(0);
  });

  it('shows Danish target labels in per-assignment review detail', () => {
    const question = findJsDomQuestion('insertion-methods');
    const answer = question.grading.expected as Record<string, string>;
    const feedback = gradeQuestion(question, answer);

    const rendered = renderQuestion(question, { answer, mode: 'review', feedback });
    const reviewAssignments = rendered.container.querySelector('.review-assignments') as HTMLElement;

    expect(within(reviewAssignments).getAllByText('Som det første barn').length).toBeGreaterThan(0);
  });

  it('calls a typed question key an example solution rather than an exhaustive accepted answer', () => {
    const question = findJsDomQuestion('select-title-by-id');
    const answer = { answer: 'document.getElementById("title")' };
    const feedback = gradeQuestion(question, answer);
    expect(feedback.correct).toBe(true);

    const rendered = renderQuestion(question, { answer, mode: 'review', feedback });
    const review = rendered.container.querySelector('.answer-review') as HTMLElement;

    const accepted = review.querySelector('.accepted-list') as HTMLElement;
    expect(within(review).getByText('Example solution')).toBeInTheDocument();
    expect(within(review).queryByText('Accepted answer')).not.toBeInTheDocument();
    expect(accepted.querySelector('pre code')).toHaveTextContent('document.querySelector("#title")');
    expect(accepted.querySelector('[class*="syntax-"]')).toBeInTheDocument();
  });
});

describe('code language schema extension', () => {
  it('accepts the optional language on inline-code questions', () => {
    const annotation = questionSchema.parse(annotationFixture);
    expect(annotation.language).toBe('javascript');

    const completion = questionSchema.parse({ ...completionQ, language: 'html' });
    expect(completion.language).toBe('html');
  });

  it('rejects blank language labels', () => {
    expect(() => questionSchema.parse({ ...annotationFixture, language: '' })).toThrow();
    expect(() => questionSchema.parse({ ...completionQ, language: '   ' })).toThrow();
  });
});

describe('answer immutability', () => {
  it('never mutates a frozen incoming answer and always emits a fresh object', async () => {
    // Runtime-frozen answers that claim mutability at the type level: any
    // in-place mutation inside a renderer would throw, and none does.
    const frozenMatrixAnswer = Object.freeze<Record<string, string>>({}) as Record<string, string>;
    const matrixRendered = renderQuestion(matrixQ, { answer: frozenMatrixAnswer });
    const emailRow = matrixRendered.container.querySelector('.matrix-rows li') as HTMLElement;
    await matrixRendered.user.click(within(emailRow).getByRole('radio', { name: 'True' }));

    expect(matrixRendered.latestAnswer()).toEqual({ 'row-email-format': 'true' });
    expect(matrixRendered.latestAnswer()).not.toBe(frozenMatrixAnswer);
    expect(frozenMatrixAnswer).toEqual({});

    const frozenMultiAnswer = Object.freeze<string[]>([]) as string[];
    const multiRendered = renderQuestion(multiQ, { answer: frozenMultiAnswer });
    await multiRendered.user.click(screen.getByRole('checkbox', { name: /sent using its "name" attribute/ }));

    expect(multiRendered.latestAnswer()).toEqual(['opt-name-attribute']);
    expect(multiRendered.onChangeSpy.mock.calls[0][0]).not.toBe(frozenMultiAnswer);
  });
});
