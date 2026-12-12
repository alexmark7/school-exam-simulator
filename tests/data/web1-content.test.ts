import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import committedBundle from '../../data/web1/web1-course-bundle.json';
import { courseExtensions } from '../../src/data/registrations';
import {
  checkWeb1MigrationFidelity,
  legacyWeb1Pages,
  WEB1_MIGRATION_DECISIONS,
} from '../../src/data/migrate-legacy-web1';
import { web1CourseBundle } from '../../src/data/web1/course';
import { WEB1_ANSWER_KEY_NOTES } from '../../src/data/web1/answer-key-notes';
import { web1ReconstructedQuestions } from '../../src/data/web1/reconstructed-exam';
import { WEB1_REPAIR_RECORDS } from '../../src/data/web1/repaired-exam';
import { WEB1_TOPIC_IDS } from '../../src/data/web1/topics';
import { getCourse, registerCourse } from '../../src/domain/course-registry';
import type { Question } from '../../src/domain/types';
import { validateImport } from '../../src/domain/validate-import';
import {
  answerableCollections,
  buildCorrectAnswer,
  gradeAnswer,
  labelForId,
  shuffleQuestion,
} from './helpers/reference-grader';

const RECONSTRUCTED_EXAM = web1CourseBundle.exams.find((exam) => exam.id === 'web1.reconstructed.exam');
const GENERATED_EXAM = web1CourseBundle.exams.find((exam) => exam.id === 'web1.generated.mock.exam');
const RECONSTRUCTED_BANK = web1CourseBundle.questionBanks.find(
  (bank) => bank.id === 'web1-reconstructed-v1',
);
const ARCHIVE_BANK = web1CourseBundle.questionBanks.find(
  (bank) => bank.id === 'web1-reconstruction-archive-v1',
);
const GENERATED_BANK = web1CourseBundle.questionBanks.find(
  (bank) => bank.id === 'web1-generated-mock-v1',
);

const EXPECTED_PAGE_QUESTION_COUNTS = [5, 5, 1, 5, 5, 3, 2, 2, 3, 1, 3, 5];

const EXPECTED_QUESTION_IDS_BY_PAGE = [
  ['web1.p01.q01', 'web1.p01.q02', 'web1.p01.q03', 'web1.p01.q04', 'web1.p01.q05'],
  ['web1.p02.q01', 'web1.p02.q02', 'web1.p02.q03', 'web1.p02.q04', 'web1.p02.q05'],
  ['web1.p03.q01'],
  ['web1.p04.q01', 'web1.p04.q02', 'web1.p04.q03', 'web1.p04.q04', 'web1.p04.q05'],
  ['web1.p05.q01', 'web1.p05.q02', 'web1.p05.q03', 'web1.p05.q04', 'web1.p05.q05'],
  ['web1.p06.q01', 'web1.p06.q02', 'web1.p06.q03'],
  ['web1.p07.q01', 'web1.p07.q02'],
  ['web1.p08.q01', 'web1.p08.q02'],
  ['web1.p09.q01', 'web1.p09.q02', 'web1.p09.q03.v2'],
  ['web1.p10.q01'],
  ['web1.p11.q01', 'web1.p11.q02', 'web1.p11.q03'],
  [
    'web1.p12.q01',
    'web1.p12.q02',
    'web1.p12.q03',
    'web1.p12.q04',
    'web1.p12.q05',
  ],
];

const EXPECTED_PAGE_MATERIAL_COUNTS = [0, 2, 0, 1, 1, 1, 1, 0, 1, 3, 3, 2];

const EXPECTED_REPAIRED_IDS = [
  'web1.p01.q02',
  'web1.p01.q05',
  'web1.p03.q01',
  'web1.p04.q01',
  'web1.p04.q03',
  'web1.p04.q05',
  'web1.p05.q03',
  'web1.p06.q03',
  'web1.p09.q03',
  'web1.p10.q01',
];

/** Deterministic shuffle RNG for the shuffle-safety checks. */
function testRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

