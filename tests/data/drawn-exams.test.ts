import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { createDrill, drawExam, drawPagesFor } from '../../src/core/exams/draw';
import { resolveExamPages, resolveExamQuestions } from '../../src/core/exams/exam-selection';
import { gradeQuestion } from '../../src/core/grading/grader';
import { generateWeb1Mock } from '../../src/data/generate-web1-mock';
import { notesManifest } from '../../src/data/pools/notes-manifest';
import { courseExtensions } from '../../src/data/registrations';
import { web1CourseBundle } from '../../src/data/web1/course';
import { getCourse, registerCourse } from '../../src/domain/course-registry';
import type { CourseRegistration, Exam, Question } from '../../src/domain/types';
import { validateImport } from '../../src/domain/validate-import';
import { buildCorrectAnswer } from './helpers/reference-grader';

const SEEDS = Array.from({ length: 50 }, (_, index) => `drawn-exams-${index}`);
const PRO1_COUNTS = [3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4];
const WEB1_COUNTS = [5, 5, 1, 5, 5, 3, 2, 2, 3, 1, 3, 5];
const OPTIONAL_JAVA = ['pro1.lambdas', 'pro1.streams', 'pro1.javadoc'];

const pro1 = () => getCourse('pro1') as CourseRegistration;
const web1 = () => getCourse('web1') as CourseRegistration;
const examOf = (course: CourseRegistration, id: string) =>
  course.exams.find((exam) => exam.id === id) as Exam;

function draw(course: CourseRegistration, examId: string, seed: string) {
  const exam = drawExam({
    exam: examOf(course, examId),
    pages: drawPagesFor(course, examOf(course, examId)),
    questions: course.questionBanks.flatMap((bank) => bank.questions),
    generators: course.generators ?? new Map(),
    seed,
    recentIds: new Set(),
  });
  return { exam, questions: resolveExamQuestions(exam, course.questionBanks, course.generators) };
}

function expectFullMarks(question: Question) {
  const result = gradeQuestion(question, buildCorrectAnswer(question));
  expect(result.points, question.id).toBe(question.grading.maxPoints);
}

const liveQuestions = (course: CourseRegistration) =>
  course.questionBanks.flatMap((bank) => bank.questions).filter((question) => !question.retired);

it.each([['WEB1', web1], ['PRO1', pro1]] as const)('%s annotation keys can be completed with the available markers', (_, course) => {
  for (const question of liveQuestions(course())) {
    if (question.type !== 'code-annotation') continue;
    const placements = Object.values(question.grading.expected as Record<string, string>);
    expect(new Set(placements).size, question.id).toBe(placements.length);
    expect(placements, question.id).toHaveLength(
      question.requiredPlacements ?? Math.min(question.targets.length, question.annotations.length),
    );
  }
});

