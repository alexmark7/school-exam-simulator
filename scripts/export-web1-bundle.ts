import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { web1CourseBundle } from '../src/data/web1/course';

/**
 * Writes the assembled WEB1 course bundle to
 * `data/web1/web1-course-bundle.json` so the `validate:data` CLI can check
 * the full built-in course data. The JSON is generated, not hand-edited;
 * re-run after changing any WEB1 data module:
 *
 *   npm run export:web1
 */

async function main() {
  const target = resolve('data/web1/web1-course-bundle.json');
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${JSON.stringify(web1CourseBundle, null, 2)}\n`, 'utf8');
  const questions = web1CourseBundle.questionBanks.reduce(
    (total, bank) => total + bank.questions.length,
    0,
  );
  console.log(
    `Wrote ${target} (course ${web1CourseBundle.course.id}, ${questions} questions across ${web1CourseBundle.questionBanks.length} banks)`,
  );
}

await main();
