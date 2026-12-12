import { fireEvent, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { assignPlacement } from '../../src/components/questions/drag-state';
import { gradeQuestion } from '../../src/core/grading/grader';
import { pool as tables } from '../../src/data/pools/html/11-tables';
import { pool as textAndSemantics } from '../../src/data/pools/html/07-text-and-semantics';
import {
  annotationFixture,
  correctAnswerFor,
  findWeb1Question,
  makeDataTransfer,
  renderQuestion,
} from './question-fixtures';

const matchingQ = findWeb1Question('web1.p01.q02', 'matching');
const reuseMatchingQ = findWeb1Question('web1.p08.q01', 'matching');
const categorisationQ = findWeb1Question('web1.p01.q01', 'categorisation');
const nestingQ = findWeb1Question('web1.p01.q04', 'code-completion');
const tableQ = findWeb1Question('web1.p01.q05', 'code-completion');
const visualCompletionQ = findWeb1Question('web1.p10.q01', 'visual-completion');

describe('shared placement arithmetic', () => {
  it('swaps the dragged copy in a reusable question and keeps other copies in place', () => {
    expect(
      assignPlacement(
        { first: 'answer-a', second: 'answer-b', third: 'answer-a' },
        { direction: 'zone-keyed', reuseAllowed: true },
        'second',
        'answer-a',
        'first',
      ).record,
    ).toEqual({ first: 'answer-b', second: 'answer-a', third: 'answer-a' });
  });
});

/** Selects a bank tile with the pointer, then activates a zone with the given key. */
async function selectAndPlace(
  rendered: ReturnType<typeof renderQuestion>,
  tileName: string,
  zoneName: string,
): Promise<void> {
  await rendered.user.click(screen.getByRole('button', { name: tileName }));
  await rendered.user.click(screen.getByRole('button', { name: zoneName }));
}

describe('matching interactions (one-to-one)', () => {
  const pageZone = 'Answer area for href="schedule.html"';

  it('places an answer through native drag start and drop', () => {
    const rendered = renderQuestion(matchingQ);
    const dataTransfer = makeDataTransfer();

    fireEvent.dragStart(screen.getByRole('button', { name: 'Navigates to another page on the same website' }), {
      dataTransfer,
    });
    fireEvent.drop(screen.getByRole('button', { name: pageZone }), { dataTransfer });

    expect(rendered.latestAnswer()).toEqual({ 'frag-schedule': 'target-page' });
    expect(screen.getByRole('button', { name: pageZone }).textContent).toBe(
      'Navigates to another page on the same website',
    );
  });

  it('places an answer by clicking a tile and then a zone', async () => {
    const rendered = renderQuestion(matchingQ);

    await selectAndPlace(rendered, 'Opens the default email application', pageZone);

    expect(rendered.latestAnswer()).toEqual({ 'frag-schedule': 'target-email' });
    expect(screen.getByRole('status').textContent).toMatch(/Placed/);
  });

  it('places an answer with Enter and with Space on focused buttons', async () => {
    const rendered = renderQuestion(matchingQ);

    const tabTile = screen.getByRole('button', { name: 'Opens a new browser tab' });
    tabTile.focus();
    await rendered.user.keyboard('{Enter}');
    expect(tabTile).toHaveAttribute('aria-pressed', 'true');

    const sectionZone = screen.getByRole('button', { name: 'Answer area for href="#registration"' });
    sectionZone.focus();
    await rendered.user.keyboard('{Enter}');
    expect(rendered.latestAnswer()).toEqual({ 'frag-registration': 'target-new-tab' });

    const externalTile = screen.getByRole('button', { name: 'Opens a new browser tab' });
    externalTile.focus();
    // `[Space]` (physical code) is the descriptor for the real space key; the
    // native button then activates on keyup, exactly as in browsers.
    await rendered.user.keyboard('[Space]');
    expect(externalTile).toHaveAttribute('aria-pressed', 'true');

    const externalZone = screen.getByRole('button', {
      name: 'Answer area for href="https://www.webdevsummit.com" target="_blank"',
    });
    externalZone.focus();
    await rendered.user.keyboard('[Space]');
    // This question is one-to-one: placing the already-used target into a new
    // fragment with Space moves the assignment instead of duplicating it.
    expect(rendered.latestAnswer()).toEqual({ 'frag-external': 'target-new-tab' });
    expect(screen.getByRole('status').textContent).toMatch(/Moved/);
  });

  it('replaces an occupied zone and returns the previous answer to the bank', async () => {
    const rendered = renderQuestion(matchingQ, {
      answer: { 'frag-schedule': 'target-page' },
    });

    await selectAndPlace(rendered, 'Navigates to a section on the same page', pageZone);

    expect(rendered.latestAnswer()).toEqual({ 'frag-schedule': 'target-section' });
    expect(screen.getByRole('status').textContent).toMatch(/replacing/);
  });

  it('moves a placed answer to another fragment under one-to-one rules', async () => {
    const rendered = renderQuestion(matchingQ, {
      answer: { 'frag-schedule': 'target-page' },
    });
    expect(
      screen.getByRole('button', { name: 'Navigates to another page on the same website' }),
    ).toHaveAttribute('data-used', 'true');

    // The used tile stays selectable: selecting it and placing it elsewhere moves it.
    await selectAndPlace(
      rendered,
      'Navigates to another page on the same website',
      'Answer area for href="mailto:info@webdevsummit.com"',
    );

    expect(rendered.latestAnswer()).toEqual({ 'frag-mailto': 'target-page' });
    expect(screen.getByRole('status').textContent).toMatch(/Moved/);
    expect(screen.getByRole('button', { name: pageZone }).textContent).toBe('Drop or place an answer here');
  });

  it('swaps two placed answers when one is dragged onto the other', () => {
    const rendered = renderQuestion(matchingQ, {
      answer: { 'frag-schedule': 'target-page', 'frag-mailto': 'target-email' },
    });
    const source = screen.getByRole('button', { name: pageZone });
    const destination = screen.getByRole('button', {
      name: 'Answer area for href="mailto:info@webdevsummit.com"',
    });
    const dataTransfer = makeDataTransfer();

    fireEvent.dragStart(source, { dataTransfer });
    fireEvent.drop(destination, { dataTransfer });

    expect(rendered.latestAnswer()).toEqual({
      'frag-schedule': 'target-email',
      'frag-mailto': 'target-page',
    });
    expect(screen.getByRole('button', { name: pageZone }).textContent).toBe(
      'Opens the default email application',
    );
    expect(screen.getByRole('button', { name: 'Answer area for href="mailto:info@webdevsummit.com"' }).textContent)
      .toBe('Navigates to another page on the same website');
    expect(screen.getByRole('status')).toHaveTextContent('Swapped');
  });

  it('removes a placed answer with Delete, Backspace, and the Remove button', async () => {
    const rendered = renderQuestion(matchingQ, {
      answer: { 'frag-schedule': 'target-page', 'frag-registration': 'target-new-tab' },
    });

    const scheduleZone = screen.getByRole('button', { name: pageZone });
    scheduleZone.focus();
    await rendered.user.keyboard('{Delete}');
    expect(rendered.latestAnswer()).toEqual({ 'frag-registration': 'target-new-tab' });

    const registrationZone = screen.getByRole('button', { name: 'Answer area for href="#registration"' });
    registrationZone.focus();
    await rendered.user.keyboard('{Backspace}');
    expect(rendered.latestAnswer()).toBeNull();
    expect(screen.getByRole('status').textContent).toMatch(/Removed/);

    await selectAndPlace(rendered, 'Opens the default email application', pageZone);
    await rendered.user.click(
      screen.getByRole('button', {
        name: 'Remove Opens the default email application from href="schedule.html"',
      }),
    );
    expect(rendered.latestAnswer()).toBeNull();
  });

  it('cancels a selection with Escape and announces the cancellation', async () => {
    const rendered = renderQuestion(matchingQ);

    const tile = screen.getByRole('button', { name: 'Opens a new browser tab' });
    tile.focus();
    await rendered.user.click(tile);
    expect(tile).toHaveAttribute('aria-pressed', 'true');

    await rendered.user.keyboard('{Escape}');
    expect(tile).not.toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status').textContent).toBe('Selection cancelled.');

    const zone = screen.getByRole('button', { name: pageZone });
    zone.focus();
    await rendered.user.keyboard('{Enter}');
    expect(rendered.latestAnswer()).toBeNull();
    expect(rendered.onChangeSpy).not.toHaveBeenCalled();
    expect(screen.getByRole('status').textContent).toMatch(/Select an answer option first/);
  });

  it('lets one answer fill several fragments when the question allows reuse', async () => {
    const rendered = renderQuestion(reuseMatchingQ);

    expect(screen.getByText('Each answer option can be used more than once.')).toBeInTheDocument();

    await selectAndPlace(rendered, 'let', 'Answer area for Can be reassigned, but is block-scoped');
    expect(rendered.latestAnswer()).toEqual({ 'frag-reassignable-block': 'target-let' });

    await selectAndPlace(rendered, 'let', 'Answer area for Cannot be reassigned after initialization');
    expect(rendered.latestAnswer()).toEqual({
      'frag-reassignable-block': 'target-let',
      'frag-cannot-reassign': 'target-let',
    });
  });

  it('ignores drops of tiles that do not belong to the question', () => {
    const rendered = renderQuestion(matchingQ);
    const dataTransfer = makeDataTransfer();
    dataTransfer.setData('text/plain', 'tile-from-another-question');

    fireEvent.drop(screen.getByRole('button', { name: pageZone }), { dataTransfer });

    expect(rendered.latestAnswer()).toBeNull();
    expect(rendered.onChangeSpy).not.toHaveBeenCalled();
    expect(screen.getByRole('status').textContent).toMatch(/does not belong to this question/);
  });
});

it.each([
  [annotationFixture, 'Annotation target 1: greet (the function name)', 'Function name', 'Annotations'],
  [nestingQ, 'Code slot open-1', '<u>', 'Code blocks'],
] as const)('returns a placed block to its bank for $id', async (question, targetName, tileName, bankName) => {
  const rendered = renderQuestion(question);
  await selectAndPlace(rendered, tileName, targetName);
  const target = screen.getByRole('button', { name: targetName });
  expect(target).toHaveAttribute('draggable', 'true');
  const dataTransfer = makeDataTransfer();
  fireEvent.dragStart(target, { dataTransfer });
  fireEvent.drop(screen.getByRole('group', { name: bankName }), { dataTransfer });
  expect(rendered.latestAnswer()).toBeNull();
  expect(target).not.toHaveAttribute('data-occupied');
});

describe('categorisation interactions', () => {
  const semanticZone = 'Category Semantic';
  const nonSemanticZone = 'Category Non-semantic';

  it('assigns a tile to a category and lists it inside the category', async () => {
    const rendered = renderQuestion(categorisationQ);

    await selectAndPlace(rendered, '<div>', semanticZone);

    expect(rendered.latestAnswer()).toEqual({ 'tile-div': 'category-semantic' });
    const semantic = rendered.container.querySelector('[data-category-id="category-semantic"]');
    expect(semantic).not.toBeNull();
    expect(semantic?.querySelector('.placed-tile-label')).toHaveTextContent('<div>');
  });

  it('moves a tile between categories without leaving a copy behind', async () => {
    const rendered = renderQuestion(categorisationQ, { answer: { 'tile-div': 'category-semantic' } });

    await selectAndPlace(rendered, '<div>', nonSemanticZone);

    expect(rendered.latestAnswer()).toEqual({ 'tile-div': 'category-non-semantic' });
    expect(screen.getByRole('status').textContent).toMatch(/Moved/);
    const semantic = rendered.container.querySelector('[data-category-id="category-semantic"]');
    expect(within(semantic as HTMLElement).queryByText('<div>')).toBeNull();
  });

  it('returns a tile to the bank and announces the return', async () => {
    const rendered = renderQuestion(categorisationQ, { answer: { 'tile-nav': 'category-semantic' } });

    await rendered.user.click(screen.getByRole('button', { name: 'Return <nav> to the tile bank' }));

    expect(rendered.latestAnswer()).toEqual({});
    expect(screen.getByRole('status').textContent).toMatch(/Returned/);
  });

  it('accepts native drops into a category and holds several tiles at once', () => {
    const rendered = renderQuestion(categorisationQ, { answer: { 'tile-main': 'category-semantic' } });
    const dataTransfer = makeDataTransfer();

    fireEvent.dragStart(screen.getByRole('button', { name: '<section>' }), { dataTransfer });
    fireEvent.drop(screen.getByRole('button', { name: semanticZone }), { dataTransfer });

    expect(rendered.latestAnswer()).toEqual({
      'tile-main': 'category-semantic',
      'tile-section': 'category-semantic',
    });
    const semantic = rendered.container.querySelector('[data-category-id="category-semantic"]');
    expect(semantic?.querySelectorAll('.placed-tile')).toHaveLength(2);
  });

  it('accepts a drop on the category heading and lets the placed tile be dragged back', () => {
    const rendered = renderQuestion(categorisationQ);
    const bank = screen.getByRole('button', { name: '<div>' }).closest('.tile-bank')!;
    const transfer = makeDataTransfer();
    fireEvent.dragStart(within(bank as HTMLElement).getByRole('button', { name: '<div>' }), { dataTransfer: transfer });
    const heading = screen.getByRole('heading', { name: /^Semantic\b/ });
    fireEvent.drop(heading, { dataTransfer: transfer });
    expect(rendered.latestAnswer()).toEqual({ 'tile-div': 'category-semantic' });

    const placed = heading.parentElement?.querySelector('.placed-tile') as HTMLElement;
    expect(placed).toHaveAttribute('draggable', 'true');
    const returned = makeDataTransfer();
    fireEvent.dragStart(placed, { dataTransfer: returned });
    fireEvent.drop(bank, { dataTransfer: returned });
    expect(rendered.latestAnswer()).toEqual({});
  });

  it('does not bind Delete on the category zone: removal happens per placed tile', async () => {
    const rendered = renderQuestion(categorisationQ, { answer: { 'tile-div': 'category-semantic' } });

    const zone = screen.getByRole('button', { name: semanticZone });
    zone.focus();
    await rendered.user.keyboard('{Delete}');

    expect(rendered.latestAnswer()).toEqual({ 'tile-div': 'category-semantic' });
  });
});

describe('code completion interactions', () => {
  it('identifies linked blanks and grades a single token assignment for each pair of HTML tags', async () => {
    const question = textAndSemantics.questions.find(({ id }) => id.endsWith('.sub-and-sup-marks'))!;
    const rendered = renderQuestion(question);
    const water = screen.getAllByRole('button', { name: 'Linked blank 1: empty' });
    const area = screen.getAllByRole('button', { name: 'Linked blank 2: empty' });

    expect(water.map((button) => button.textContent)).toEqual(['[1]', '[1]']);
    expect(area.map((button) => button.textContent)).toEqual(['[2]', '[2]']);
    expect(screen.getByText(/Blanks with the same number share a token/)).toBeVisible();

    await rendered.user.click(screen.getByRole('button', { name: /^sub$/ }));
    await rendered.user.click(water[1]);
    expect(water.map((button) => button.textContent)).toEqual(['sub', 'sub']);
    expect(area.map((button) => button.textContent)).toEqual(['[2]', '[2]']);

    await rendered.user.click(screen.getByRole('button', { name: /^sup$/ }));
    await rendered.user.click(area[0]);
    expect(area.map((button) => button.textContent)).toEqual(['sup', 'sup']);
    expect(gradeQuestion(question, rendered.latestAnswer()).correct).toBe(true);
  });

  it('announces saved values and empty hints for linked code blanks', () => {
    const question = textAndSemantics.questions.find(({ id }) => id.endsWith('.sub-and-sup-marks'));
    if (question?.type !== 'code-completion') throw new Error('Expected an HTML completion exercise');
    renderQuestion({
      ...question,
      allowTokenReuse: true,
      slots: question.slots.map((slot) => slot.id === 'sup' ? { ...slot, placeholder: 'area tag' } : slot),
    }, { answer: { sub: 'token-1' } });

    const filled = screen.getAllByRole('button', { name: 'Linked blank 1: sub' });
    const empty = screen.getAllByRole('button', { name: 'Linked blank 2: empty, area tag' });
    expect(filled).toHaveLength(2);
    expect(empty.map((button) => button.textContent)).toEqual(['[2] area tag', '[2] area tag']);
    expect(screen.getByText(/You can use a token in more than one group/)).toBeVisible();
  });

  it('preserves the authored code exactly, with slots as inline placeholders', () => {
    const rendered = renderQuestion(nestingQ);

    expect(rendered.container.querySelector('.code-language')?.textContent).toBe('code');
    expect(rendered.container.querySelector('pre')?.textContent).toBe(
      nestingQ.code.replace(/\{\{[^{}]+\}\}/g, '___'),
    );
  });

  it('places a token into an inline slot and renders the token label in place', async () => {
    const rendered = renderQuestion(nestingQ);

    await selectAndPlace(rendered, '<b>', 'Code slot open-1');

    expect(rendered.latestAnswer()).toEqual({ 'open-1': 'token-b-open' });
    expect(screen.getByRole('button', { name: 'Code slot open-1' }).textContent).toBe('<b>');
  });

  it('replaces an occupied slot and moves a token that is placed twice', async () => {
    const rendered = renderQuestion(nestingQ, { answer: { 'open-1': 'token-b-open' } });

    await selectAndPlace(rendered, '<i>', 'Code slot open-1');
    expect(rendered.latestAnswer()).toEqual({ 'open-1': 'token-i-open' });
    expect(screen.getByRole('status').textContent).toMatch(/replacing/);

    await selectAndPlace(rendered, '<i>', 'Code slot open-2');
    expect(rendered.latestAnswer()).toEqual({ 'open-2': 'token-i-open' });
    expect(screen.getByRole('status').textContent).toMatch(/Moved/);
  });

  it('removes a placed token with Delete and Backspace on the focused slot', async () => {
    const rendered = renderQuestion(nestingQ, {
      answer: { 'open-1': 'token-b-open', 'close-1': 'token-b-close' },
    });

    const openSlot = screen.getByRole('button', { name: 'Code slot open-1' });
    openSlot.focus();
    await rendered.user.keyboard('{Delete}');
    expect(rendered.latestAnswer()).toEqual({ 'close-1': 'token-b-close' });

    const closeSlot = screen.getByRole('button', { name: 'Code slot close-1' });
    closeSlot.focus();
    await rendered.user.keyboard('{Backspace}');
    expect(rendered.latestAnswer()).toBeNull();
  });

  it('lets one token fill several slots when token reuse is allowed', async () => {
    const rendered = renderQuestion(tableQ);

    expect(screen.getByText('You can use a block in several blanks.')).toBeInTheDocument();

    await selectAndPlace(rendered, '<tr>', 'Code slot slot-02');
    await selectAndPlace(rendered, '<tr>', 'Code slot slot-08');

    expect(rendered.latestAnswer()).toEqual({ 'slot-02': 'token-tr-open', 'slot-08': 'token-tr-open' });
  });

  it('composes an accepted alternate nesting order through the UI and grades full credit', async () => {
    const rendered = renderQuestion(nestingQ);

    // An accepted alternative order: <i> <b> <u> ... </u> </b> </i>.
    const placements: Array<[string, string]> = [
      ['<i>', 'Code slot open-1'],
      ['<b>', 'Code slot open-2'],
      ['<u>', 'Code slot open-3'],
      ['</u>', 'Code slot close-1'],
      ['</b>', 'Code slot close-2'],
      ['</i>', 'Code slot close-3'],
    ];
    for (const [tile, zone] of placements) {
      await selectAndPlace(rendered, tile, zone);
    }

    const answer = rendered.latestAnswer();
    expect(answer).toEqual({
      'open-1': 'token-i-open',
      'open-2': 'token-b-open',
      'open-3': 'token-u-open',
      'close-1': 'token-u-close',
      'close-2': 'token-b-close',
      'close-3': 'token-i-close',
    });
    const graded = gradeQuestion(nestingQ, answer);
    expect(graded.points).toBe(1);
    expect(graded.correct).toBe(true);
    // The production grader reports which accepted key variant matched.
    expect(graded.note).toBe('Matched an accepted alternative answer key.');
  });
});

describe('code annotation interactions (synthetic fixture)', () => {
  it('keeps the Danish annotation visible after placing it on either kind of target', async () => {
    const question = {
      ...annotationFixture,
      annotations: annotationFixture.annotations.map((annotation) =>
        annotation.id === 'annotation-function-name'
          ? { ...annotation, labelDa: 'Funktionsnavn' }
          : annotation,
      ),
    };
    const rendered = renderQuestion(question);
    const ranged = 'Annotation target 1: greet (the function name)';
    const fallback = 'Annotation target 3: The return statement';

    await selectAndPlace(rendered, 'Function name', ranged);
    const rangedButton = screen.getByRole('button', { name: ranged });
    expect(rangedButton).toHaveAccessibleDescription('Function name Funktionsnavn');
    expect(rangedButton).toHaveTextContent('greet');
    expect(within(rangedButton).getByText('Funktionsnavn')).toHaveAttribute('lang', 'da');
    expect(rendered.latestAnswer()).toEqual({ 'target-function-name': 'annotation-function-name' });

    await selectAndPlace(rendered, 'Function name', fallback);
    const fallbackButton = screen.getByRole('button', { name: fallback });
    expect(fallbackButton).toHaveAccessibleDescription('Function name Funktionsnavn');
    expect(within(fallbackButton).getByText('Funktionsnavn')).toHaveAttribute('lang', 'da');
    expect(rangedButton).not.toHaveAccessibleDescription();
    expect(rendered.latestAnswer()).toEqual({ 'target-return': 'annotation-function-name' });
  });

  it('highlights ranged targets in the code and lists offset-less targets as labelled markers', () => {
    const rendered = renderQuestion(annotationFixture);

    const ranged = screen.getByRole('button', { name: 'Annotation target 1: greet (the function name)' });
    expect(ranged.textContent).toBe('greet');
    expect(screen.getByRole('button', { name: 'Annotation target 2: name (the parameter)' }).textContent).toBe(
      'name',
    );
    expect(rendered.container.querySelector('.target-marker')?.textContent).toBe('1');

    const fallback = screen.getByRole('button', { name: 'Annotation target 3: The return statement' });
    expect(fallback.textContent).toContain('Drop or place an annotation here');
    expect(fallback.textContent).toContain('Slip eller placer en annotation her');
    expect(screen.getByText('Target 3: The return statement')).toBeInTheDocument();
  });

  it('localizes generated line targets and annotation controls for ranged and fallback targets', async () => {
    const question = {
      ...annotationFixture,
      targets: annotationFixture.targets.map((target) => ({
        ...target,
        label:
          target.id === 'target-function-name'
            ? 'Line 1'
            : target.id === 'target-parameter'
              ? 'Line 2'
              : 'Line 3',
      })),
    };
    const rendered = renderQuestion(question);
    const rangedName = 'Annotation target 1: Line 1 / Mål 1: Linje 1';
    const fallbackName = 'Annotation target 3: Line 3 / Mål 3: Linje 3';
    const ranged = screen.getByRole('button', { name: rangedName });
    const fallback = screen.getByRole('button', { name: fallbackName });

    expect(ranged.textContent).toBe('greet');
    expect(fallback.textContent).toContain('Drop or place an annotation here');
    expect(fallback.textContent).toContain('Slip eller placer en annotation her');
    expect(screen.getByText('Target 3: Line 3')).toBeInTheDocument();
    expect(screen.getByText('Mål 3: Linje 3')).toBeInTheDocument();
    expect(screen.getByText('Annotations')).toBeInTheDocument();
    expect(screen.getByText('Annotationer')).toBeInTheDocument();
    expect(screen.getByText(/Drag a label onto the code/)).toBeInTheDocument();
    expect(screen.getByText(/Træk en markør hen på koden/)).toBeInTheDocument();

    await selectAndPlace(rendered, 'Function name', rangedName);
    expect(rendered.latestAnswer()).toEqual({ 'target-function-name': 'annotation-function-name' });

    await selectAndPlace(rendered, 'Function name', fallbackName);
    const remove = screen.getByRole('button', { name: 'Remove Function name from target 3' });
    expect(remove.textContent).toContain('Remove');
    expect(remove.textContent).toContain('Fjern');
    expect(rendered.latestAnswer()).toEqual({ 'target-return': 'annotation-function-name' });
  });

  it('translates simple repeated authored target labels but leaves arbitrary labels unchanged', () => {
    const rendered = renderQuestion({
      ...annotationFixture,
      targets: [
        { id: 'target-field', label: 'the field' },
        { id: 'target-unknown', label: 'custom phrase' },
      ],
      annotations: [{ id: 'annotation-field', label: 'Field' }],
      grading: {
        mode: 'annotation',
        maxPoints: 1,
        expected: { 'target-field': 'annotation-field' },
      },
    });

    expect(
      screen.getByRole('button', { name: 'Annotation target 1: the field / Mål 1: feltet' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Annotation target 2: custom phrase' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Mål 1: feltet')).toBeInTheDocument();
    expect(rendered.latestAnswer()).toBeNull();
  });

  it('places, moves, and removes annotations through the stable-ID tile model', async () => {
    const rendered = renderQuestion(annotationFixture);

    const functionTile = screen.getByRole('button', { name: 'Function name' });
    functionTile.focus();
    await rendered.user.keyboard('{Enter}');
    const rangedZone = screen.getByRole('button', { name: 'Annotation target 1: greet (the function name)' });
    rangedZone.focus();
    await rendered.user.keyboard('{Enter}');
    expect(rendered.latestAnswer()).toEqual({ 'target-function-name': 'annotation-function-name' });

    // One annotation labels one target: selecting it again and activating
    // another target moves the assignment.
    const functionTileAgain = screen.getByRole('button', { name: 'Function name' });
    functionTileAgain.focus();
    await rendered.user.keyboard('[Space]');
    expect(functionTileAgain).toHaveAttribute('aria-pressed', 'true');
    const parameterZone = screen.getByRole('button', { name: 'Annotation target 2: name (the parameter)' });
    parameterZone.focus();
    await rendered.user.keyboard('[Space]');
    expect(rendered.latestAnswer()).toEqual({ 'target-parameter': 'annotation-function-name' });
    expect(screen.getByRole('status').textContent).toMatch(/Moved/);

    parameterZone.focus();
    await rendered.user.keyboard('{Delete}');
    expect(rendered.latestAnswer()).toBeNull();

    // The fallback target accepts a placement too, via its Remove button removal.
    await selectAndPlace(rendered, 'Return statement', 'Annotation target 3: The return statement');
    expect(rendered.latestAnswer()).toEqual({ 'target-return': 'annotation-return-statement' });
    await rendered.user.click(
      screen.getByRole('button', { name: 'Remove Return statement from target 3' }),
    );
    expect(rendered.latestAnswer()).toBeNull();
  });

  it('composes the full annotation key through the UI and grades full credit', async () => {
    const rendered = renderQuestion(annotationFixture);

    await selectAndPlace(rendered, 'Function name', 'Annotation target 1: greet (the function name)');
    await selectAndPlace(rendered, 'Parameter', 'Annotation target 2: name (the parameter)');
    await selectAndPlace(rendered, 'Return statement', 'Annotation target 3: The return statement');

    const graded = gradeQuestion(annotationFixture, rendered.latestAnswer());
    expect(graded.points).toBe(3);
    expect(graded.correct).toBe(true);
    expect(graded.assignments).toHaveLength(3);
  });
});

it('shows each table cell on its own line and grades the same row after marking it', async () => {
  const bug = tables.questions.find((question) => question.id.endsWith('.spanned-cell-repeated'))!;
  const rendered = renderQuestion(bug);
  const repeatedRow = screen.getByRole('button', { name: /Lines 7–11/ });
  const expectedCode = '    <tr>\n        <th scope="rowgroup">Tuesday</th>\n        <td>14:00</td>\n        <td>15:00</td>\n    </tr>';
  expect(repeatedRow.querySelector('code')?.textContent).toBe(expectedCode);

  await rendered.user.click(screen.getByRole('button', { name: 'The bug is here' }));
  await rendered.user.click(repeatedRow);

  expect(repeatedRow.querySelector('code')?.textContent).toBe(expectedCode);
  expect(repeatedRow).toHaveAccessibleDescription('The bug is here Fejlen er her');
  expect(rendered.latestAnswer()).toEqual({ 'line-3': 'bug' });
  const feedback = gradeQuestion(bug, rendered.latestAnswer());
  expect(feedback.correct).toBe(true);
  rendered.unmount();
  renderQuestion(bug, { answer: { 'line-3': 'bug' }, mode: 'review', feedback });
  const review = screen.getByRole('region', { name: 'Answer review' });
  const [submitted, accepted] = within(review).getAllByRole('definition');
  for (const entry of [submitted, accepted]) {
    expect(within(entry).getByText('Lines 7–11')).toBeInTheDocument();
    expect(entry.querySelector('code')?.textContent).toBe(expectedCode.trimStart());
  }
});

describe('visual completion interactions', () => {
  const tileB = 'B: WEB1 Exam, black, large';
  const tileH = 'H: Welcome, black, large';

  it('places a browser tile into a labelled cell and shows its colour and size', async () => {
    const rendered = renderQuestion(visualCompletionQ);

    await selectAndPlace(rendered, tileB, 'Heading area');

    expect(rendered.latestAnswer()).toEqual({ 'cell-heading': 'tile-b' });
    const zone = rendered.container.querySelector('[data-cell-id="cell-heading"] .zone-button');
    expect(zone).not.toBeNull();
    const styled = zone?.querySelector('.tile-text') as HTMLElement;
    expect(styled.textContent).toBe('WEB1 Exam');
    expect(styled.style.color).toBe('black');
    expect(styled.style.fontSize).toBe('1.4rem');
    expect(zone?.textContent).toContain('black');
    expect(zone?.textContent).toContain('large');
  });

  it('replaces an occupied cell and moves a tile between cells', async () => {
    const rendered = renderQuestion(visualCompletionQ, { answer: { 'cell-heading': 'tile-b' } });

    await selectAndPlace(rendered, tileH, 'Heading area');
    expect(rendered.latestAnswer()).toEqual({ 'cell-heading': 'tile-h' });
    expect(screen.getByRole('status').textContent).toMatch(/replacing/);

    await selectAndPlace(rendered, tileH, 'Paragraph area');
    expect(rendered.latestAnswer()).toEqual({ 'cell-paragraph': 'tile-h' });
    expect(screen.getByRole('status').textContent).toMatch(/Moved/);
    expect(
      screen.getByRole('button', { name: 'Heading area' }).textContent,
    ).toBe('Drop or place a tile here');
  });

  it('removes a placed tile with the Remove button and with Delete on the cell', async () => {
    const rendered = renderQuestion(visualCompletionQ, { answer: { 'cell-heading': 'tile-b' } });

    await rendered.user.click(screen.getByRole('button', { name: `Remove ${tileB} from Heading` }));
    expect(rendered.latestAnswer()).toBeNull();

    await selectAndPlace(rendered, tileB, 'Paragraph area');
    const zone = screen.getByRole('button', { name: 'Paragraph area' });
    zone.focus();
    await rendered.user.keyboard('{Delete}');
    expect(rendered.latestAnswer()).toBeNull();
  });

  it('accepts native drops into a cell', () => {
    const rendered = renderQuestion(visualCompletionQ);
    const dataTransfer = makeDataTransfer();

    fireEvent.dragStart(screen.getByRole('button', { name: 'C: Ready, red, small' }), { dataTransfer });
    fireEvent.drop(screen.getByRole('button', { name: 'Paragraph area' }), { dataTransfer });

    expect(rendered.latestAnswer()).toEqual({ 'cell-paragraph': 'tile-c' });
  });

  it('degrades safely when a tile carries a colour that is not a known-safe name', async () => {
    const hostile = {
      ...visualCompletionQ,
      tiles: visualCompletionQ.tiles.map((tile) =>
        tile.id === 'tile-a' ? { ...tile, color: 'url(javascript:alert(1))' } : tile,
      ),
    };
    const rendered = renderQuestion(hostile);

    await selectAndPlace(rendered, 'A: Welcome, url(javascript:alert(1)), large', 'Heading area');

    expect(rendered.latestAnswer()).toEqual({ 'cell-heading': 'tile-a' });
    const styled = rendered.container.querySelector(
      '[data-cell-id="cell-heading"] .zone-button .tile-text',
    ) as HTMLElement;
    expect(styled.textContent).toBe('Welcome');
    expect(styled.style.color).toBe('');
  });

  it('composes the full key through the UI and grades full credit', async () => {
    const rendered = renderQuestion(visualCompletionQ);

    await selectAndPlace(rendered, tileB, 'Heading area');
    await selectAndPlace(rendered, 'C: Ready, red, small', 'Paragraph area');

    const graded = gradeQuestion(visualCompletionQ, rendered.latestAnswer());
    expect(graded.points).toBe(2);
    expect(graded.correct).toBe(true);
    expect(gradeQuestion(visualCompletionQ, correctAnswerFor(visualCompletionQ)).points).toBe(2);
  });
});
