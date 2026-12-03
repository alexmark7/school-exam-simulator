import { chromium } from '@playwright/test';
import { buildGenerated } from '../src/core/exams/generators';
import { listCourses } from '../src/domain/course-registry';
import { exec, runJava } from './check-code-answers';

const courses = listCourses();
const jobs = courses.flatMap((course) =>
  [...(course.generators?.values() ?? [])].filter(({ id }) => id.includes('.gen.')).flatMap((family) =>
    Array.from({ length: 25 }, (_, index) => {
      const seed = `verify-${index}`;
      const { questions: [question], verify } = buildGenerated({ generatorId: family.id, seed }, course.generators!);
      const keyed = question?.type === 'single-select'
        ? question.options.find(({ id }) => id === question.grading.expected)?.label
        : undefined;
      if (verify === undefined || verify.expectedOutput !== keyed) {
        throw new Error(`${family.id} seed ${seed}: executable verification must match the keyed option`);
      }
      return { id: family.id, seed, ...verify };
    }),
  ),
);
if (jobs.length === 0) throw new Error('No registered template families to verify.');

const failures: string[] = [];
const executable = jobs.filter(({ language }) => language !== 'browser');
const browserJobs = jobs.filter(({ language }) => language === 'browser');
let next = 0;

const workers = Array.from({ length: 4 }, async () => {
  while (next < executable.length) {
    const job = executable[next++];
    const outcome = job.language === 'java'
      ? await runJava(`import java.util.*;\npublic class Main {\n  public static void main(String[] args) throws Exception {\n${job.code}\n  }\n}`)
      : await exec('node', ['--input-type=module'], { input: job.code });
    const printed = outcome.output.replace(/\r\n/g, '\n').replace(/\n$/, '');
    if (!outcome.ok || printed !== job.expectedOutput) {
      failures.push(`${job.id} ${job.seed}: expected ${JSON.stringify(job.expectedOutput)}, got ${JSON.stringify(printed)}`);
    }
  }
});

await Promise.all([...workers, (async () => {
  if (browserJobs.length === 0) return;
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
    for (const job of browserJobs) {
      await page.goto('about:blank');
      try {
        const result = await page.evaluate(`(async () => {\n${job.code}\n})()`);
        if (result !== job.expectedOutput) {
          failures.push(`${job.id} ${job.seed}: expected ${JSON.stringify(job.expectedOutput)}, got ${JSON.stringify(result)}`);
        }
      } catch (error) {
        failures.push(`${job.id} ${job.seed}: ${String(error)}`);
      }
    }
  } finally {
    await browser.close();
  }
})()]);

if (failures.length > 0) {
  console.error(failures.join('\n'));
  console.error(`${failures.length} of ${jobs.length} template checks failed.`);
  process.exitCode = 1;
} else {
  console.log(`Verified ${jobs.length} template questions (${jobs.length / 25} families × 25 seeds).`);
}
