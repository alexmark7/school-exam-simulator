/**
 * Deterministic display formatting shared by the exam and result screens.
 *
 * Clocks render as unbounded `mm:ss` (a 60-minute exam reads `60:00`, not
 * `1:00:00`) and timestamps render as a fixed UTC string so tests and every
 * browser locale see the same text.
 */

/** Seconds as `mm:ss` (minutes may exceed 59). */
export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/** Points as a short, exact-looking string (grader values can be fractions). */
export function formatPoints(value: number): string {
  if (!Number.isFinite(value)) return String(value);
  const rounded = Math.round(value * 100) / 100;
  return String(Number.isInteger(rounded) ? rounded : parseFloat(rounded.toFixed(2)));
}

/** Milliseconds since the epoch as a stable `YYYY-MM-DD HH:mm UTC` string. */
export function formatTimestamp(timestampMs: number): string {
  const iso = new Date(timestampMs).toISOString();
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC`;
}
