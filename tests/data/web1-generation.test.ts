import { describe, expect, it } from 'vitest';
import {
  deriveQuestionSeed,
  generateWeb1Mock,
  hashString,
} from '../../src/data/generate-web1-mock';
import { WEB1_GENERATED_MOCK_SEED, web1GeneratedMockBank } from '../../src/data/web1/generated-mock-exam';
import { web1CourseBundle } from '../../src/data/web1/course';
import { web1ReconstructedBank } from '../../src/data/web1/reconstructed-exam';
import { web1ReconstructionArchiveBank } from '../../src/data/web1/repaired-exam';
import type { ImportBundle, Material, Question } from '../../src/domain/types';
import { validateImport } from '../../src/domain/validate-import';
import { buildCorrectAnswer, gradeAnswer, labelForId, shuffleQuestion } from './helpers/reference-grader';

/**
 * Seeded generation contract for the WEB1 mock exam: the same seed reproduces
 * item IDs, prompts, and answers; a different seed produces a changed but
 * valid variation; and every generated answer is recomputed from the
 * scenario shown to the learner.
 */

function bankOf(mock: ReturnType<typeof generateWeb1Mock>): Question[] {
  return mock.bank.questions;
}

function byId(mock: ReturnType<typeof generateWeb1Mock>, id: string): Question {
  const found = bankOf(mock).find((question) => question.id === id);
  if (!found) throw new Error(`Missing generated question ${id}`);
  return found;
}

function materialText(mock: ReturnType<typeof generateWeb1Mock>, materialId: string): string {
  const pages = mock.exam.pages.flatMap((page) => page.materials ?? []);
  const material = pages.find((entry: Material) => entry.id === materialId);
  if (!material || material.type !== 'code') {
    throw new Error(`Missing generated material ${materialId}`);
  }
  return material.content;
}

function assembleBundle(mock: ReturnType<typeof generateWeb1Mock>): ImportBundle {
  return {
    ...web1CourseBundle,
    questionBanks: [web1ReconstructedBank, web1ReconstructionArchiveBank, mock.bank],
    blueprints: web1CourseBundle.blueprints.map((blueprint) =>
      blueprint.id === mock.blueprint.id ? mock.blueprint : blueprint,
    ),
    exams: [web1CourseBundle.exams[0], mock.exam],
  };
}

describe('WEB1 seeded generation reproducibility', () => {
  it('reproduces the same items, prompts, and answers for the same seed', () => {
    const first = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);
    const second = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);

    expect(JSON.stringify(second)).toBe(JSON.stringify(first));
    expect(JSON.stringify(bankOf(first))).toBe(JSON.stringify(web1GeneratedMockBank.questions));
    expect(JSON.stringify(first.exam)).toBe(
      JSON.stringify(web1CourseBundle.exams.find((exam) => exam.id === 'web1.generated.mock.exam')),
    );
  });

  it('derives stable per-question seeds from the attempt seed', () => {
    expect(deriveQuestionSeed('attempt-1', 'web1.gen.p02.box-model-width')).toBe(
      'web1:v1:attempt-1:web1.gen.p02.box-model-width',
    );
    expect(deriveQuestionSeed('attempt-2', 'web1.gen.p02.box-model-width')).not.toBe(
      deriveQuestionSeed('attempt-1', 'web1.gen.p02.box-model-width'),
    );
    expect(hashString('web1:v1:x:y')).toBe(hashString('web1:v1:x:y'));
    expect(hashString('web1:v1:x:y')).not.toBe(hashString('web1:v1:x:z'));
  });

  it('produces a changed but valid variation for a different seed', () => {
    const first = generateWeb1Mock('attempt-alpha');
    const second = generateWeb1Mock('attempt-beta');

    // Same stable question IDs across seeds.
    expect(bankOf(second).map((entry) => entry.id)).toEqual(bankOf(first).map((entry) => entry.id));
    expect(second.exam.pages.map((page) => page.questionIds)).toEqual(
      first.exam.pages.map((page) => page.questionIds),
    );

    // Different content somewhere: prompts, values, or option order.
    const differences = bankOf(first).filter((entry, index) => {
      const other = bankOf(second)[index];
      return JSON.stringify(entry) !== JSON.stringify(other);
    });
    expect(differences.length).toBeGreaterThan(0);
    expect(differences.length).toBeLessThanOrEqual(bankOf(first).length);

    // The varied exam still passes the full bundle validator.
    const report = validateImport(assembleBundle(second));
    expect(report.errors).toEqual([]);
    expect(report.valid).toBe(true);
  });

  it('records per-item seeds and generated provenance on every question', () => {
    const mock = generateWeb1Mock('attempt-gamma');
    bankOf(mock).forEach((entry) => {
      expect(entry.provenance.source).toBe('generated');
      expect(entry.generationSeed).toBe(deriveQuestionSeed('attempt-gamma', entryBaseId(entry)));
      expect(entry.provenance.sourceRefs?.length ?? 0).toBeGreaterThanOrEqual(2);
      expect(entry.learningObjective?.length ?? 0).toBeGreaterThan(0);
      expect(entry.provenance.note).toContain('Generated practice item from base ');
    });
  });

  it('varies option order between seeds while keeping answer IDs semantic', () => {
    const first = generateWeb1Mock('attempt-alpha');
    const second = generateWeb1Mock('attempt-beta');

    const reordered = bankOf(first).filter((entry, index) => {
      if (entry.type !== 'single-select' || !('options' in entry)) return false;
      const other = bankOf(second)[index];
      if (other.type !== 'single-select') return false;
      const labelsFirst = entry.options.map((option) => option.label);
      const labelsSecond = other.options.map((option) => option.label);
      return (
        JSON.stringify(labelsFirst) !== JSON.stringify(labelsSecond) &&
        JSON.stringify([...labelsFirst].sort()) === JSON.stringify([...labelsSecond].sort())
      );
    });
    expect(reordered.length).toBeGreaterThan(0);
  });

  it('grades its own correct answers and stays correct after shuffling', () => {
    const mock = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);
    bankOf(mock).forEach((entry) => {
      const correct = buildCorrectAnswer(entry);
      const before = gradeAnswer(entry, correct);
      expect(before.points).toBe(entry.grading.maxPoints);

      const shuffled = shuffleQuestion(entry, () => 0.73);
      const after = gradeAnswer(shuffled, correct);
      expect(after.points).toBe(before.points);
      expect(after.correct).toBe(true);
    });
  });
});

