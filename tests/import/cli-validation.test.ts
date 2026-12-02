import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { describe, expect, it } from 'vitest';

const execFileAsync = promisify(execFile);

describe('data validation commands', () => {
  it('validates the checked-in synthetic Java bundle', async () => {
    const result = await execFileAsync('npm', ['run', 'validate:data', '--', 'data/demo/synthetic-java-bank.json']);

    expect(result.stdout).toContain('Validated data/demo/synthetic-java-bank.json');
    expect(result.stdout).toContain('course synthetic-java');
  });

  it('reports invalid JSON with a non-zero exit code and stable path', async () => {
    await expect(
      execFileAsync('npm', ['run', 'validate:data', '--', 'does-not-exist.json']),
    ).rejects.toMatchObject({
      code: 1,
      stderr: expect.stringContaining('Could not read or parse does-not-exist.json'),
    });
  });

  it('generates a coverage manifest with every source status', async () => {
    const outputPath = '/tmp/school-exam-coverage-manifest.json';
    const result = await execFileAsync('npm', ['run', 'coverage:report', '--', outputPath]);
    const manifest = JSON.parse(await readFile(outputPath, 'utf8')) as {
      sources?: Array<{ status?: string }>;
    };

    expect(result.stdout).toContain('analyzed sources');
    expect(manifest.sources?.length).toBeGreaterThan(0);
    expect(manifest.sources?.every((source) => typeof source.status === 'string')).toBe(true);
  });
});
