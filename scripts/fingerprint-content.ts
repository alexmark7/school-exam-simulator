import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { listCourses } from '../src/domain/course-registry';
import { mergeFingerprints, type FingerprintFile } from '../src/core/exams/fingerprint';

const target = resolve('src/data/content-fingerprints.json');
const current = existsSync(target) ? readFileSync(target, 'utf8') : undefined;
const empty: FingerprintFile = { questions: {}, generators: {} };
const existing = current === undefined ? empty : (JSON.parse(current) as FingerprintFile);

const courses = listCourses();
const serialise = (value: FingerprintFile) => `${JSON.stringify(value, null, 2)}\n`;

if (process.argv.includes('--check')) {
  const actual = mergeFingerprints(empty, courses);
  if (current !== serialise(actual)) {
    console.error('Content fingerprints differ from registered content. Check shipped IDs and grading before regenerating.');
    process.exitCode = 1;
  } else {
    console.log(`Verified ${Object.keys(actual.questions).length} question and ${Object.keys(actual.generators).length} generator fingerprints.`);
  }
} else {
  const merged = mergeFingerprints(existing, courses);
  writeFileSync(target, serialise(merged));
  const addedQuestions = Object.keys(merged.questions).length - Object.keys(existing.questions).length;
  const addedGenerators = Object.keys(merged.generators).length - Object.keys(existing.generators).length;
  console.log(
    `Fingerprints: ${Object.keys(merged.questions).length} questions, ${Object.keys(merged.generators).length} generators (${addedQuestions + addedGenerators} added).`,
  );
}
