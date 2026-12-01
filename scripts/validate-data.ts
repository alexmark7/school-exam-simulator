import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { validateImport } from '../src/domain/validate-import';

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

  const report = validateImport(parsed);
  if (!report.valid) {
    console.error(`Invalid data in ${displayPath}`);
    report.errors.forEach((error) => console.error(`- ${error.path}: ${error.message}`));
    process.exitCode = 1;
    return;
  }

  if (!report.data) {
    console.error(`Invalid data in ${displayPath}`);
    console.error('- validator produced no parsed bundle');
    process.exitCode = 1;
    return;
  }
  const course = report.data.course;
  const questions = report.data.questionBanks.reduce((total, bank) => total + bank.questions.length, 0);
  console.log(`Validated ${displayPath} (course ${course.id}, ${questions} questions)`);
}

await main();
