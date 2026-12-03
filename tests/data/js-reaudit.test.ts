import { runInNewContext } from 'node:vm';
import { expect, it } from 'vitest';
import { pool } from '../../src/data/pools/js/07-conditionals';

it('makes the marked threshold the only repair needed in the branch-order exercise', () => {
  const exercise = pool.questions.find(({ id, retired }) => id.includes('branch-order-') && !retired);
  if (exercise?.type !== 'code-annotation') throw new Error('Expected the active branch-order exercise');
  const [lineId] = Object.keys(exercise.grading.expected as Record<string, string>);
  const lines = exercise.code.split('\n');
  lines[Number(lineId.replace('line-', '')) - 1] = 'if (score >= 90) {';
  const output: string[] = [];
  const execute = (code: string) => runInNewContext(code, {
    console: { log: (message: string) => output.push(message) },
  });

  execute(exercise.code);
  execute(lines.join('\n'));
  expect(output).toEqual(['Passed', 'Excellent']);
});