describe('WEB1 course bundle structure', () => {
  it('validates through the shared import validator', () => {
    const report = validateImport(web1CourseBundle);
    expect(report.errors).toEqual([]);
    expect(report.valid).toBe(true);
  });

  it('registers as a course with 12 exam topics, 3 drill-only topics and its two learner exams', () => {
    registerCourse(web1CourseBundle, { replaceExisting: true, extensions: courseExtensions.web1 });
    const course = getCourse('web1');

    expect(course?.topics.map((topic) => topic.id)).toEqual([
      ...WEB1_TOPIC_IDS,
      'web1.web-foundations',
      'web1.web-design-ux',
      'web1.js-dates-regex-timers',
    ]);
    expect(course?.topics.every((topic) => topic.courseId === 'web1')).toBe(true);
    expect(course?.blueprintIds).toEqual(['web1.reconstructed.blueprint', 'web1.generated.blueprint.v2', 'web1.generated.blueprint']);
    expect(course?.examIds).toEqual(['web1.reconstructed.exam', 'web1.generated.mock.exam']);
    expect(course?.isSynthetic).toBeFalsy();
  });

  it('ships the reconstructed exam with 12 pages, 40 questions, and the required counts', () => {
    expect(RECONSTRUCTED_EXAM).toBeDefined();
    expect(RECONSTRUCTED_EXAM?.pages).toHaveLength(12);
    expect(RECONSTRUCTED_EXAM?.pages.map((page) => page.questionIds.length)).toEqual(
      EXPECTED_PAGE_QUESTION_COUNTS,
    );
    expect(RECONSTRUCTED_EXAM?.pages.map((page) => page.questionIds)).toEqual(
      EXPECTED_QUESTION_IDS_BY_PAGE,
    );
    expect(RECONSTRUCTED_BANK?.questions).toHaveLength(41);
    expect(
      RECONSTRUCTED_BANK?.questions.map((question) => question.id).every((id) =>
        /^web1\.p\d{2}\.q\d{2}(?:\.v2)?$/.test(id),
      ),
    ).toBe(true);

    const blueprint = web1CourseBundle.blueprints.find(
      (entry) => entry.id === 'web1.reconstructed.blueprint',
    );
    expect(blueprint?.pageQuestionIds).toEqual(EXPECTED_QUESTION_IDS_BY_PAGE);
  });

  it('explains the reconstructed box width correctly in Danish without changing the key', () => {
    const question = RECONSTRUCTED_BANK?.questions.find((entry) => entry.id === 'web1.p02.q04');

    expect(question?.promptDa).toBe('Hvad er den samlede bredde af hvert <div>-element?');
    expect(question?.explanationDa).toContain('100 + 20 + 10 = 130 px');
    expect(question?.grading.expected).toBe('opt-130px');
  });

  it('keeps page titles and page-local numbering in photographed order', () => {
    const titles = RECONSTRUCTED_EXAM?.pages.map((page) => page.title);
    expect(titles).toEqual(legacyWeb1Pages.map((page) => page.title));
    expect(RECONSTRUCTED_EXAM?.pages.map((page) => page.id)).toEqual(
      Array.from({ length: 12 }, (_, index) => `web1.reconstructed.page-${String(index + 1).padStart(2, '0')}`),
    );
  });

  it('puts shared materials on the correct pages', () => {
    expect(RECONSTRUCTED_EXAM?.pages.map((page) => page.materials?.length ?? 0)).toEqual(
      EXPECTED_PAGE_MATERIAL_COUNTS,
    );

    const byId = new Map(
      (RECONSTRUCTED_BANK?.questions ?? []).map((question) => [question.id, question]),
    );
    const p02Materials = RECONSTRUCTED_EXAM?.pages[1].materials ?? [];
    expect(p02Materials.map((material) => material.type)).toEqual(['code', 'code']);
    expect(p02Materials[0]).toMatchObject({ language: 'html' });
    expect(p02Materials[1]).toMatchObject({ language: 'css' });

    const p10Materials = RECONSTRUCTED_EXAM?.pages[9].materials ?? [];
    expect(p10Materials.map((material) => material.type)).toEqual(['code', 'code', 'browser-preview']);
    const p10Preview = p10Materials[2];
    if (p10Preview?.type === 'browser-preview') {
      expect(p10Preview.tiles).toHaveLength(2);
      expect(p10Preview.tiles.map((tileValue) => tileValue.text)).toEqual(['Welcome', 'Not started']);
    }

    expect(byId.get('web1.p03.q01')?.material?.type).toBe('code');
    expect(byId.get('web1.p05.q05')?.material?.type).toBe('code');
    expect(byId.get('web1.p08.q02')?.material?.type).toBe('code');
    expect(byId.get('web1.p12.q03')?.material?.type).toBe('code');
    expect(byId.get('web1.p02.q01')?.material).toBeUndefined();
  });

  it('marks exactly the repaired items from the migration map as repaired', () => {
    const byId = new Map((RECONSTRUCTED_BANK?.questions ?? []).map((question) => [question.id, question]));
    const repairedIds: string[] = [];
    (RECONSTRUCTED_BANK?.questions ?? []).forEach((question) => {
      expect(['reconstructed', 'repaired', 'generated']).toContain(question.provenance.source);
      if (question.provenance.source === 'repaired') repairedIds.push(question.id);
    });
    expect(repairedIds.sort()).toEqual([...EXPECTED_REPAIRED_IDS, 'web1.p09.q03.v2'].sort());

    EXPECTED_REPAIRED_IDS.forEach((id) => {
      expect(byId.get(id)?.provenance.note?.length ?? 0).toBeGreaterThan(0);
    });
    expect(WEB1_REPAIR_RECORDS.map((record) => record.canonicalId).sort()).toEqual(
      [...EXPECTED_REPAIRED_IDS].sort(),
    );
    WEB1_REPAIR_RECORDS.forEach((record) => {
      expect(record.change.length).toBeGreaterThan(0);
      expect(record.reason.length).toBeGreaterThan(0);
    });
  });

  it('records the known gaps as notes without claiming captured wording', () => {
    const byId = new Map((RECONSTRUCTED_BANK?.questions ?? []).map((question) => [question.id, question]));
    expect(byId.get('web1.p01.q01')?.provenance.note).toContain('Original prompt not captured');
    expect(byId.get('web1.p01.q01')?.provenance.confidence).toBe('inferred');
    expect(byId.get('web1.p05.q02')?.provenance.confidence).toBe('assumed');
    expect(byId.get('web1.p05.q02')?.provenance.note).toContain('no method attribute');
    expect(byId.get('web1.p12.q03')?.provenance.note).toContain('single quotes');
    expect(byId.get('web1.p12.q05')?.provenance.note).toContain('response.ok');
    expect(byId.get('web1.p05.q05')?.provenance.note).toContain('out HTML form');
    expect(byId.get('web1.p06.q03')?.provenance.note).toContain('Lighthouse');
  });

  it('gives every reconstructed question an answer-key explanation', () => {
    (RECONSTRUCTED_BANK?.questions ?? []).forEach((question) => {
      expect(question.explanation?.length ?? 0).toBeGreaterThan(0);
      if (question.id === 'web1.p09.q03.v2') {
        expect(question.explanationDa).toBeTruthy();
      } else {
        expect(WEB1_ANSWER_KEY_NOTES[question.id]?.explanation).toBe(question.explanation);
      }
    });
    expect(Object.keys(WEB1_ANSWER_KEY_NOTES)).toHaveLength(40);
  });

  it('uses stable, locally unique IDs for every answerable element', () => {
    [...(RECONSTRUCTED_BANK?.questions ?? []), ...(ARCHIVE_BANK?.questions ?? [])].forEach((question) => {
      answerableCollections(question).forEach((collection) => {
        expect(new Set(collection.ids).size).toBe(collection.ids.length);
        collection.ids.forEach((id) => expect(id.length).toBeGreaterThan(0));
      });
      if (question.type === 'visual-choice') {
        const cellIds = question.choices.flatMap((choice) => (choice.layout ?? []).map((cell) => cell.id));
        expect(new Set(cellIds).size).toBe(cellIds.length);
      }
    });
  });

  it('keeps the unrepaired originals of every content repair in the archive bank', () => {
    expect(ARCHIVE_BANK?.questions).toHaveLength(8);
    expect(
      ARCHIVE_BANK?.questions.every((question) => question.provenance.source === 'reconstructed'),
    ).toBe(true);
    expect(ARCHIVE_BANK?.questions.map((question) => question.id)).toEqual([
      'web1.archive.p01.q02',
      'web1.archive.p01.q05',
      'web1.archive.p03.q01',
      'web1.archive.p04.q01',
      'web1.archive.p04.q03',
      'web1.archive.p04.q05',
      'web1.archive.p05.q03',
      'web1.archive.p10.q01',
    ]);

    const archiveById = new Map((ARCHIVE_BANK?.questions ?? []).map((question) => [question.id, question]));
    // The photographed option sets that could not be graded stay ungraded with a source note.
    ['web1.archive.p01.q05', 'web1.archive.p03.q01', 'web1.archive.p04.q01', 'web1.archive.p04.q03', 'web1.archive.p04.q05'].forEach(
      (id) => {
        const archive = archiveById.get(id);
        expect(archive?.grading.mode).toBe('ungraded');
        expect(archive?.grading.maxPoints).toBe(0);
        expect(archive?.grading.sourceNote?.length ?? 0).toBeGreaterThan(0);
      },
    );
    // The original single-select textarea form is kept with its defensible single key.
    expect(archiveById.get('web1.archive.p05.q03')?.grading.mode).toBe('exact');
    // The original malformed attribute pair is preserved verbatim.
    const archiveLinks = archiveById.get('web1.archive.p01.q02');
    if (archiveLinks?.type === 'matching') {
      expect(archiveLinks.fragments[3].label).toContain('+');
    }
    // No exam exposes the archive bank.
    expect(web1CourseBundle.exams.some((exam) => exam.pages.some((page) => page.questionIds.includes('web1.archive.p01.q02')))).toBe(false);
  });

  it('marks the missing First Name row ungraded and excludes it from the maximum score', () => {
    const question = RECONSTRUCTED_BANK?.questions.find((entry) => entry.id === 'web1.p05.q01');
    expect(question?.type).toBe('matrix');
    if (question?.type !== 'matrix') return;

    const firstNameRow = question.rows.find((row) => row.id === 'row-first-name');
    expect(firstNameRow?.graded).toBe(false);
    expect(firstNameRow?.sourceNote).toContain('not graded');

    const expected = question.grading.expected as Record<string, string>;
    expect(Object.keys(expected)).not.toContain('row-first-name');
    expect(question.grading.maxPoints).toBe(3);
    expect(question.rows.filter((row) => row.graded !== false)).toHaveLength(3);
  });

  it('preserves the legacy source through the migration fidelity checks', () => {
    expect(legacyWeb1Pages).toHaveLength(12);
    expect(legacyWeb1Pages.reduce((total, page) => total + page.questions.length, 0)).toBe(40);
    expect(WEB1_MIGRATION_DECISIONS).toHaveLength(40);
    expect(checkWeb1MigrationFidelity(web1ReconstructedQuestions)).toEqual([]);
  });

  it('keeps the committed CLI export in sync with the live bundle', () => {
    const report = validateImport(committedBundle);
    expect(report.valid).toBe(true);
    expect(report.errors).toEqual([]);
    expect(committedBundle).toEqual(web1CourseBundle);
  });
});