function entryBaseId(entry: Question): string {
  // The base id is embedded at the end of the provenance note: "base <id>."
  const match = /Generated practice item from base (\S+)\.$/.exec(entry.provenance.note ?? '');
  if (!match) throw new Error(`Question ${entry.id} lacks a base id in its provenance note`);
  return match[1];
}

describe('WEB1 generated answers are recomputed from their scenarios', () => {
  it('recomputes the box-model width from the shared generated CSS', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p02.q01');
      const css = materialText(mock, 'web1.gen.p02.mat.css');
      const width = Number(/width:\s*(\d+)px/.exec(css)?.[1]);
      const padding = Number(/padding:\s*(\d+)px/.exec(css)?.[1]);
      const border = Number(/border:\s*(\d+)px/.exec(css)?.[1]);
      const total = width + 2 * padding + 2 * border;
      expect(total).toBeGreaterThan(width + 2 * padding);
      expect(labelForId(target, target.grading.expected as string)).toBe(`${total}px`);
    }
  });

  it('recomputes the media-query column count at the asked width', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p03.q01');
      const css = materialText(mock, 'web1.gen.p03.mat.css');
      const askedWidth = Number(/at (\d+)px/.exec(target.prompt)?.[1]);
      const mediaRules = Array.from(
        css.matchAll(/@media \(max-width:\s*(\d+)px\)[\s\S]*?grid-template-columns:\s*([^;]+);/g),
      ).map((match) => ({
        threshold: Number(match[1]),
        columns: match[2].trim().split(/\s+/).length,
      }));
      const baseColumns = /grid-template-columns:\s*([^;]+);/.exec(css)?.[1].trim().split(/\s+/).length ?? 3;
      const applicable = mediaRules.filter((rule) => askedWidth <= rule.threshold);
      const shown = applicable.length > 0 ? applicable[applicable.length - 1].columns : baseColumns;
      expect(labelForId(target, target.grading.expected as string)).toBe(`${shown}`);
    }
  });

  it('recomputes the grid layout choices from the generated grid', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p04.q01');
      const html = materialText(mock, 'web1.gen.p04.mat.html');
      const columns = /grid-template-columns:\s*([^;]+);/.exec(html)?.[1].trim().split(/\s+/).length ?? 2;
      const spanEnd = Number(/grid-column:\s*1\s*\/\s*(\d+);/.exec(html)?.[1]);
      expect(spanEnd - 1).toBe(columns);

      if (target.type !== 'visual-choice') throw new Error('p04.q01 is not a visual choice');
      const expectedChoice = target.choices.find((choice) => choice.id === target.grading.expected);
      const occupied = (expectedChoice?.layout ?? [])
        .filter((cell) => cell.label !== '')
        .map((cell) => ({
          row: cell.row,
          column: cell.column,
          label: cell.label,
          columnSpan: cell.columnSpan ?? 1,
        }));

      const simulation: Array<{ row: number; column: number; label: string; columnSpan: number }> = [
        { row: 0, column: 0, label: 'A', columnSpan: columns },
      ];
      let row = 1;
      let column = 0;
      for (const label of ['B', 'C', 'D']) {
        if (column >= columns) {
          row += 1;
          column = 0;
        }
        simulation.push({ row, column, label, columnSpan: 1 });
        column += 1;
      }
      expect(occupied).toEqual(simulation);
    }
  });

  it('recomputes the fifth-item placement from the generated columns', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p04.q02');
      const html = materialText(mock, 'web1.gen.p04.mat.html');
      const columns = /grid-template-columns:\s*([^;]+);/.exec(html)?.[1].trim().split(/\s+/).length ?? 2;

      // Items: A spans row 1; B, C, D fill; the fifth item lands either in the
      // row D occupies (columns 2) or starts a new row (columns 3).
      const fitsExistingRow = columns === 2;
      const expectedId = fitsExistingRow ? 'opt-fill-existing-row' : 'opt-create-new-row';
      expect(target.grading.expected).toBe(expectedId);
      const label = labelForId(target, expectedId);
      if (fitsExistingRow) {
        expect(label).toContain('row 3');
      } else {
        expect(label).toContain('row 3');
      }
    }
  });

  it('revalidates the generated phone against the generated pattern', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p05.q01');
      const form = materialText(mock, 'web1.gen.p05.mat.html');
      const patternSource = /\[0-9\]\{(\d+)\}-\[0-9\]\{(\d+)\}-\[0-9\]\{(\d+)\}/.exec(form)?.[0];
      const pattern = new RegExp(`^${patternSource}$`);
      if (target.type !== 'single-select') throw new Error('p05.q01 is not single select');
      const matching = target.options.filter((option) => pattern.test(option.label));
      expect(matching).toHaveLength(1);
      expect(target.grading.expected).toBe(matching[0].id);
    }
  });

  it('reclassifies the generated age matrix from the generated bounds', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p05.q02');
      const form = materialText(mock, 'web1.gen.p05.mat.html');
      const min = Number(/min="(\d+)"/.exec(form)?.[1]);
      const max = Number(/max="(\d+)"/.exec(form)?.[1]);
      if (target.type !== 'matrix') throw new Error('p05.q02 is not a matrix');

      const expected = target.grading.expected as Record<string, string>;
      target.rows.forEach((row) => {
        const age = Number(/Age: (\d+)/.exec(row.label)?.[1]);
        expect(expected[row.id]).toBe(age >= min && age <= max ? 'valid' : 'invalid');
      });
      expect(new Set(target.columns)).toEqual(new Set(['valid', 'invalid']));
    }
  });

  it('recomputes the shadowed scope output', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p07.q01');
      const js = materialText(mock, 'web1.gen.p07.mat.js');
      const inner = /function \w+\(\) \{\s*\n\s*let \w+ = "([^"]+)";/.exec(js)?.[1];
      expect(labelForId(target, target.grading.expected as string)).toBe(inner);
    }
  });

  it('recomputes the nested call and the closure counter', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const nested = byId(mock, 'web1.gen.p09.q01');
      const js = materialText(mock, 'web1.gen.p09.mat.js');
      const factor = Number(/return n \* (\d+);/.exec(js)?.[1]);
      const input = Number(/(\d+)\)\)\);$/m.exec(js)?.[1]);
      expect(labelForId(nested, nested.grading.expected as string)).toBe(`Result: ${input * factor}`);

      const closure = byId(mock, 'web1.gen.p09.q02');
      const closureJs = (closure.material as { content: string }).content;
      const start = Number(/let count = (\d+);/.exec(closureJs)?.[1]);
      expect(labelForId(closure, closure.grading.expected as string)).toBe(`${start + 3}`);
    }
  });

  it('recomputes the DOM browser output tiles', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p10.q01');
      const js = materialText(mock, 'web1.gen.p10.mat.js');
      const headingText = /heading\.textContent = "([^"]+)"/.exec(js)?.[1];
      const paragraphColor = /status\.style\.color = "([^"]+)"/.exec(js)?.[1];
      const paragraphText = /status\.textContent = "([^"]+)"/.exec(js)?.[1];

      if (target.type !== 'visual-completion') throw new Error('p10.q01 is not visual completion');
      const expected = target.grading.expected as Record<string, string>;
      const headingTile = target.tiles.find((tile) => tile.id === expected['cell-heading']);
      const paragraphTile = target.tiles.find((tile) => tile.id === expected['cell-paragraph']);
      expect(headingTile).toMatchObject({ text: headingText, color: 'black', size: 'large' });
      expect(paragraphTile).toMatchObject({ text: paragraphText, color: paragraphColor, size: 'small' });
    }
  });

  it('recomputes the toggle text from the asked click count', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p11.q01');
      const js = materialText(mock, 'web1.gen.p11.mat.js');
      const initial = /let text = "([^"]+)"/.exec(js)?.[1];
      const alternate = /text = "([^"]+)";\n\s+}/.exec(js)?.[1];
      const clicks = Number(/after the \d+(?:nd|rd|th) click/.exec(target.prompt)?.[0].match(/\d+/)?.[0]);
      let text = initial;
      for (let index = 0; index < clicks; index += 1) {
        text = text === initial ? alternate : initial;
      }
      expect(labelForId(target, target.grading.expected as string)).toBe(text);
    }
  });

  it('recomputes the JSON price from the generated records', () => {
    for (const seed of ['attempt-alpha', 'attempt-beta', 'attempt-delta']) {
      const mock = generateWeb1Mock(seed);
      const target = byId(mock, 'web1.gen.p12.q01');
      const json = materialText(mock, 'web1.gen.p12.mat.json');
      const js = materialText(mock, 'web1.gen.p12.mat.js');
      const data = JSON.parse(json) as Array<{ name: string; price: number }>;
      const index = Number(/data\[(\d+)\]\.price/.exec(js)?.[1]);
      expect(labelForId(target, target.grading.expected as string)).toBe(`${data[index].price}`);
    }
  });

  it('accepts every nesting permutation in the generated nesting item', () => {
    const mock = generateWeb1Mock('attempt-alpha');
    const target = byId(mock, 'web1.gen.p01.q03');
    if (target.type !== 'code-completion') throw new Error('p01.q03 is not code completion');
    const tokens = new Map((target.tokens ?? []).map((token) => [token.id, token.label]));
    const expected = target.grading.expected as Record<string, string>;

    // The chosen elements' ids come from the expected map.
    const openIds = [expected['slot-01'], expected['slot-02'], expected['slot-03']];
    const closeIds = [expected['slot-04'], expected['slot-05'], expected['slot-06']];
    openIds.forEach((id) => expect(tokens.get(id)).toMatch(/^<\w+>$/));
    closeIds.forEach((id) => expect(tokens.get(id)).toMatch(/^<\/\w+>$/));

    const permutations = [
      [0, 1, 2],
      [0, 2, 1],
      [1, 0, 2],
      [1, 2, 0],
      [2, 0, 1],
      [2, 1, 0],
    ];
    // Open and close tokens of one element share the element id suffix.
    const closeOf = (openId: string) => openId.replace('-open', '-close');
    permutations.forEach((order) => {
      const answer = {
        'slot-01': openIds[order[0]],
        'slot-02': openIds[order[1]],
        'slot-03': openIds[order[2]],
        'slot-04': closeOf(openIds[order[2]]),
        'slot-05': closeOf(openIds[order[1]]),
        'slot-06': closeOf(openIds[order[0]]),
      };
      const result = gradeAnswer(target, answer);
      expect(result.correct).toBe(true);
      expect(result.points).toBe(1);
    });

    // Wrong nesting (closing in the same order as opening) is rejected.
    const invalid = {
      'slot-01': openIds[0],
      'slot-02': openIds[1],
      'slot-03': openIds[2],
      'slot-04': closeOf(openIds[0]),
      'slot-05': closeOf(openIds[1]),
      'slot-06': closeOf(openIds[2]),
    };
    expect(gradeAnswer(target, invalid).correct).toBe(false);
  });
});

