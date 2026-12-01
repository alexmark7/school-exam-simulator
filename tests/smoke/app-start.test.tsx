import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../../src/app/App';

describe('application shell', () => {
  it('shows the title and the empty course registry state', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'School Exam Simulator' })).toBeInTheDocument();
    expect(screen.getByText('No courses are registered yet.')).toBeInTheDocument();
  });
});
