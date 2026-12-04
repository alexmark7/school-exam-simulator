import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { UmlDiagram } from '../../src/components/questions/UmlDiagram';
import { umlExamples } from '../../src/data/pro1/uml-examples';

it('provides a Danish reading of the same UML relationships and multiplicities', () => {
  const { container } = render(<UmlDiagram material={umlExamples.library} />);
  const diagram = screen.getByRole('img', { name: umlExamples.library.title });
  expect(diagram).toHaveAccessibleDescription(expect.stringContaining('Library and Book are joined by a plain line.'));
  const danishText = container.querySelector('[lang="da"]');
  expect(danishText).toHaveTextContent('Library og Book er forbundet med en linje.');
  expect(danishText).toHaveTextContent('Ved Library står 1. Ved Book står 0..*.');
  expect(diagram).toHaveAccessibleDescription(expect.stringContaining('Ved Book står 0..*.'));
});
