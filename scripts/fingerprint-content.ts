import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { listCourses } from '../src/domain/course-registry';
import { mergeFingerprints, type FingerprintFile } from '../src/core/exams/fingerprint';

const target = resolve('src/data/content-fingerprints.json');
const existing: FingerprintFile = existsSync(target)
  ? (JSON.parse(readFileSync(target, 'utf8')) as FingerprintFile)
  : { questions: {}, generators: {} };

const merged = mergeFingerprints(existing, listCourses());
writeFileSync(target, `${JSON.stringify(merged, null, 2)}\n`);

const added =
  Object.keys(merged.questions).length -
  Object.keys(existing.questions).length +
  Object.keys(merged.generators).length -
  Object.keys(existing.generators).length;
console.log(
  `Fingerprints: ${Object.keys(merged.questions).length} questions, ${Object.keys(merged.generators).length} generators (${added} added).`,
);
