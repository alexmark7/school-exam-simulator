import { screen } from '@testing-library/react';
import { act } from 'react';
import { describe, expect, it } from 'vitest';

describe('application shell', () => {
  it('starts through the browser entry point with the title and the course landing', async () => {
    document.body.innerHTML = '<div id="root"></div>';

    await act(async () => {
      await import('../../src/main');
    });

    expect(document.title).toBe('School Exam Simulator');
    expect(screen.getByRole('heading', { name: 'School Exam Simulator' })).toBeInTheDocument();
    // The built-in registrations are visible from the first paint, and both
    // synthetic demo courses are marked as such.
    expect(screen.getByRole('heading', { name: 'WEB1 Web Development' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Synthetic Java Fundamentals' })).toBeInTheDocument();
    expect(screen.getAllByText('Synthetic demonstration course').length).toBeGreaterThanOrEqual(2);
  });
});
