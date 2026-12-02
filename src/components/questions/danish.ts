import type { ReactNode } from 'react';

/** The Danish worth showing: none when it is missing or reads the same as the English (code, printed output). */
export function danish(en: ReactNode, da: string | undefined): string | undefined {
  if (!da?.trim()) return undefined;
  return typeof en === 'string' && en.trim() === da.trim() ? undefined : da;
}