describe('drawn PRO1 mock', () => {
  it('is a version 4 definition drawn from its blueprint', () => {
    const mock = examOf(pro1(), 'pro1.mock.exam');
    expect(mock.version).toBe(4);
    expect(mock.draw).toEqual({ kind: 'blueprint', blueprintId: 'pro1.mock.draw' });
    const blueprint = pro1().drawBlueprints?.find(({ id }) => id === 'pro1.mock.draw');
    const caseIds = blueprint?.pages.find(({ scenario }) => scenario)?.scenario?.generatorIds ?? [];
    expect(new Set(caseIds).size).toBe(12);
    for (const id of caseIds) {
      expect(pro1().generators?.get(id)?.typeKey).toBe('case');
      expect(pro1().generators?.get(id.replace(/@3$/, '@1'))?.typeKey).toBe('case');
      expect(pro1().generators?.get(id.replace(/@3$/, '@2'))?.typeKey).toBe('case');
    }
  });

  it('draws 40 questions on 12 pages, never optional topics, and three different UML cases', () => {
    const variants = new Set<string>();
    for (const seed of SEEDS) {
      const { exam, questions } = draw(pro1(), 'pro1.mock.exam', seed);
      expect(
        exam.pages.map((page) => page.questionIds.length),
        seed,
      ).toEqual(PRO1_COUNTS);
      expect(questions).toHaveLength(40);
      expect(questions.some((question) => question.type === 'code-completion' && question.inputMode === 'typed')).toBe(false);
      expect(
        questions.filter((question) =>
          question.topics.some((topic) => OPTIONAL_JAVA.includes(topic)),
        ),
      ).toEqual([]);
      const cases = exam.generated?.filter((ref) => ref.generatorId.startsWith('pro1.case.')) ?? [];
      expect(cases).toHaveLength(3);
      expect(new Set(cases.map((ref) => ref.generatorId)).size, seed).toBe(3);
      resolveExamPages(exam, pro1().generators).slice(-3).forEach((page) => {
        expect(
          page.materials?.map((material) => material.type),
          seed,
        ).toEqual(['uml']);
      });
      expect(
        exam.pages
          .slice(-3)
          .map((page) => page.title)
          .every((title) => / \/ /.test(title)),
      ).toBe(true);
      questions.forEach(expectFullMarks);
      variants.add(
        questions
          .slice(0, 28)
          .map((question) => question.id)
          .join(),
      );
    }
    expect(variants.size).toBeGreaterThan(40);
  });

  it('draws code blocks in all three case pages and no typed code in a new mock', () => {
    const { exam } = draw(pro1(), 'pro1.mock.exam', 'valid');
    const questions = resolveExamQuestions(exam, pro1().questionBanks, pro1().generators);
    expect(questions.some((question) => question.type === 'code-completion' && question.inputMode === 'typed')).toBe(false);
    for (const index of [31, 35, 39]) {
      expect(questions[index]).toMatchObject({
        type: 'code-completion',
        slots: expect.arrayContaining([expect.objectContaining({ id: 'match' })]),
      });
    }
    const bundle = {
      schemaVersion: 1 as const,
      course: {
        id: 'pro1',
        title: 'PRO1',
        topics: pro1().topics,
        blueprintIds: pro1().blueprintIds,
        examIds: [exam.id],
      },
      blueprints: pro1().blueprints,
      questionBanks: pro1().questionBanks,
      exams: [exam],
    };
    expect(validateImport(bundle).errors).toEqual([]);
  });
});

