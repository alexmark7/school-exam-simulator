import { screen } from '@testing-library/react';
import { act } from 'react';
import { describe, expect, it } from 'vitest';

describe('application shell', () => {
  it('starts through the browser entry point with the title and empty registry state', async () => {
    document.body.innerHTML = '<div id="root"></div>';

    await act(async () => {
      await import('../../src/main');
    });

    expect(document.title).toBe('School Exam Simulator');
    expect(screen.getByRole('heading', { name: 'School Exam Simulator' })).toBeInTheDocument();
    expect(screen.getByText('No courses are registered yet.')).toBeInTheDocument();
  });
});
