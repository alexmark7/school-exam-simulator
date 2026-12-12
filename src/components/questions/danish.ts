import type { ReactNode } from 'react';

/** Keep legacy transcription notes and duplicate translations out of the displayed label. */
export function englishLabel(en: string, da: string | undefined): string {
  const suffix = da ? ` / ${da}` : undefined;
  const label = suffix && en.endsWith(suffix) ? en.slice(0, -suffix.length) : en;
  return label.replace(/ \(added for practice\)$/, '');
}

/** The Danish worth showing: none when it is missing or reads the same as the English (code, printed output). */
export function danish(en: ReactNode, da: string | undefined): string | undefined {
  if (!da?.trim()) return undefined;
  return typeof en === 'string' && en.trim() === da.trim() ? undefined : da;
}
