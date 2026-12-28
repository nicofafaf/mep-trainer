import type { AppState, DayLog } from '../types';
import { ensureDayLog } from './session';

export const STORAGE_KEY = 'mep-lernwerk:v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringRecord(value: unknown): value is Record<string, string> {
  return isRecord(value) && Object.values(value).every((entry) => typeof entry === 'string');
}

function isDayLog(value: unknown): value is DayLog {
  if (!isRecord(value)) return false;
  const ratingValues = ['known', 'almost', 'unknown'];
  const selfValues = ['fit', 'partly', 'not'];
  return (
    typeof value.date === 'string' &&
    typeof value.termId === 'string' &&
    Array.isArray(value.recallCardIds) &&
    value.recallCardIds.length > 0 &&
    value.recallCardIds.every((id) => typeof id === 'string') &&
    typeof value.termSeen === 'boolean' &&
    isStringRecord(value.recallDrafts) &&
    isRecord(value.revealedRecall) &&
    isRecord(value.recallRatings) &&
    Object.values(value.recallRatings).every(
      (rating) => typeof rating === 'string' && ratingValues.includes(rating),
    ) &&
    typeof value.applicationId === 'string' &&
    typeof value.applicationDraft === 'string' &&
    typeof value.applicationRevealed === 'boolean' &&
    typeof value.applicationDone === 'boolean' &&
    (value.applicationRating === undefined ||
      (typeof value.applicationRating === 'string' &&
        selfValues.includes(value.applicationRating))) &&
    typeof value.mnemonicId === 'string' &&
    typeof value.mnemonicDraft === 'string' &&
    typeof value.mnemonicRevealed === 'boolean' &&
    (value.completedAt === undefined || typeof value.completedAt === 'string')
  );
}

function isAppState(value: unknown): value is AppState {
  if (!isRecord(value)) return false;
  if (value.version !== 1 || typeof value.createdAt !== 'string') return false;
  if (
    typeof value.mepWritten !== 'number' ||
    !Number.isInteger(value.mepWritten) ||
    value.mepWritten < 0 ||
    value.mepWritten > 100
  ) {
    return false;
  }
  if (!isRecord(value.cardProgress) || !isRecord(value.logs)) return false;
  return Object.values(value.cardProgress).every(
    (entry) =>
      isRecord(entry) &&
      typeof entry.cardId === 'string' &&
      typeof entry.box === 'number' &&
      entry.box >= 1 &&
      entry.box <= 4 &&
      typeof entry.due === 'string' &&
      typeof entry.reviews === 'number',
  ) && Object.values(value.logs).every(isDayLog);
}

/**
 * Reads local state. Returns null for missing or invalid data so the app can start clean.
 * A new day is added on load; existing days stay unchanged.
 */
export function loadState(today: string): AppState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isAppState(parsed)) return null;
    return ensureDayLog(parsed, today);
  } catch {
    return null;
  }
}

export function saveState(state: AppState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked (for example in private mode). The app still works in memory.
  }
}