describe('WEB1 notes-backed expansion beyond the photographed exam', () => {
  const NEW_CONCEPT_QUESTIONS: ReadonlyArray<readonly [string, string]> = [
    ['web1.gen.p02.q02', 'inherited'],
    ['web1.gen.p03.q02', 'flex'],
    ['web1.gen.p06.q01', 'alt text'],
    ['web1.gen.p06.q02', 'keyboard'],
    ['web1.gen.p09.q02', 'closure'],
    ['web1.gen.p10.q02', 'textContent'],
    ['web1.gen.p11.q02', 'removes a handler'],
    ['web1.gen.p12.q02', 'response.ok'],
    ['web1.gen.p12.q03', 'async'],
  ];

  it('adds note-backed concepts with uncertainty notes and source references', () => {
    const mock = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);
    NEW_CONCEPT_QUESTIONS.forEach(([id, keyword]) => {
      const entry = byId(mock, id);
      expect(`${entry.prompt} ${entry.learningObjective ?? ''}`).toContain(keyword);
      expect(entry.provenance.note).toContain('may exceed the photographed WEB1 exam scope');
      expect((entry.provenance.sourceRefs ?? []).some((ref) => ref.includes('Web Notes Research Archive'))).toBe(
        true,
      );
    });
  });

  it('never presents generated practice as photographed exam content', () => {
    const mock = generateWeb1Mock(WEB1_GENERATED_MOCK_SEED);
    bankOf(mock).forEach((entry) => {
      expect(entry.provenance.source).toBe('generated');
      expect(entry.provenance.sourceRefs?.some((ref) => ref.startsWith('reports/'))).toBe(true);
    });
  });
});