describe('drawn WEB1 mock', () => {
  it('gives the old prose-only mock items code-based drill replacements and retains the archived keys', () => {
    const bank = web1().questionBanks.flatMap(({ questions }) => questions);
    for (const suffix of ['02.q02', '02.q04', '03.q02', '07.q02', '08.q02', '09.q03', '10.q02']) {
      const id = `web1.gen.p${suffix}`;
      const old = bank.find((question) => question.id === id);
      const replacement = bank.find((question) => question.id === `${id}.v2`);
      expect(old?.retired, id).toBe(true);
      expect(replacement?.retired, id).toBeFalsy();
      expect(replacement?.material?.type, id).toBe('code');
      expect(replacement?.noteId, id).toBe(old?.noteId);
      if (!old || !replacement) throw new Error(`Missing archived or replacement exercise ${id}`);
      expectFullMarks(old);
      expectFullMarks(replacement);
    }
  });

  it('is a version 4 definition drawn from its blueprint', () => {
    const mock = examOf(web1(), 'web1.generated.mock.exam');
    expect(mock.version).toBe(4);
    expect(mock.draw).toEqual({ kind: 'blueprint', blueprintId: 'web1.generated.draw' });
  });

  it('keeps the 12 page titles and counts, with fresh scenario items on every page', () => {
    const titles = generateWeb1Mock('titles').exam.pages.map((page) => page.title);
    const scenarioPrompts = new Set<string>();
    for (const seed of SEEDS) {
      const { exam, questions } = draw(web1(), 'web1.generated.mock.exam', seed);
      expect(exam.pages.map((page) => page.title)).toEqual(titles);
      expect(
        exam.pages.map((page) => page.questionIds.length),
        seed,
      ).toEqual(WEB1_COUNTS);
      expect(questions).toHaveLength(40);
      expect(questions.some((question) => question.type === 'code-completion' && question.inputMode === 'typed')).toBe(false);
      expect(exam.generated?.map(({ generatorId }) => generatorId)).toEqual(
        WEB1_COUNTS.map((_, index) => `web1.scenario.page-${String(index + 1).padStart(2, '0')}@3`),
      );
      for (const question of questions) {
        expect(question.id, seed).toMatch(/^web1\.scenario\./);
        expect(question.promptDa, question.id).toBeTruthy();
        expect(question.explanation, question.id).toBeTruthy();
        expect(question.explanationDa, question.id).toBeTruthy();
        expectFullMarks(question);
        scenarioPrompts.add(JSON.stringify(question));
      }
    }
    expect(scenarioPrompts.size).toBeGreaterThan(40 * 10);
  });

  it('distinguishes let from const in the new declaration scenario without changing old snapshots', () => {
    const seed = 'audit-0:web1.generated.page-08';
    const old = web1().generators!.get('web1.scenario.page-08@1')!.build(seed, 'old').questions[0];
    const current = web1().generators!.get('web1.scenario.page-08@2')?.build(seed, 'new').questions[0];
    expect(old.type).toBe('matching');
    expect(current?.type).toBe('matching');
    if (old.type !== 'matching' || current?.type !== 'matching') throw new Error('Expected declaration matching');
    expect(old.targets.map(({ id }) => id)).toContain('target-const');
    expect(old.fragments.find(({ id }) => id === 'stmt-tdz')?.label).toBe(
      'Throws a ReferenceError before its declaration inside the block',
    );
    expect(current.fragments.find(({ id }) => id === 'stmt-tdz')).toMatchObject({
      label: expect.stringContaining('Can be reassigned'),
      labelDa: expect.stringContaining('tildeles en ny værdi'),
    });
    expect(current.grading).toEqual(old.grading);
  });

  it('uses the shared functions program for the output, scope and role questions in fresh mocks', () => {
    for (const seed of SEEDS.slice(0, 10)) {
      const course = web1();
      const { exam, questions } = draw(course, 'web1.generated.mock.exam', seed);
      const page = resolveExamPages(exam, course.generators)[8];
      const code = page.materials?.find((material) => material.type === 'code');
      const [output, scope, roles] = page.questionIds.map((id) => questions.find((question) => question.id === id));
      expect([output?.type, scope?.type, roles?.type]).toEqual(['single-select', 'single-select', 'code-annotation']);
      if (code?.type !== 'code' || output?.type !== 'single-select' || scope?.type !== 'single-select' || roles?.type !== 'code-annotation') {
        throw new Error('Expected three questions based on the shared functions code');
      }

      const log: string[] = [];
      const parameterType = runInNewContext(`${code.content}\ntypeof n`, {
        console: { log: (line: string) => log.push(line) },
      });
      expect(log).toEqual([output.options.find(({ id }) => id === output.grading.expected)?.label]);
      expect(scope.options.find(({ id }) => id === scope.grading.expected)?.label).toBe(`\`"${parameterType}"\``);
      expect(roles.code).toBe(code.content);
      expect(roles.targets).toHaveLength(5);
      const targets = [...roles.targets].sort((a, b) => a.start! - b.start!);
      targets.forEach(({ start, end, label }, index) => {
        expect(start).toBeGreaterThanOrEqual(targets[index - 1]?.end ?? 0);
        expect(roles.code.slice(start, end)).toBe(label?.split('(')[0]);
      });
      for (const question of [output, scope, roles]) {
        expect(question.explanation, question.id).toBeTruthy();
        expect(question.explanationDa, question.id).toBeTruthy();
      }
    }
  });

  it('does not give the correct generated grid option a fixed display label', () => {
    const grid = web1().generators!.get('web1.scenario.page-04@2');
    expect(grid).toBeDefined();
    const labels = SEEDS.map((seed) => {
      const question = grid!.build(seed, 'grid').questions[0];
      if (question.type !== 'visual-choice') throw new Error('Expected grid choices');
      return question.choices.find(({ id }) => id === 'choice-spanning')?.label;
    });
    expect(new Set(labels)).toEqual(new Set(['Layout 1', 'Layout 2', 'Layout 3']));
  });

  it('resolves the original seed-dependent scenario items and original authored items', () => {
    const generated = generateWeb1Mock('split');
    const bank = web1().questionBanks.find(({ id }) => id === generated.bank.id);
    const registeredIds = new Set(bank?.questions.map(({ id }) => id));
    generated.exam.pages.forEach((page, index) => {
      const nn = String(index + 1).padStart(2, '0');
      const generator = web1().generators?.get(`web1.scenario.page-${nn}@1`);
      const instance = generator!.build('split', 'x');
      const fromScenario = instance.questions.map((question) =>
        question.id.replace(/^x\./, `web1.gen.p${nn}.`),
      );
      const authored = page.questionIds.filter((id) => !fromScenario.includes(id));
      expect(fromScenario.every((id) => page.questionIds.includes(id)), page.id).toBe(true);
      expect(authored.every((id) => registeredIds.has(id)), page.id).toBe(true);
      expect(
        instance.materials?.map((material) => material.id.replace(/^x\./, `web1.gen.p${nn}.`)) ??
          [],
      ).toEqual((page.materials ?? []).map((material) => material.id));
    });
  });
});

