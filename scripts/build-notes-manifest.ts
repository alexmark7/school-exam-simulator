/**
 * Reads the semester vault and writes src/data/pools/notes-manifest.ts: one
 * entry per numbered Java and Web note with its H2 sections, word count,
 * pool minimum and exam topics. Overview notes (Java.md, CSS.md, ...) are
 * indexes and are skipped. Set NOTES_VAULT to read a different vault.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { NoteManifestEntry } from '../src/data/pools/types';

const vault = process.env.NOTES_VAULT ?? '/home/alex/Documents/Obsidian Vault/Computer Science/Semester 1';
const target = resolve('src/data/pools/notes-manifest.ts');

const java: Record<string, string[]> = {
  s01: ['01', '02', '03', '04', '05', '12'],
  s02: ['06', '07', '08', '13'],
  s03: ['09', '10', '11', '14', '15'],
  s04: ['16', '17'],
  s05: ['18', '19', '20', '21', '22'],
  s06: ['23'],
  s07: ['24'],
  s08: ['25'],
  s09: ['26'],
  s10: ['27'],
  s11: ['27'],
  s12: ['29'],
  s13: ['28', '29'],
  s14: ['30', '31'],
  lambdas: ['32'],
  streams: ['33'],
  javadoc: ['34'],
};
const javaDrillOnly = new Set(['lambdas', 'streams', 'javadoc']);

/** Spec §4: WEB1 exam topic → notes, plus the drill-only topics. */
const web: Record<string, Partial<Record<'html' | 'css' | 'js', string[]>>> = {
  'html-fundamentals': { html: ['03', '04', '05', '06', '07', '08', '09', '10', '11', '12'] },
  'css-fundamentals': { css: ['01', '02', '03', '04', '05', '06', '07', '08', '12', '13', '14', '22'] },
  'responsive-design': { css: ['10', '15', '16', '20'] },
  'css-grid': { css: ['11'] },
  'html-forms': { html: ['17', '18', '19', '20'], css: ['21'] },
  'web-accessibility': { html: ['13', '14', '15', '16', '21', '22'], css: ['09'] },
  'js-variables-scope': { js: ['03', '04', '05', '06', '07', '11', '12', '13', '14', '15'] },
  'js-functions': { js: ['08', '09', '10', '17'] },
  'dom-manipulation': { js: ['21', '22'] },
  'js-events': { js: ['23'] },
  json: { js: ['20', '25'] },
  'fetch-api': { js: ['24', '26', '27', '28', '30'] },
  'web-foundations': { html: ['01', '02', '23'], js: ['01', '02', '16'] },
  'web-design-ux': { css: ['17', '18', '19', '23', '24', '25'] },
  'js-dates-regex-timers': { js: ['18', '19', '29'] },
};
const webDrillOnly = new Set(['web-foundations', 'web-design-ux', 'js-dates-regex-timers']);

const folders = [
  { dir: 'Java/Java Components', courseId: 'pro1', prefix: 'java', area: undefined },
  { dir: 'Web/HTML', courseId: 'web1', prefix: 'web.html', area: 'html' },
  { dir: 'Web/CSS', courseId: 'web1', prefix: 'web.css', area: 'css' },
  { dir: 'Web/JavaScript', courseId: 'web1', prefix: 'web.js', area: 'js' },
] as const;

const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Body text before "Related notes", without front matter. */
function body(markdown: string): string {
  const withoutFrontMatter = markdown.replace(/^---\n[\s\S]*?\n---\n/, '');
  return withoutFrontMatter.split(/^## Related notes\s*$/m)[0];
}

function h2Sections(text: string): string[] {
  let fenced = false;
  const sections: string[] = [];
  text.split('\n').forEach((line) => {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    const match = !fenced && /^## (.+?)\s*$/.exec(line);
    if (match) sections.push(match[1]);
  });
  return sections;
}

function minimumFor(words: number): 6 | 12 | 20 {
  if (words < 200) return 6;
  return words <= 1500 ? 12 : 20;
}

const entries: NoteManifestEntry[] = [];
const unmapped: string[] = [];

for (const folder of folders) {
  const files = readdirSync(join(vault, folder.dir)).filter((name) => /^\d{2} .+\.md$/.test(name)).sort();
  for (const file of files) {
    const number = file.slice(0, 2);
    const title = file.slice(3, -'.md'.length);
    const slugTitle = folder.area === undefined ? title : title.replace(/^(HTML|CSS|JavaScript|Web) /, '');
    const id = `${folder.prefix}.${number}-${slugify(slugTitle)}`;
    const text = body(readFileSync(join(vault, folder.dir, file), 'utf8'));
    const words = text.split(/\s+/).filter(Boolean).length;

    const topics =
      folder.area === undefined
        ? Object.entries(java).filter(([, numbers]) => numbers.includes(number)).map(([topic]) => topic)
        : Object.entries(web).filter(([, areas]) => areas[folder.area]?.includes(number)).map(([topic]) => topic);
    if (topics.length === 0) unmapped.push(`${folder.dir}/${file}`);
    const drillOnly = folder.area === undefined ? javaDrillOnly : webDrillOnly;

    entries.push({
      id,
      courseId: folder.courseId,
      title,
      vaultPath: `${folder.dir}/${file}`,
      words,
      // Short notes without H2 headings are one section named after the note.
      sections: h2Sections(text).length > 0 ? h2Sections(text) : [title],
      topicIds: topics.map((topic) => `${folder.courseId}.${topic}`),
      minimum: minimumFor(words),
      mockEligible: topics.some((topic) => !drillOnly.has(topic)),
    });
  }
}

if (unmapped.length > 0) {
  console.error(`No topic mapping for:\n${unmapped.join('\n')}`);
  process.exit(1);
}

writeFileSync(
  target,
  `// Generated by \`npm run notes:manifest\` from the semester vault. Do not edit by hand.\nimport type { NoteManifestEntry } from './types';\n\nexport const notesManifest: NoteManifestEntry[] = ${JSON.stringify(entries, null, 2)};\n`,
);
console.log(`Notes manifest: ${entries.length} notes written to ${target}`);
