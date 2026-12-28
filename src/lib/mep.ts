export const DEFAULT_WRITTEN_POINTS = 43;
export const MEP_TARGET_SUM = 150;

/**
 * Nötige mündliche Punkte nach der vorgegebenen Formel:
 * nötig = 150 − 2 × schriftlich. Negative Werte werden als 0 angezeigt.
 */
export function requiredOralPoints(writtenPoints: number): number {
  const safeWritten = Math.min(100, Math.max(0, Math.round(writtenPoints)));
  return Math.max(0, MEP_TARGET_SUM - 2 * safeWritten);
}

/** Accepts only whole numbers from 0 to 100. */
export function parseWrittenPoints(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^\d{1,3}$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return value >= 0 && value <= 100 ? value : null;
}

export function mepHint(neededPoints: number): string {
  if (neededPoints > 100) {
    return 'Mehr als 100 Punkte sind mündlich nicht möglich.';
  }
  if (neededPoints === 0) {
    return 'Die 50 Punkte sind bereits erreicht. Rechnerisch ist keine mündliche Ergänzungsprüfung nötig.';
  }
  return `Mit ${neededPoints} Punkten mündlich erreichst du die 50-Punkte-Grenze.`;
}