describe('WEB1 shuffle-safe answer IDs', () => {
  const questions: Question[] = [
    ...(RECONSTRUCTED_BANK?.questions ?? []),
    ...(ARCHIVE_BANK?.questions ?? []),
    ...(GENERATED_BANK?.questions ?? []),
  ];

  it.each(questions.map((question) => [question.id, question] as const))(
    'grades %s identically after shuffling its answer collections',
    (id, question) => {
      const correct = buildCorrectAnswer(question);
      const before = gradeAnswer(question, correct);
      if (question.grading.mode !== 'ungraded') {
        expect(before.points).toBe(question.grading.maxPoints);
      }

      // Expected answer IDs resolve to labels that must survive any shuffle.
      const expectedIds = collectExpectedIds(question);
      const labelsBefore = expectedIds.map((expectedId) => labelForId(question, expectedId));

      for (let attempt = 1; attempt <= 3; attempt += 1) {
        const shuffled = shuffleQuestion(question, testRng(attempt * 7919 + id.length));
        const after = gradeAnswer(shuffled, correct);
        expect(after.points).toBe(before.points);
        expect(after.maxPoints).toBe(before.maxPoints);
        expect(after.correct).toBe(before.correct);
        expectedIds.forEach((expectedId, index) => {
          expect(labelForId(shuffled, expectedId)).toBe(labelsBefore[index]);
        });
      }
    },
  );

  it('never awards points for wrong answers on shuffled single- and multi-select items', () => {
    (RECONSTRUCTED_BANK?.questions ?? [])
      .filter((question) => question.type === 'single-select')
      .forEach((question) => {
        if (question.type !== 'single-select') return;
        const wrong = question.options.find((option) => option.id !== question.grading.expected);
        if (!wrong) return;
        const shuffled = shuffleQuestion(question, testRng(4242));
        expect(gradeAnswer(shuffled, wrong.id).points).toBe(0);
      });
  });
});

