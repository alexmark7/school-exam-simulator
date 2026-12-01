import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

describe('data validation command', () => {
  it('validates the synthetic Java demo fixture', () => {
    const output = execFileSync(
      'npm',
      ['run', 'validate:data', '--', 'data/demo/synthetic-java-bank.json'],
      {
        encoding: 'utf8',
      },
    );

    expect(output).toContain('Validated data/demo/synthetic-java-bank.json');
  });
});
