import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(resolve(process.cwd(), 'src/app/styles.css'), 'utf8').toLowerCase();

const OLD_GREENS = [
  '#52745b', '#829e8a', '#f3f8f3', '#263d31', '#466453', '#e6efe7', '#a4b7a9', '#f8faf8', '#f4f6f2',
  '#d8e0d8', '#e2e8e2', '#fbfdfb', '#c9d7cd', '#7fae86', '#f0f7f0', '#b9c8bb',
];

describe('blue theme', () => {
  it('defines the blue palette on :root', () => {
    expect(css).toContain('--accent: #1f5fbf');
    expect(css).toContain('--bg: #f3f6fb');
    expect(css).toContain('--focus: #f0a400');
  });

  it.each(OLD_GREENS)('no longer uses %s', (hex) => {
    expect(css).not.toContain(hex);
  });

  it('draws the selected check mark without text, keeping accessible names clean', () => {
    const afterRules = css.match(/\.option[^{]*::after[^{]*\{[^}]*\}/g) ?? [];
    expect(afterRules.length).toBeGreaterThan(0);
    afterRules.forEach((rule) => expect(rule).toMatch(/content: '';/));
  });

  it('outlines a selected answer box', () => {
    expect(css).toMatch(/\.option:has\(input:checked\)[^{]*\{[^}]*outline: 3px solid var\(--accent\)/);
  });
});
