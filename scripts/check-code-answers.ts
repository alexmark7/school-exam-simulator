/**
 * Runs every typed Java and JavaScript answer that has a `codeCheck`: the
 * expected answer and each accepted alternative must pass the harness, and a
 * blank answer must fail it (so a harness cannot pass without testing the
 * answer). Per-slot alternatives are tried one at a time with the other slots
 * at their expected values; record alternatives replace the whole answer.
 *
 * Java compiles with `javac --release 17` and runs with `java -ea`; JavaScript
 * runs as an ES module through `node --input-type=module`.
 */
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { join } from 'node:path';
import type { CodeCompletionQuestion } from '../src/domain/types';

type Answer = Record<string, string>;
export interface Run {
  question: CodeCompletionQuestion;
  label: string;
  answer: Answer;
  shouldPass: boolean;
}
interface Outcome {
  ok: boolean;
  output: string;
}

const TIMEOUT_MS = 20_000;

export function exec(command: string, args: string[], options: { cwd?: string; input?: string } = {}): Promise<Outcome> {
  return new Promise((resolvePromise) => {
    const child = spawn(command, args, { cwd: options.cwd, timeout: TIMEOUT_MS });
    let output = '';
    child.stdout.on('data', (chunk) => (output += chunk));
    child.stderr.on('data', (chunk) => (output += chunk));
    child.on('error', (error) => resolvePromise({ ok: false, output: String(error) }));
    child.on('close', (code) => resolvePromise({ ok: code === 0, output }));
    child.stdin.end(options.input ?? '');
  });
}

/** Fills `{{answer}}` (the only slot) and `{{answer:<slotId>}}` placeholders. */
export function fillHarness(harness: string, answer: Answer): string {
  const slots = Object.keys(answer);
  return harness.replace(/\{\{answer(?::([\w-]+))?\}\}/g, (placeholder, slot: string | undefined) => {
    if (slot === undefined) {
      if (slots.length !== 1) throw new Error(`${placeholder} is ambiguous with slots ${slots.join(', ')}`);
      return answer[slots[0]];
    }
    if (!(slot in answer)) throw new Error(`Harness names unknown slot ${slot}`);
    return answer[slot];
  });
}

function javaMainClass(source: string): string {
  const publicClass = /public\s+(?:final\s+)?class\s+(\w+)/.exec(source);
  if (publicClass) return publicClass[1];
  const main = source.search(/static\s+void\s+main\s*\(/);
  const classes = [...source.matchAll(/\bclass\s+(\w+)/g)].filter((match) => (match.index ?? 0) < main);
  if (main === -1 || classes.length === 0) throw new Error('Java harness has no class with a main method');
  return classes[classes.length - 1][1];
}

export async function runJava(source: string): Promise<Outcome> {
  const dir = mkdtempSync(join(tmpdir(), 'code-check-'));
  try {
    const name = javaMainClass(source);
    writeFileSync(join(dir, `${name}.java`), source);
    const compiled = await exec('javac', ['--release', '17', '-d', dir, `${name}.java`], { cwd: dir });
    if (!compiled.ok) return { ok: false, output: `compile error:\n${compiled.output}` };
    return await exec('java', ['-ea', '-cp', dir, name], { cwd: dir });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export async function execute(run: Run): Promise<Outcome> {
  const check = run.question.codeCheck!;
  let source: string;
  try {
    source = fillHarness(check.harness, run.answer);
  } catch (error) {
    return { ok: !run.shouldPass, output: String(error) };
  }
  return check.language === 'java' ? runJava(source) : exec('node', ['--input-type=module'], { input: source });
}

export function runsFor(question: CodeCompletionQuestion): Run[] {
  const expected = question.grading.expected as Answer;
  const runs: Run[] = [{ question, label: 'expected answer', answer: expected, shouldPass: true }];
  question.slots.forEach((slot) => {
    (slot.acceptedAlternatives ?? []).forEach((alternative) => {
      runs.push({ question, label: `${slot.id} alternative "${alternative}"`, answer: { ...expected, [slot.id]: alternative }, shouldPass: true });
    });
  });
  (question.grading.acceptedAlternatives ?? []).forEach((alternative, index) => {
    if (alternative && typeof alternative === 'object' && !Array.isArray(alternative)) {
      runs.push({ question, label: `answer alternative ${index + 1}`, answer: alternative as Answer, shouldPass: true });
    }
  });
  runs.push({
    question,
    label: 'blank answer (must fail)',
    answer: Object.fromEntries(Object.keys(expected).map((slot) => [slot, ''])),
    shouldPass: false,
  });
  return runs;
}

async function main() {
  const { listCourses } = await import('../src/domain/course-registry');
  const seen = new Set<string>();
  const questions = listCourses()
    .flatMap((course) => course.questionBanks.flatMap((bank) => bank.questions))
    .filter((question): question is CodeCompletionQuestion => question.type === 'code-completion' && question.codeCheck !== undefined)
    .filter((question) => !seen.has(question.id) && seen.add(question.id));
  const runs = questions.flatMap(runsFor);

  const failures: string[] = [];
  let next = 0;
  const worker = async () => {
    while (next < runs.length) {
      const run = runs[next];
      next += 1;
      const outcome = await execute(run);
      if (outcome.ok !== run.shouldPass) {
        failures.push(`✗ ${run.question.id}: ${run.label}\n${outcome.output.trim().split('\n').slice(0, 12).join('\n')}`);
      }
    }
  };
  // Each javac process creates its own JVM threads; avoid saturating the host on large pools.
  await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, worker));

  if (failures.length > 0) {
    console.error(failures.join('\n\n'));
    console.error(`\nCode checks: ${failures.length} of ${runs.length} runs failed (${questions.length} questions).`);
    process.exit(1);
  }
  console.log(`Code checks: ${runs.length} runs passed (${questions.length} questions).`);
}

if (process.argv[1]?.endsWith('check-code-answers.ts')) void main();
