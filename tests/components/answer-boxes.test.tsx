import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Bilingual } from '../../src/components/questions/answer-controls';
import { gradeQuestion } from '../../src/core/grading/grader';
import type { MatchingQuestion, MatrixQuestion, MultiSelectQuestion, SingleSelectQuestion } from '../../src/domain/types';
import { findWeb1Question, renderQuestion } from './question-fixtures';

const base = findWeb1Question('web1.p02.q01', 'single-select');
const single: SingleSelectQuestion = {
  ...base,
  options: base.options.map((option, index) => ({ ...option, labelDa: `Dansk ${index}` })),
  explanationDa: 'Dansk forklaring.',
};
const multiBase = findWeb1Question('web1.p05.q02', 'multi-select');
const multi: MultiSelectQuestion = {
  ...multiBase,
  options: multiBase.options.map((option, index) => ({ ...option, labelDa: `Flere ${index}` })),
};
const matrixBase = findWeb1Question('web1.p05.q01', 'matrix');
const matrix: MatrixQuestion = {
  ...matrixBase,
  rows: matrixBase.rows.map((row, index) => ({ ...row, labelDa: `Række ${index}` })),
  columnsDa: matrixBase.columns.map((_, index) => `Kolonne ${index}`),
};
const matchingBase = findWeb1Question('web1.p01.q02', 'matching');
const matching: MatchingQuestion = {
  ...matchingBase,
  fragments: matchingBase.fragments.map((tile, index) => ({ ...tile, labelDa: `Brik ${index}` })),
};

afterEach(cleanup);

describe('Bilingual', () => {
  it('renders the Danish text in its own lang="da" span only when present', () => {
    const { container } = render(
      <>
        <Bilingual en="Variable" da="Variabel" />
        <Bilingual en="Only English" />
      </>,
    );
    expect(container.querySelector('.bi-da')).toHaveAttribute('lang', 'da');
    expect(container.querySelectorAll('.bi-da')).toHaveLength(1);
    expect(container.querySelectorAll('.bi-en')).toHaveLength(2);
  });

  it('hides a Danish text that reads the same as the English', () => {
    const { container } = render(<Bilingual en="20!end" da="20!end" />);
    expect(container.querySelectorAll('.bi-da')).toHaveLength(0);
  });

  it('gives an option whose Danish equals its English no dangling description', () => {
    const same: SingleSelectQuestion = {
      ...single,
      options: single.options.map((option) => ({ ...option, labelDa: option.label })),
    };
    renderQuestion(same);
    const radio = screen.getByRole('radio', { name: same.options[1].label });
    expect(radio).not.toHaveAttribute('aria-describedby');
    expect(radio).not.toHaveAttribute('aria-labelledby');
  });
});

describe('answer boxes', () => {
  it('selects an option when its Danish text is clicked', async () => {
    const { user, onChangeSpy } = renderQuestion(single);
    await user.click(screen.getByText('Dansk 1'));
    expect(onChangeSpy).toHaveBeenLastCalledWith(single.options[1].id);
  });

  it('keeps the English accessible name and adds the Danish as its description', () => {
    renderQuestion(single);
    const radio = screen.getByRole('radio', { name: single.options[1].label });
    expect(radio).toHaveAccessibleDescription('Dansk 1');
  });

  it('marks the selected box with data-selected for styling', async () => {
    const { user, container } = renderQuestion(single);
    await user.click(screen.getByText('Dansk 2'));
    const boxes = [...container.querySelectorAll('.option')];
    expect(boxes.map((box) => box.getAttribute('data-selected'))).toEqual(
      single.options.map((_, index) => (index === 2 ? 'true' : null)),
    );
  });

  it('toggles a multiple-choice box from anywhere inside it', async () => {
    const { user, onChangeSpy, container } = renderQuestion(multi);
    const box = container.querySelectorAll('.option')[0] as HTMLElement;
    await user.click(box.querySelector('.bi-da')!);
    expect(onChangeSpy).toHaveBeenLastCalledWith([multi.options[0].id]);
    expect(box).toHaveAttribute('data-selected', 'true');
  });

  it('labels matrix cells in both languages and selects from the cell text', async () => {
    const { user, onChangeSpy } = renderQuestion(matrix);
    expect(screen.getByText('Række 0')).toHaveAttribute('lang', 'da');
    const firstRow = screen.getByRole('group', { name: matrix.rows[0].label });
    await user.click(within(firstRow).getByText('Kolonne 1'));
    expect(onChangeSpy).toHaveBeenLastCalledWith({ [matrix.rows[0].id]: matrix.columns[1] });
  });

  it('shows Danish under matching fragments', () => {
    renderQuestion(matching);
    expect(screen.getAllByText('Brik 0')[0]).toHaveAttribute('lang', 'da');
  });

  it('shows the Danish explanation in review', () => {
    const answer = single.options[0].id;
    renderQuestion(single, { answer, mode: 'review', feedback: gradeQuestion(single, answer) });
    expect(screen.getByText('Dansk forklaring.')).toHaveAttribute('lang', 'da');
  });
});
