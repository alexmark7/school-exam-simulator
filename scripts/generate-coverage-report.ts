import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

interface CoverageManifest {
  schemaVersion: number;
  generatedAt: string;
  sources: Array<Record<string, unknown>>;
  [key: string]: unknown;
}

const outputPath = process.argv[2] ?? 'reports/coverage-manifest.json';
const sourcePath = resolve('reports/coverage-manifest.json');

const parsed = JSON.parse(await readFile(sourcePath, 'utf8')) as CoverageManifest;
if (!Array.isArray(parsed.sources)) {
  throw new Error('Coverage manifest must contain a sources array');
}

const report: CoverageManifest = {
  ...parsed,
  generatedAt: new Date().toISOString().slice(0, 10),
  sources: parsed.sources.map((source) => ({
    ...source,
    status: typeof source.status === 'string' ? source.status : 'unreviewed',
  })),
};

const targetPath = resolve(outputPath);
await writeFile(targetPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(`Wrote ${outputPath} (${report.sources.length} analyzed sources)`);
