import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getCourse, listCourses, registerCourse } from '../../src/domain/course-registry';
import {
  parseImportText,
  readImportFile,
  type ImportFileLike,
} from '../../src/app/import/import-file';

const demoPath = resolve('data/demo/synthetic-java-bank.json');

async function demoText(): Promise<string> {
  return readFile(demoPath, 'utf8');
}

function fileLike(text: string, name = 'course.json'): ImportFileLike {
  return {
    name,
    text: async () => text,
  };
}

describe('browser import file reading and review data', () => {
  it('reads and validates the synthetic Java bundle without registry mutation', async () => {
    const before = listCourses().map((course) => course.id);

    const result = await readImportFile(fileLike(await demoText()));

    expect(result.report.valid).toBe(true);
    expect(result.report.data?.course.id).toBe('synthetic-java');
    expect(result.fileName).toBe('course.json');
    expect(listCourses().map((course) => course.id)).toEqual(before);
  });

  it('reports malformed JSON with a stable file-level error', async () => {
    const result = await readImportFile(fileLike('{"course":', 'broken.json'));

    expect(result.report.valid).toBe(false);
    expect(result.report.errors[0]).toMatchObject({ path: '$', code: 'invalid-json' });
    expect(result.report.errors[0].message).toContain('broken.json');
  });

  it('rejects cross-course topics before registration', async () => {
    const bundle = JSON.parse(await demoText()) as Record<string, unknown>;
    const course = bundle.course as Record<string, unknown>;
    const topics = course.topics as Array<Record<string, unknown>>;
    topics[0].courseId = 'different-course';

    const result = parseImportText(JSON.stringify(bundle), 'cross-course.json');

    expect(result.report.valid).toBe(false);
    expect(result.report.errors).toContainEqual(
      expect.objectContaining({ path: 'course.topics.0.courseId', code: 'course-ownership' }),
    );
    expect(getCourse('different-course')).toBeUndefined();
  });

  it('rejects duplicate stable IDs and unsupported question types', async () => {
    const bundle = JSON.parse(await demoText()) as Record<string, unknown>;
    const banks = bundle.questionBanks as Array<Record<string, unknown>>;
    const questions = banks[0].questions as Array<Record<string, unknown>>;
    questions[1].id = questions[0].id;

    const duplicate = parseImportText(JSON.stringify(bundle), 'duplicate.json');
    expect(duplicate.report.errors).toContainEqual(
      expect.objectContaining({ code: 'duplicate-id', path: 'questionBanks.0.questions.1.id' }),
    );

    const unsupported = JSON.parse(await demoText()) as Record<string, unknown>;
    const unsupportedQuestions = (unsupported.questionBanks as Array<Record<string, unknown>>)[0]
      .questions as Array<Record<string, unknown>>;
    unsupportedQuestions[0].type = 'unsupported-family';
    const invalidType = parseImportText(JSON.stringify(unsupported), 'unsupported.json');
    expect(invalidType.report.valid).toBe(false);
    expect(invalidType.report.errors[0].path).toContain('questionBanks.0.questions.0.type');
  });

  it('registers only after an explicit caller action', async () => {
    const result = await readImportFile(fileLike(await demoText()));
    expect(getCourse('synthetic-java')).toBeDefined();
    expect(result.report.data).toBeDefined();

    const importedId = 'imported-synthetic-java';
    const imported = {
      ...result.report.data!,
      course: { ...result.report.data!.course, id: importedId },
      blueprints: result.report.data!.blueprints.map((blueprint) => ({
        ...blueprint,
        courseId: importedId,
      })),
      questionBanks: result.report.data!.questionBanks.map((bank) => ({
        ...bank,
        courseId: importedId,
        questions: bank.questions.map((question) => ({ ...question, courseId: importedId })),
      })),
      exams: result.report.data!.exams.map((exam) => ({ ...exam, courseId: importedId })),
    };

    expect(getCourse(importedId)).toBeUndefined();
    registerCourse(imported);
    expect(getCourse(importedId)?.title).toBe('Synthetic Java Fundamentals');
  });

  it('rejects a course ID collision without replacing the existing registration', async () => {
    const result = await readImportFile(fileLike(await demoText()));
    expect(result.report.data).toBeDefined();

    expect(() => registerCourse(result.report.data!)).toThrow(/already registered/);
    expect(getCourse('synthetic-java')?.title).toBe('Synthetic Java Fundamentals');
  });
});
