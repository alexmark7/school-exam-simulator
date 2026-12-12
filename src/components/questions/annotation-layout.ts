import type { AnnotationTarget, CodeAnnotationQuestion } from '../../domain/types';

interface AnnotationLine {
  start: number;
  text: string;
  firstLine: number;
  lineCount: number;
  entry?: { target: AnnotationTarget; marker: number };
}

/** Split only compact HTML table rows made up of plain cells. Keep cell text and attributes intact. */
function expandTableRow(text: string): string {
  const row = /^([ \t]*)(<tr\b[^<>]*>)(.*)(<\/tr>)$/i.exec(text);
  if (!row) return text;
  const [, indent, opening, contents, closing] = row;
  const cells = [...contents.matchAll(/<(td|th)\b[^<>]*>[^<>]*<\/\1>/gi)].map(([cell]) => cell);
  if (cells.length < 2 || cells.join('') !== contents) return text;
  return [`${indent}${opening}`, ...cells.map((cell) => `${indent}    ${cell}`), `${indent}${closing}`].join('\n');
}

/** Whole-line targets can occupy several display lines without changing their saved IDs. */
export function layoutAnnotationLines(question: Pick<CodeAnnotationQuestion, 'code' | 'language' | 'targets'>): { code: string; lines: AnnotationLine[] } | undefined {
  const sourceLines = question.code.split('\n');
  const starts = [0];
  sourceLines.forEach((text, index) => starts.push(starts[index] + text.length + 1));
  const targets = new Map<number, NonNullable<AnnotationLine['entry']>>();
  for (const [index, target] of question.targets.entries()) {
    const number = /^Line (\d+)$/.exec(target.label ?? '');
    if (!number) return undefined;
    const line = Number(number[1]) - 1;
    const text = sourceLines[line];
    if (text === undefined || targets.has(line)) return undefined;
    const trimmed = text.trim();
    const start = starts[line] + text.length - text.trimStart().length;
    if (!trimmed || target.start !== start || target.end !== start + trimmed.length) return undefined;
    targets.set(line, { target, marker: index + 1 });
  }
  if (!targets.size) return undefined;

  let firstLine = 1;
  let start = 0;
  const html = /^(html|markup)$/i.test(question.language ?? '');
  const lines = sourceLines.map((source, index): AnnotationLine => {
    const text = html ? expandTableRow(source) : source;
    const lineCount = text.split('\n').length;
    const existing = targets.get(index);
    const label = lineCount > 1 ? `Lines ${firstLine}–${firstLine + lineCount - 1}` : `Line ${firstLine}`;
    const entry = existing && { ...existing, target: { ...existing.target, label } };
    const display = { start, text, firstLine, lineCount, entry };
    start += text.length + 1;
    firstLine += lineCount;
    return display;
  });
  return { code: lines.map(({ text }) => text).join('\n'), lines };
}

export function annotationLineDa(label: string): string | undefined {
  const line = /^Line (\d+)$/.exec(label);
  if (line) return `Linje ${line[1]}`;
  const lines = /^Lines (\d+–\d+)$/.exec(label);
  return lines ? `Linje ${lines[1]}` : undefined;
}
