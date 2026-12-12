import { runInNewContext } from 'node:vm';
import { expect, it } from 'vitest';
import { pool as browserApis } from '../../src/data/pools/js/21-browser-apis-overview';
import { pool as promises } from '../../src/data/pools/js/26-promises';
import { pool as fetchApi } from '../../src/data/pools/js/28-fetch-api';
import { pool as consumingWebApis } from '../../src/data/pools/js/30-consuming-web-apis';
import { pool as conditionals } from '../../src/data/pools/js/07-conditionals';
import { pool as loops } from '../../src/data/pools/js/11-loops';

it('makes the marked threshold the only repair needed in the branch-order exercise', () => {
  const exercise = conditionals.questions.find(({ id, retired }) => id.includes('branch-order-') && !retired);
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

it('matches complete loop snippets to four distinct console outputs', () => {
  const exercise = loops.questions.find(({ id }) => id.endsWith('.choose-the-loop.v2'));
  expect(loops.questions.find(({ id }) => id.endsWith('.choose-the-loop'))?.retired).toBe(true);
  if (exercise?.type !== 'matching') throw new Error('Expected the loop output exercise');

  const outputs = exercise.fragments.map((fragment) => {
    expect(fragment.code).toBe(true);
    const lines: string[] = [];
    runInNewContext(fragment.label, { console: { log: (line: string | number) => lines.push(String(line)) } });
    return lines;
  });
  expect(outputs).toEqual([['3', '2', '1'], ['8', '5'], ['pens', 'pads'], ['pens: 8', 'pads: 5']]);
  const expected = exercise.grading.expected as Record<string, string>;
  exercise.fragments.forEach((fragment, index) => {
    const target = exercise.targets.find(({ id }) => id === expected[fragment.id]);
    expect(target?.label.match(/`([^`]+)`/g)).toEqual(outputs[index].map((line) => `\`${line}\``));
  });
});

it('retires the material rebuilds and keeps the replacement IDs unique', () => {
  const replacements: [typeof browserApis, string, string][] = [
    [browserApis, 'web1.web.js.21-browser-apis-overview.clipboard-denied', 'web1.web.js.21-browser-apis-overview.clipboard-denied-with-handler'],
    [browserApis, 'web1.web.js.21-browser-apis-overview.permission-facts', 'web1.web.js.21-browser-apis-overview.permission-facts-secure-context-apis'],
    [browserApis, 'web1.web.js.21-browser-apis-overview.promise-vs-immediate', 'web1.web.js.21-browser-apis-overview.promise-vs-immediate-write-text'],
    [promises, 'web1.web.js.26-promises.wait-with-timeout', 'web1.web.js.26-promises.wait-with-timeout-schedule'],
    [fetchApi, 'web1.web.js.28-fetch-api.abort-claims', 'web1.web.js.28-fetch-api.abort-claims-default-reason'],
    [consumingWebApis, 'web1.web.js.30-consuming-web-apis.proves-browser-access', 'web1.web.js.30-consuming-web-apis.proves-browser-access-complete-cors'],
  ];

  for (const [pool, oldId, newId] of replacements) {
    const oldQuestion = pool.questions.find(({ id }) => id === oldId);
    const newQuestion = pool.questions.find(({ id }) => id === newId);
    expect(oldQuestion?.retired, oldId).toBe(true);
    expect(newQuestion?.retired, newId).toBeFalsy();
  }
});

it('keeps the timeout blank away from automatic semicolon insertion', async () => {
  const exercise = promises.questions.find(({ id }) => id === 'web1.web.js.26-promises.wait-with-timeout-schedule');
  if (exercise?.type !== 'code-completion') throw new Error('Expected the replacement timeout exercise');
  const expected = exercise.grading.expected as Record<string, string>;
  expect(Object.values(expected)).toEqual(['setTimeout(resolve, milliseconds);']);
  expect(exercise.code).not.toContain('return {{answer}}');
  expect(exercise.slots[0]?.acceptedAlternatives ?? []).not.toContain('setTimeout(() => resolve(), milliseconds);');

  const harness = exercise.codeCheck?.harness;
  if (!harness) throw new Error('Expected a timeout harness');
  const answer = expected.answer;
  if (!answer) throw new Error('Expected a timeout answer');
  const pending = runInNewContext(`(async () => {\n${harness.replace('{{answer}}', answer)}\n})()`, {
    console,
    setTimeout,
    clearTimeout,
    Date,
    Promise,
    Error,
    Number,
  });
  await expect(pending).resolves.toBeUndefined();
});
