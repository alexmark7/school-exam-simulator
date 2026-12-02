/**
 * Checks one note pool file before it is registered: the same rules as the
 * coverage, Danish and code gates, run on that file alone, so pool writers
 * can work in parallel without touching shared files.
 *
 *   npx tsx scripts/check-pool.ts src/data/pools/java/06-numbers.ts
 */
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { questionSchema } from '../src/domain/schema';
import type { Question } from '../src/domain/types';
import { missingDanish } from '../src/data/pools/danish';
import { notesManifest } from '../src/data/pools/notes-manifest';
import type { NotePool } from '../src/data/pools/types';
import { outputRuns } from '../src/data/pools/builders';
import { exec, execute, runJava, runsFor } from './check-code-answers';

const typeKey = (question: Question) =>
  question.type === 'code-completion' && question.inputMode === 'typed' ? 'typed' : question.type;

function shownText(question: Question): string {
  const materials = [question.material, ...(question.materials ?? [])]
    .map((material) => (material && 'content' in material ? String(material.content) : ''))
    .join('\n');
  const code = 'code' in question ? question.code : '';
  return [question.prompt.trim(), materials.trim(), code.trim()].join('\n---\n');
}

/** A runnable Java file: a full program as is, bare members inside a class, bare statements inside main. */
function javaProgram(source: string): string {
  const imports = 'import java.util.*;\nimport java.io.*;\n';
  if (/^\s*(public\s+)?(final\s+)?(class|record|enum|interface)\s/m.test(source) && /static\s+void\s+main\s*\(/.test(source)) {
    return imports + source;
  }
  if (/static\s+void\s+main\s*\(/.test(source)) return `${imports}public class Main {\n${source}\n}\n`;
  return `${imports}public class Main {\n    public static void main(String[] args) throws Exception {\n${source}\n    }\n}\n`;
}

async function main() {
  const file = process.argv[2];
  if (!file) throw new Error('Usage: npx tsx scripts/check-pool.ts <pool file>');
  const { pool } = (await import(pathToFileURL(resolve(file)).href)) as { pool: NotePool };
  const errors: string[] = [];
  const note = notesManifest.find((entry) => entry.id === pool.noteId);
  if (!note) throw new Error(`Unknown note ${pool.noteId}`);

  const count = pool.questions.length + (pool.generatorIds?.length ?? 0);
  if (count < note.minimum) errors.push(`Only ${count} questions; the note needs at least ${note.minimum}.`);
  const types = new Set(pool.questions.map(typeKey));
  if (note.minimum >= 12 && types.size < 4) errors.push(`Only ${types.size} interaction types (${[...types].join(', ')}); need 4.`);
  const covered = new Set(pool.questions.map((question) => question.noteSection));
  const uncovered = note.sections.filter((section) => !covered.has(section));
  if (uncovered.length) errors.push(`Sections without a question: ${uncovered.join(' | ')}`);

  const seen = new Map<string, string>();
  pool.questions.forEach((question) => {
    const parsed = questionSchema.safeParse(question);
    if (!parsed.success) errors.push(`${question.id}: schema: ${parsed.error.issues.map((i) => `${i.path.join('.')} ${i.message}`).join('; ')}`);
    const missing = missingDanish(question);
    if (missing.length) errors.push(`${question.id}: missing Danish: ${missing.join(', ')}`);
    const text = shownText(question);
    if (seen.has(text)) errors.push(`${question.id} repeats ${seen.get(text)}`);
    seen.set(text, question.id);
    if (typeKey(question) === 'typed' && question.type === 'code-completion'
      && ['java', 'javascript'].includes(question.language ?? '') && !question.codeCheck) {
      errors.push(`${question.id}: typed ${question.language} question without codeCheck`);
    }
  });

  const runs = pool.questions
    .filter((question) => question.type === 'code-completion' && question.codeCheck !== undefined)
    .flatMap((question) => runsFor(question as Parameters<typeof runsFor>[0]));
  for (const run of runs) {
    const outcome = await execute(run);
    if (outcome.ok !== run.shouldPass) {
      errors.push(`${run.question.id}: code check, ${run.label}:\n${outcome.output.trim().split('\n').slice(0, 12).join('\n')}`);
    }
  }

  let outputs = 0;
  for (const question of pool.questions) {
    const spec = outputRuns.get(question);
    if (!spec || spec.run === false) continue;
    if (spec.language !== 'java' && spec.language !== 'javascript') continue;
    const source = typeof spec.run === 'string' ? spec.run : spec.code;
    const program = spec.language === 'java' ? javaProgram(source) : source;
    const outcome = spec.language === 'java'
      ? await runJava(program).catch((error: unknown) => ({ ok: false, output: String(error) }))
      : await exec('node', ['--input-type=module'], { input: program });
    outputs += 1;
    const printed = outcome.output.replace(/\r/g, '').trimEnd();
    if (!outcome.ok) errors.push(`${question.id}: output code did not run (set run: '<full program>' or run: false):\n${printed.split('\n').slice(0, 8).join('\n')}`);
    else if (printed !== spec.answer.trimEnd()) errors.push(`${question.id}: keyed output ${JSON.stringify(spec.answer)} but the code prints ${JSON.stringify(printed)}`);
  }

  const byType = [...types].map((type) => `${type} ${pool.questions.filter((q) => typeKey(q) === type).length}`);
  if (errors.length) {
    console.error(errors.map((error) => `✗ ${error}`).join('\n'));
    console.error(`\n${pool.noteId}: ${errors.length} problem(s).`);
    process.exit(1);
  }
  console.log(`✓ ${pool.noteId}: ${pool.questions.length} questions (${byType.join(', ')}), ${note.sections.length} sections covered, ${runs.length} code runs and ${outputs} output runs passed.`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
