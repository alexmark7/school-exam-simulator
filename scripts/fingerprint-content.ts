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
const upgrade = process.argv.includes('--upgrade');
const check = process.argv.includes('--check');
const actual = mergeFingerprints(empty, courses, upgrade ? 1 : 2);
const changed = (['questions', 'generators'] as const).flatMap((key) =>
  Object.entries(existing[key]).filter(([id, hash]) => actual[key][id] !== hash).map(([id]) => id),
);

if (upgrade && (!current || existing.version !== undefined || check)) {
  throw new Error('--upgrade requires an existing version 1 fingerprint file and cannot run with --check.');
} else if (changed.length > 0) {
  console.error(`Missing or changed shipped content:\n${changed.join('\n')}`);
  process.exitCode = 1;
} else if (check) {
  if (current !== serialise(actual)) {
    console.error('Content fingerprints differ from registered content. Check shipped IDs and grading before regenerating.');
    process.exitCode = 1;
  } else {
    console.log(`Verified ${Object.keys(actual.questions).length} question and ${Object.keys(actual.generators).length} generator fingerprints.`);
  }
} else {
  const merged = upgrade ? mergeFingerprints(empty, courses) : actual;
  writeFileSync(target, serialise(merged));
  const addedQuestions = Object.keys(merged.questions).length - Object.keys(existing.questions).length;
  const addedGenerators = Object.keys(merged.generators).length - Object.keys(existing.generators).length;
  console.log(
    `Fingerprints: ${Object.keys(merged.questions).length} questions, ${Object.keys(merged.generators).length} generators (${addedQuestions + addedGenerators} added).`,
  );
}