describe('course registration extensions', () => {
  it('registers every vault note of each course and the drill-only WEB1 topics', () => {
    for (const course of [pro1(), web1()]) {
      expect(course.notes?.map((note) => note.id)).toEqual(
        notesManifest.filter((note) => note.courseId === course.id).map((note) => note.id),
      );
    }
    const drillOnly = web1()
      .topics.filter((topic) => topic.drillOnly)
      .map((topic) => topic.id);
    expect(drillOnly).toEqual([
      'web1.web-foundations',
      'web1.web-design-ux',
      'web1.js-dates-regex-timers',
    ]);
  });

  it('tags every drawable question with a note that covers one of its topics', () => {
    for (const course of [pro1(), web1()]) {
      const notes = new Map(course.notes?.map((note) => [note.id, note]));
      liveQuestions(course).forEach((question) => {
        const note = question.noteId ? notes.get(question.noteId) : undefined;
        expect(note, question.id).toBeDefined();
        expect(
          note!.topicIds.some((topic) => question.topics.includes(topic)),
          question.id,
        ).toBe(true);
        expect(notesManifest.find(({ id }) => id === note!.id)?.sections, question.id).toContain(question.noteSection);
      });
    }
  });

  it('never draws a question that needs the diagram or code of a fixed page', () => {
    for (const course of [pro1(), web1()]) {
      const live = new Set(liveQuestions(course).map((question) => question.id));
      const bound = course.exams.flatMap((exam) =>
        exam.pages
          .filter((page) => page.materials?.some((material) => material.type !== 'text'))
          .flatMap((page) => page.questionIds),
      );
      expect(bound.filter((id) => live.has(id))).toEqual([]);
    }
  });

  it('rejects draw blueprints and generators that name unknown topics, notes or generators', () => {
    const extensions = courseExtensions.web1;
    const broken = (pages: NonNullable<typeof extensions.drawBlueprints>[number]['pages']) => () =>
      registerCourse(web1CourseBundle, {
        replaceExisting: true,
        extensions: { ...extensions, drawBlueprints: [{ id: 'web1.generated.draw', pages }] },
      });
    expect(broken([{ id: 'p', title: 'P', count: 1, topicIds: ['web1.nope'] }])).toThrow(
      /web1\.nope/,
    );
    expect(broken([{ id: 'p', title: 'P', count: 1, noteIds: ['web.nope'] }])).toThrow(/web\.nope/);
    expect(
      broken([{ id: 'p', title: 'P', count: 1, scenario: { generatorIds: ['web1.gone@1'] } }]),
    ).toThrow(/web1\.gone@1/);
    registerCourse(web1CourseBundle, { replaceExisting: true, extensions });
  });

  it('rejects a single-question generator that builds several questions', () => {
    const extensions = courseExtensions.web1;
    const [scenario] = [...extensions.generators.values()];
    const multi = { ...scenario, id: 'web1.multi@1', typeKey: 'single-select' as const };
    expect(() =>
      registerCourse(web1CourseBundle, {
        replaceExisting: true,
        extensions: { ...extensions, generators: new Map([...extensions.generators, [multi.id, multi]]) },
      }),
    ).toThrow(/web1\.multi@1 builds \d+ questions/);
    registerCourse(web1CourseBundle, { replaceExisting: true, extensions });
  });
});

