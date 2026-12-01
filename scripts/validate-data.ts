import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

type JsonRecord = Record<string, unknown>;

const supportedProvenance = new Set(['reconstructed', 'repaired', 'generated']);

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasString(value: JsonRecord, key: string): boolean {
  return typeof value[key] === 'string' && value[key].length > 0;
}

function hasArray(value: JsonRecord, key: string): boolean {
  return Array.isArray(value[key]);
}

function validateBundle(value: unknown): string[] {
  const errors: string[] = [];

  if (!isRecord(value)) {
    return ['root must be a JSON object'];
  }

  if (value.schemaVersion !== 1) {
    errors.push('schemaVersion must be 1');
  }

  const course = value.course;
  if (!isRecord(course)) {
    return [...errors, 'course must be an object'];
  }

  if (!hasString(course, 'id')) errors.push('course.id must be a non-empty string');
  if (!hasString(course, 'title')) errors.push('course.title must be a non-empty string');
  if (!hasArray(course, 'topics')) errors.push('course.topics must be an array');
  if (!hasArray(course, 'blueprintIds')) errors.push('course.blueprintIds must be an array');

  const courseId = typeof course.id === 'string' ? course.id : undefined;
  const collectionNames = ['blueprints', 'questionBanks', 'exams'];
  for (const collectionName of collectionNames) {
    if (!hasArray(value, collectionName)) {
      errors.push(`${collectionName} must be an array`);
    }
  }

  if (Array.isArray(course.topics)) {
    const topicIds = new Set<string>();
    course.topics.forEach((topic, index) => {
      if (!isRecord(topic) || !hasString(topic, 'id') || !hasString(topic, 'title')) {
        errors.push(`course.topics[${index}] must have string id and title`);
      } else if (topicIds.has(topic.id as string)) {
        errors.push(`course.topics[${index}].id is duplicated`);
      } else {
        topicIds.add(topic.id as string);
      }
    });
  }

  if (courseId && Array.isArray(value.blueprints)) {
    const blueprintIds = new Set<string>();
    value.blueprints.forEach((blueprint, index) => {
      if (!isRecord(blueprint) || !hasString(blueprint, 'id') || blueprint.courseId !== courseId) {
        errors.push(`blueprints[${index}] must belong to course ${courseId}`);
      } else if (blueprintIds.has(blueprint.id as string)) {
        errors.push(`blueprints[${index}].id is duplicated`);
      } else {
        blueprintIds.add(blueprint.id as string);
      }
    });
  }

  if (courseId && Array.isArray(value.questionBanks)) {
    const questionIds = new Set<string>();
    value.questionBanks.forEach((bank, bankIndex) => {
      if (!isRecord(bank) || bank.courseId !== courseId || !hasArray(bank, 'questions')) {
        errors.push(
          `questionBanks[${bankIndex}] must belong to course ${courseId} and contain questions`,
        );
        return;
      }

      (bank.questions as unknown[]).forEach((question, questionIndex) => {
        if (!isRecord(question)) {
          errors.push(`questionBanks[${bankIndex}].questions[${questionIndex}] must be an object`);
          return;
        }
        if (!hasString(question, 'id') || question.courseId !== courseId) {
          errors.push(
            `questionBanks[${bankIndex}].questions[${questionIndex}] must belong to course ${courseId}`,
          );
        }
        if (typeof question.id === 'string' && questionIds.has(question.id)) {
          errors.push(`question id ${question.id} is duplicated`);
        } else if (typeof question.id === 'string') {
          questionIds.add(question.id);
        }
        if (!hasString(question, 'type'))
          errors.push(`question ${question.id ?? questionIndex} needs a type`);
        if (!hasArray(question, 'topics'))
          errors.push(`question ${question.id ?? questionIndex} needs topics`);
        if (
          !isRecord(question.provenance) ||
          !supportedProvenance.has(String(question.provenance.source))
        ) {
          errors.push(`question ${question.id ?? questionIndex} has invalid provenance`);
        }
        if (!isRecord(question.grading) || typeof question.grading.maxPoints !== 'number') {
          errors.push(`question ${question.id ?? questionIndex} needs grading.maxPoints`);
        }
      });
    });
  }

  if (courseId && Array.isArray(value.exams)) {
    value.exams.forEach((exam, index) => {
      if (
        !isRecord(exam) ||
        !hasString(exam, 'id') ||
        exam.courseId !== courseId ||
        !hasArray(exam, 'pages')
      ) {
        errors.push(`exams[${index}] must belong to course ${courseId} and contain pages`);
      }
    });
  }

  return errors;
}

async function main() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    console.error('Usage: npm run validate:data -- <path-to-json>');
    process.exitCode = 1;
    return;
  }

  const displayPath = inputPath;
  let parsed: unknown;
  try {
    parsed = JSON.parse(await readFile(resolve(inputPath), 'utf8'));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Could not read or parse ${displayPath}: ${message}`);
    process.exitCode = 1;
    return;
  }

  const errors = validateBundle(parsed);
  if (errors.length > 0) {
    console.error(`Invalid data in ${displayPath}`);
    errors.forEach((error) => console.error(`- ${error}`));
    process.exitCode = 1;
    return;
  }

  const course = (parsed as JsonRecord).course as JsonRecord;
  const questions = ((parsed as JsonRecord).questionBanks as JsonRecord[]).reduce(
    (total, bank) => total + (bank.questions as unknown[]).length,
    0,
  );
  console.log(`Validated ${displayPath} (course ${course.id}, ${questions} questions)`);
}

await main();
