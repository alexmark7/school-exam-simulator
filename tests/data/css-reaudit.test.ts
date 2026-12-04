import { describe, expect, it } from 'vitest';
import { gradeQuestion } from '../../src/core/grading/grader';
import { pool as basics } from '../../src/data/pools/css/01-basics';
import { pool as typography } from '../../src/data/pools/css/08-typography';
import { pool as stacking } from '../../src/data/pools/css/13-stacking-context';
import { pool as navigation } from '../../src/data/pools/css/20-navigation-bar';
import { pool as forms } from '../../src/data/pools/css/21-form-styling';
import { pool as transitions } from '../../src/data/pools/css/22-transitions-and-animations';
import { pool as designSystems } from '../../src/data/pools/css/23-design-systems';
import { pool as usability } from '../../src/data/pools/css/25-usability-testing';
import type { NotePool } from '../../src/data/pools/types';
import type { Question } from '../../src/domain/types';

function question(pool: NotePool, id: string): Question {
  const found = pool.questions.find((candidate) => candidate.id === id);
  if (!found) throw new Error(`Missing question ${id}`);
  return found;
}

function typed(pool: NotePool, id: string) {
  const found = question(pool, id);
  if (found.type !== 'code-completion' || found.inputMode !== 'typed') {
    throw new Error(`${id} is not a typed question`);
  }
  return found;
}

function single(pool: NotePool, id: string) {
  const found = question(pool, id);
  if (found.type !== 'single-select') throw new Error(`${id} is not a single-select question`);
  return found;
}

function multi(pool: NotePool, id: string) {
  const found = question(pool, id);
  if (found.type !== 'multi-select') throw new Error(`${id} is not a multi-select question`);
  return found;
}

const points = (pool: NotePool, id: string, answer: Parameters<typeof gradeQuestion>[1]) =>
  gradeQuestion(question(pool, id), answer).points;