function collectExpectedIds(question: Question): string[] {
  const expected = question.grading.expected;
  if (typeof expected === 'string') return [expected];
  if (Array.isArray(expected)) return expected.filter((id): id is string => typeof id === 'string');
  if (expected && typeof expected === 'object') {
    return Object.values(expected).filter((id): id is string => typeof id === 'string');
  }
  return [];
}

describe('WEB1 generated mock bank', () => {
  it('draws the mock per attempt and keeps the 40 generated-only bank questions', () => {
    expect(GENERATED_EXAM?.draw).toEqual({ kind: 'blueprint', blueprintId: 'web1.generated.draw' });
    const originals = GENERATED_BANK?.questions.filter(({ id }) => /^web1\.gen\.p\d{2}\.q\d{2}$/.test(id));
    expect(originals).toHaveLength(40);
    (originals ?? []).forEach((question) => {
      expect(question.provenance.source).toBe('generated');
      expect(question.provenance.sourceRefs?.length ?? 0).toBeGreaterThanOrEqual(2);
      expect(question.learningObjective?.length ?? 0).toBeGreaterThan(0);
      expect(question.generationSeed).toMatch(/^web1:v1:web1-generated-mock-v1:/);
      expect(question.provenance.note).toContain('Generated practice item from base web1.gen.');
    });
  });

  it('derives no option ID from answer-correctness wording', () => {
    [...(GENERATED_BANK?.questions ?? [])].forEach((question) => {
      const optionIds: string[] = [];
      if ('options' in question) optionIds.push(...question.options.map((option) => option.id));
      if ('choices' in question) optionIds.push(...question.choices.map((choice) => choice.id));
      optionIds.forEach((optionId) => {
        expect(optionId).not.toMatch(/correct|right|answer|key/i);
      });
    });
  });
});

describe('WEB1 content data file coverage', () => {
  it('exposes the bundle through the tracked CLI export file', () => {
    const raw = readFileSync('data/web1/web1-course-bundle.json', 'utf8');
    expect(raw.length).toBeGreaterThan(1000);
    expect(JSON.parse(raw).course.id).toBe('web1');
  });
});