describe('mock pool capacity', () => {
  it('has at least three draws worth of questions for each PRO1 page', () => {
    const course = pro1();
    const generators = course.generators!;
    const matches = (page: ReturnType<typeof drawPagesFor>[number], topics: string[], noteId?: string) =>
      !page.excludeTopicIds?.some((topic) => topics.includes(topic)) && (page.noteIds?.length
        ? noteId !== undefined && page.noteIds.includes(noteId)
        : page.topicIds?.some((topic) => topics.includes(topic)) === true);
    for (const page of drawPagesFor(course, examOf(course, 'pro1.mock.exam'))) {
      const fromPools = liveQuestions(course).filter(({ topics, noteId }) => matches(page, topics, noteId)).length;
      const fromTemplates = [...generators.values()].filter(({ typeKey, topics, noteId }) =>
        typeKey !== 'case' && matches(page, topics, noteId),
      ).length;
      const fromCases = (page.scenario?.generatorIds ?? [])
        .reduce((total, id) => total + generators.get(id)!.build('capacity', 'capacity').questions.length, 0);
      expect(fromPools + fromTemplates + fromCases, page.id).toBeGreaterThanOrEqual(3 * page.count);
    }
  });

  it.each([
    ['pro1', 'pro1.mock.exam'],
    ['web1', 'web1.generated.mock.exam'],
  ])('%s can fill three full attempts without repeating question IDs', (courseId, examId) => {
    const course = getCourse(courseId)!;
    const exam = examOf(course, examId);
    const pages = drawPagesFor(course, exam);
    const questions = liveQuestions(course);
    const generators = course.generators!;
    const recentIds = new Set<string>();
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const drawn = drawExam({ exam, pages, questions, generators, seed: `mock-capacity-${attempt}`, recentIds });
      drawn.pages.forEach((page, index) => {
        expect(page.questionIds, page.id).toHaveLength(pages[index].count);
        page.questionIds.forEach((id) => {
          expect(recentIds.has(id), `${page.id}: repeated ${id}`).toBe(false);
          recentIds.add(id);
        });
      });
      for (const { generatorId } of drawn.generated ?? []) {
        // WEB1 always uses the same page templates, whose content varies with the seed.
        if (generatorId.startsWith('web1.scenario.')) continue;
        expect(recentIds.has(generatorId), `repeated ${generatorId}`).toBe(false);
        recentIds.add(generatorId);
      }
    }
  });
});

describe('note drills', () => {
  it.each(['pro1', 'web1'])('can draw practice from each %s note individually', (courseId) => {
    const course = getCourse(courseId)!;
    const generators = course.generators ?? new Map();
    const questions = liveQuestions(course);
    for (const note of course.notes!) {
      const exam = createDrill(course, note.topicIds, [note.id], 5);
      const drawn = drawExam({
        exam,
        pages: drawPagesFor(course, exam),
        questions,
        generators,
        seed: 'note-drill',
        recentIds: new Set(),
      });
      const resolved = resolveExamQuestions(drawn, course.questionBanks, generators);
      expect(resolved, note.id).toHaveLength(5);
      expect(resolved.every(({ noteId }) => noteId === note.id), note.id).toBe(true);
    }
  });
});

describe('reconstructed WEB1 exam', () => {
  it('resolves the archived exam snapshot with the original questions and grades', () => {
    const fixture = JSON.parse(
      readFileSync('tests/data/fixtures/web1-reconstructed-exam.json', 'utf8'),
    );
    const strip = (question: Question) => {
      const copy = { ...question };
      delete copy.retired;
      // Display copy may be corrected without changing anything that determines the grade.
      return { ...copy, prompt: undefined, explanation: undefined };
    };
    // Danish is display-only, so the frozen exam ignores it.
    const withoutDanish = (key: string, value: unknown) => (/Da$/.test(key) ? undefined : value);
    expect(
      JSON.parse(
        JSON.stringify(resolveExamQuestions(fixture.exam, web1().questionBanks).map(strip)),
        withoutDanish,
      ),
    ).toEqual(JSON.parse(JSON.stringify((fixture.questions as Question[]).map(strip)), withoutDanish));

    const exam = examOf(web1(), 'web1.reconstructed.exam');
    const pages = fixture.exam.pages.map((page: Exam['pages'][number]) => ({
      ...page,
      questionIds: page.questionIds.map((id) => id === 'web1.p09.q03' ? 'web1.p09.q03.v2' : id),
    }));
    expect(JSON.parse(JSON.stringify(exam, withoutDanish))).toEqual({ ...fixture.exam, version: 2, pages });
    expect(web1().blueprints.find(({ id }) => id === exam.blueprintId)).toEqual({
      ...fixture.blueprint,
      pageQuestionIds: pages.map((page: Exam['pages'][number]) => page.questionIds),
    });
  });
});