describe('CSS re-audit corrections', () => {
  it('qualifies the relative href statement and retires the old keyed option', () => {
    expect(question(basics, 'web1.web.css.01-basics.external-benefits').retired).toBe(true);
    const corrected = multi(basics, 'web1.web.css.01-basics.external-href-base-url');
    expect(corrected.options[3].label).toContain('Without a <base href>');
    expect(corrected.grading.expected).toContain('option-4');
  });

  it('does not promise fallback rendering during loading, and corrects the text-transform feedback', () => {
    expect(question(typography, 'web1.web.css.08-typography.generic-family-during-loading').retired).toBe(true);
    const corrected = single(typography, 'web1.web.css.08-typography.fallback-family-loading-behaviour');
    expect(corrected.options[corrected.options.findIndex(({ id }) => id === 'option-1')].label).toContain(
      'whenever fallback rendering is enabled',
    );
    const transform = single(typography, 'web1.web.css.08-typography.text-transform-does-not-rewrite');
    expect(transform.explanation).toContain('textContent');
    expect(transform.explanation).not.toContain('copied or accessed text');
  });

  it('keeps static flex and grid items out of the ordinary-block stacking example', () => {
    expect(question(stacking, 'web1.web.css.13-stacking-context.context-creators').retired).toBe(true);
    const creators = question(stacking, 'web1.web.css.13-stacking-context.context-creators-position-exceptions');
    if (creators.type !== 'categorisation') throw new Error('Expected categorisation');
    expect(creators.tiles.some(({ label }) => label.includes('not a flex or grid item'))).toBe(true);
    const snippets = question(stacking, 'web1.web.css.13-stacking-context.context-snippets-position-exceptions');
    if (snippets.type !== 'matching') throw new Error('Expected matching');
    expect(snippets.fragments.some(({ label }) => label.includes('not a flex or grid item'))).toBe(true);
  });

  it('ties marker removal to display: list-item and fixes the focus-visible description', () => {
    expect(question(navigation, 'web1.web.css.20-navigation-bar.list-layout-claims').retired).toBe(true);
    const markers = question(navigation, 'web1.web.css.20-navigation-bar.list-display-marker-claims');
    if (markers.type !== 'matrix') throw new Error('Expected matrix');
    expect(markers.rows.some(({ label }) => label.includes('display: list-item to display: block'))).toBe(true);
    expect(question(navigation, 'web1.web.css.20-navigation-bar.state-selectors').retired).toBe(true);
    const states = question(navigation, 'web1.web.css.20-navigation-bar.state-selectors-focus-visible');
    if (states.type !== 'matching') throw new Error('Expected matching');
    expect(states.targets.some(({ label }) => label.includes('visible focus indicator is appropriate'))).toBe(true);
  });

  it('requires a placeholder in the placeholder-shown selector and keeps the bug on the span line', () => {
    expect(question(forms, 'web1.web.css.21-form-styling.placeholder-shown-selector').retired).toBe(true);
    const placeholder = typed(forms, 'web1.web.css.21-form-styling.placeholder-shown-text-input');
    expect(placeholder.code).toContain('input[placeholder]:not(:{{answer}}):invalid');
    expect(question(forms, 'web1.web.css.21-form-styling.hard-coded-column-line').retired).toBe(true);
    const span = question(forms, 'web1.web.css.21-form-styling.hard-coded-column-span');
    if (span.type !== 'code-annotation') throw new Error('Expected code annotation');
    expect(span.code).toContain('grid-template-columns: minmax(0, 1fr);');
    expect(Object.keys(span.grading.expected as Record<string, string>)).toEqual(['line-9']);
  });

  it('accepts equivalent transition durations and fixes the shifted/reduced-motion blanks', () => {
    expect(question(transitions, 'web1.web.css.22-transitions-and-animations.write-transition').retired).toBe(true);
    expect(points(transitions, 'web1.web.css.22-transitions-and-animations.background-transition-duration', { answer: '180ms' })).toBe(1);
    expect(points(transitions, 'web1.web.css.22-transitions-and-animations.background-transition-duration', { answer: '.18s' })).toBe(1);
    expect(points(transitions, 'web1.web.css.22-transitions-and-animations.background-transition-duration', { answer: '0.18s' })).toBe(1);
    expect(points(transitions, 'web1.web.css.22-transitions-and-animations.background-transition-duration', { answer: '180' })).toBe(0);

    expect(points(transitions, 'web1.web.css.22-transitions-and-animations.shifted-panel-distance', { answer: '1rem' })).toBe(1);
    expect(points(transitions, 'web1.web.css.22-transitions-and-animations.shifted-panel-distance', { answer: 'translateX(1rem)' })).toBe(0);

    expect(points(transitions, 'web1.web.css.22-transitions-and-animations.reduced-motion-feature-value', { answer: 'reduce' })).toBe(1);
    expect(points(transitions, 'web1.web.css.22-transitions-and-animations.reduced-motion-feature-value', { answer: '@media (prefers-reduced-motion: reduce)' })).toBe(0);

    const toggle = single(transitions, 'web1.web.css.22-transitions-and-animations.toggle-transition-not-synchronous');
    const toggleCode = toggle.material && 'content' in toggle.material ? String(toggle.material.content) : '';
    expect(toggleCode).toContain('transition: transform 200ms ease');
    expect(toggleCode).toContain('.panel.is-shifted');
  });

  it('keys both valid keyframe endpoint notations and rejects the wrong case', () => {
    expect(question(transitions, 'web1.web.css.22-transitions-and-animations.write-keyframes').retired).toBe(true);
    const keyframes = multi(transitions, 'web1.web.css.22-transitions-and-animations.valid-keyframes-rule');
    expect(keyframes.options[0].label).toBe('@keyframes appear { from { opacity: 0; } to { opacity: 1; } }');
    expect(keyframes.options[1].label).toBe('@keyframes appear { 0% { opacity: 0; } 100% { opacity: 1; } }');
    expect(keyframes.options[2].label).toContain('@keyframes Appear');
    expect(points(transitions, keyframes.id, ['option-1', 'option-2'])).toBe(1);
    expect(points(transitions, keyframes.id, ['option-1', 'option-3'])).toBe(0);
  });

  it('accepts every valid outline order and fixes the selector in the focus rule', () => {
    expect(question(designSystems, 'web1.web.css.23-design-systems.button-focus-rule').retired).toBe(true);
    const focus = typed(designSystems, 'web1.web.css.23-design-systems.focus-ring-outline-value');
    expect(focus.code).toContain('.button:focus-visible');
    expect(focus.code).not.toContain('{{answer}} '); // the answer is only the outline value
    [
      '3px solid #0f172a',
      '3px #0f172a solid',
      'solid 3px #0f172a',
      'solid #0f172a 3px',
      '#0f172a 3px solid',
      '#0f172a solid 3px',
    ].forEach((value) => {
      expect(points(designSystems, focus.id, { answer: value }), value).toBe(1);
    });
  });

  it('replaces the unsupported “struggled with A” inference in the A/B explanation question', () => {
    expect(question(usability, 'web1.web.css.25-usability-testing.ab-why-gap').retired).toBe(true);
    const corrected = single(usability, 'web1.web.css.25-usability-testing.ab-outcome-not-cause');
    expect(corrected.options[0].label).toContain('Why more customers completed a purchase with B than with A');
    expect(corrected.explanation).not.toContain('observing participants');
  });
});
