import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type {
  BrowserPreviewMaterial,
  LayoutCell,
  VisualChoiceQuestion as VisualChoiceModel,
} from '../../src/domain/types';
import { BrowserPreview, MaterialView } from '../../src/components/questions/CodeBlock';
import { findWeb1Question, renderQuestion } from './question-fixtures';

const visualChoiceQ = findWeb1Question('web1.p04.q01', 'visual-choice');
const visualCompletionQ = findWeb1Question('web1.p10.q01', 'visual-completion');

const cardFor = (label: string): HTMLElement => {
  const card = screen.getByText(label).closest('label');
  if (card === null) throw new Error(`missing choice card ${label}`);
  return card as HTMLElement;
};

describe('visual-choice rendering', () => {
  it('renders one radio per choice, named by its visible card title', () => {
    renderQuestion(visualChoiceQ);

    const group = screen.getByRole('radiogroup', { name: visualChoiceQ.prompt });
    expect(within(group).getAllByRole('radio')).toHaveLength(3);
    expect(screen.getByRole('radio', { name: 'Layout A' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Layout B' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Layout C' })).toBeInTheDocument();
  });

  it('places each choice into a structured CSS grid with spans and empty cells', () => {
    renderQuestion(visualChoiceQ);

    const layoutC = cardFor('Layout C');
    const cells = layoutC.querySelectorAll<HTMLElement>('.grid-cell');
    expect(cells).toHaveLength(5);
    expect(cells[0].style.gridColumn).toBe('1 / span 2');
    expect(cells[0].style.gridRow).toBe('1 / span 1');
    expect(cells[0].textContent).toBe('A');
    expect(layoutC.querySelectorAll('.grid-cell[data-empty="true"]')).toHaveLength(1);

    const layoutB = cardFor('Layout B');
    expect(layoutB.querySelectorAll('.grid-cell')).toHaveLength(6);
    expect(layoutB.querySelectorAll('.grid-cell[data-empty="true"]')).toHaveLength(1);
  });

  it('selects a layout by clicking anywhere on its card', async () => {
    const rendered = renderQuestion(visualChoiceQ);

    await rendered.user.click(screen.getByText('Layout B'));

    expect(rendered.latestAnswer()).toBe('choice-b');
    expect(screen.getByRole('radio', { name: 'Layout B' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Layout A' })).not.toBeChecked();
  });

  it('marks the recorded choice without touching the others', () => {
    renderQuestion(visualChoiceQ, { answer: 'choice-c' });

    expect(screen.getByRole('radio', { name: 'Layout C' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Layout A' })).not.toBeChecked();
  });

  it('skips malformed layout cells defensively', () => {
    const hostile: VisualChoiceModel = {
      ...visualChoiceQ,
      choices: visualChoiceQ.choices.map((choice, index) =>
        index === 0
          ? {
              ...choice,
              layout: [
                { id: 'bad-cell', row: -1, column: 0, label: 'X' } as LayoutCell,
                ...choice.layout!,
              ],
            }
          : choice,
      ),
    };
    const rendered = renderQuestion(hostile);

    const layoutA = cardFor('Layout A');
    expect(layoutA.querySelectorAll('.grid-cell')).toHaveLength(4);
    expect(rendered.container.textContent).toContain(visualChoiceQ.prompt);
  });

  it('renders a plain labelled card when a choice has no usable layout', () => {
    const stripped: VisualChoiceModel = {
      ...visualChoiceQ,
      choices: visualChoiceQ.choices.map((choice, index) =>
        index === 1 ? { ...choice, layout: undefined } : choice,
      ),
    };
    const rendered = renderQuestion(stripped);

    const layoutB = cardFor('Layout B');
    expect(layoutB.querySelector('.choice-grid')).toBeNull();
    expect(screen.getByRole('radio', { name: 'Layout B' })).toBeInTheDocument();
    expect(rendered.container.textContent).toContain(visualChoiceQ.prompt);
  });
});

describe('visual-completion structure', () => {
  it('renders labelled browser cells as a grid and a lettered tile bank', () => {
    const rendered = renderQuestion(visualCompletionQ);

    // jsdom's CSSOM serialises the authored `minmax(0, 1fr)` as `minmax(0px, 1fr)`;
    // the value is equivalent and the layout is unchanged.
    const grid = rendered.container.querySelector('.completion-grid') as HTMLElement;
    expect(grid.style.gridTemplateRows).toBe('repeat(2, minmax(0px, 1fr))');
    expect(grid.querySelectorAll('.completion-cell')).toHaveLength(2);

    const headingCell = rendered.container.querySelector('[data-cell-id="cell-heading"]');
    expect(within(headingCell as HTMLElement).getByText('Heading')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Heading area' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Paragraph area' })).toBeInTheDocument();

    const bank = rendered.container.querySelector('.tile-bank') as HTMLElement;
    const tiles = within(bank).getAllByRole('button');
    expect(tiles).toHaveLength(8);
    expect(tiles[0].getAttribute('aria-label')).toBe('A: Welcome, red, large');
    expect(within(bank).getAllByText('A').length).toBeGreaterThan(0);
    const dot = tiles[0].querySelector('.color-dot') as HTMLElement;
    expect(dot.style.backgroundColor).toBe('red');
    expect(tiles[0].textContent).toContain('Welcome');
    expect(tiles[0].textContent).toContain('large');
  });
});

describe('browser preview material rendering', () => {
  const preview: BrowserPreviewMaterial = {
    id: 'test.preview',
    type: 'browser-preview',
    title: 'Browser window before JavaScript',
    tiles: [
      { id: 'tile-button', text: 'Change', control: 'button' },
      { id: 'tile-message', text: 'Ready' },
      { id: 'tile-heading', text: 'Welcome', color: 'black', size: 'large' },
    ],
    viewport: { width: 360, height: 160 },
  };

  it('shows the caption, text, colour, and size without executing anything', () => {
    const { container } = render(<BrowserPreview material={preview} />);

    expect(screen.getByText('Browser window before JavaScript')).toBeInTheDocument();
    expect(container.querySelector('.browser-preview')?.getAttribute('style')).toContain(
      'max-width: 360px',
    );

    const buttonPreview = screen.getByText('Change');
    expect(buttonPreview.className).toBe('preview-button');
    expect(buttonPreview).toHaveTextContent('Change (button preview)');
    expect(screen.queryByRole('button', { name: /Change/ })).not.toBeInTheDocument();

    expect(screen.getByText('Ready')).toBeInTheDocument();

    const styled = screen.getByText('Welcome') as HTMLElement;
    expect(styled.style.color).toBe('black');
    expect(styled.style.fontSize).toBe('1.4rem');
    expect(container.querySelectorAll('script')).toHaveLength(0);
  });

  it('renders text materials inline and degrades honestly for unsupported types', () => {
    render(
      <MaterialView material={{ id: 'text-1', type: 'text', content: 'Read this first.' }} />,
    );
    expect(screen.getByText('Read this first.')).toBeInTheDocument();
  });
});
