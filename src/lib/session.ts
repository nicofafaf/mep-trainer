import { APPLICATIONS } from '../data/applications';
import { ALL_CARDS, CARD_BY_ID } from '../data/cards';
import { MNEMONICS } from '../data/mnemonics';
import { TERMS } from '../data/terms';
import type { AppState, DayLog, Rating, SelfRating } from '../types';
import { DEFAULT_WRITTEN_POINTS } from './mep';
import { applyCardRating, dailySelection, dayIndexFor } from './schedule';

export type Step =
  | { kind: 'term' }
  | { kind: 'recall'; cardId: string; position: number; total: number }
  | { kind: 'application' }
  | { kind: 'mnemonic' }
  | { kind: 'done' };

const mod = (value: number, divisor: number): number => ((value % divisor) + divisor) % divisor;

export function pickTermForDate(date: string) {
  return TERMS[mod(dayIndexFor(date), TERMS.length)];
}

export function pickApplicationForDate(date: string) {
  return APPLICATIONS[mod(dayIndexFor(date), APPLICATIONS.length)];
}

export function pickMnemonicForDate(date: string) {
  return MNEMONICS[mod(dayIndexFor(date), MNEMONICS.length)];
}

export function createInitialState(): AppState {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    mepWritten: DEFAULT_WRITTEN_POINTS,
    cardProgress: {},
    logs: {},
  };
}

function createDayLog(state: AppState, date: string): DayLog {
  const term = pickTermForDate(date);
  const application = pickApplicationForDate(date);
  const mnemonic = pickMnemonicForDate(date);
  const recallCards = dailySelection(
    ALL_CARDS,
    state.cardProgress,
    date,
    dayIndexFor(date),
    3,
  );

  return {
    date,
    termId: term.id,
    recallCardIds: recallCards.map((card) => card.id),
    termSeen: false,
    recallDrafts: {},
    revealedRecall: {},
    recallRatings: {},
    applicationId: application.id,
    applicationDraft: '',
    applicationRevealed: false,
    applicationDone: false,
    mnemonicId: mnemonic.id,
    mnemonicDraft: '',
    mnemonicRevealed: false,
  };
}

/** Adds today's log once. Existing logs (also partially completed ones) stay untouched. */
export function ensureDayLog(state: AppState, date: string): AppState {
  if (state.logs[date]) return state;
  return {
    ...state,
    logs: {
      ...state.logs,
      [date]: createDayLog(state, date),
    },
  };
}

export function resetState(date: string): AppState {
  return ensureDayLog(createInitialState(), date);
}

function updateLog(
  state: AppState,
  date: string,
  update: (log: DayLog) => DayLog,
): AppState {
  const log = state.logs[date];
  if (!log) return state;
  return {
    ...state,
    logs: {
      ...state.logs,
      [date]: update(log),
    },
  };
}

export function currentStep(log: DayLog): Step {
  if (log.completedAt) return { kind: 'done' };
  if (!log.termSeen) return { kind: 'term' };

  const nextIndex = log.recallCardIds.findIndex((cardId) => !log.recallRatings[cardId]);
  if (nextIndex >= 0) {
    return {
      kind: 'recall',
      cardId: log.recallCardIds[nextIndex],
      position: nextIndex + 1,
      total: log.recallCardIds.length,
    };
  }
  if (!log.applicationRevealed || !log.applicationDone) return { kind: 'application' };
  return { kind: 'mnemonic' };
}

/** 1 = Begriff, 2 = Abruf, 3 = Anwendung, 4 = Merksatz. */
export function stepNumber(step: Step): number {
  switch (step.kind) {
    case 'term':
      return 1;
    case 'recall':
      return 2;
    case 'application':
      return 3;
    case 'mnemonic':
    case 'done':
      return 4;
  }
}

export function markTermSeen(state: AppState, date: string): AppState {
  return updateLog(state, date, (log) => (log.termSeen ? log : { ...log, termSeen: true }));
}

export function revealRecall(
  state: AppState,
  date: string,
  cardId: string,
  draft: string,
): AppState {
  const cleanDraft = draft.trim();
  if (!cleanDraft) return state;
  return updateLog(state, date, (log) => {
    if (!log.recallCardIds.includes(cardId) || log.recallRatings[cardId]) return log;
    return {
      ...log,
      recallDrafts: { ...log.recallDrafts, [cardId]: cleanDraft },
      revealedRecall: { ...log.revealedRecall, [cardId]: true },
    };
  });
}

export function rateRecall(
  state: AppState,
  date: string,
  cardId: string,
  rating: Rating,
): AppState {
  const log = state.logs[date];
  if (!log || !log.revealedRecall[cardId] || log.recallRatings[cardId]) return state;
  if (!log.recallCardIds.includes(cardId)) return state;

  const nextProgress = applyCardRating(
    state.cardProgress[cardId],
    cardId,
    rating,
    date,
  );

  return {
    ...state,
    cardProgress: {
      ...state.cardProgress,
      [cardId]: nextProgress,
    },
    logs: {
      ...state.logs,
      [date]: {
        ...log,
        recallRatings: { ...log.recallRatings, [cardId]: rating },
      },
    },
  };
}

export function revealApplication(state: AppState, date: string, draft: string): AppState {
  const cleanDraft = draft.trim();
  if (!cleanDraft) return state;
  return updateLog(state, date, (log) => {
    if (log.applicationRevealed) return log;
    return { ...log, applicationDraft: cleanDraft, applicationRevealed: true };
  });
}

export function setApplicationRating(
  state: AppState,
  date: string,
  rating: SelfRating,
): AppState {
  return updateLog(state, date, (log) =>
    log.applicationRevealed ? { ...log, applicationRating: rating } : log,
  );
}

export function continueToMnemonic(state: AppState, date: string): AppState {
  return updateLog(state, date, (log) =>
    log.applicationRevealed && !log.applicationDone
      ? { ...log, applicationDone: true }
      : log,
  );
}

export function revealMnemonic(state: AppState, date: string, draft: string): AppState {
  const cleanDraft = draft.trim();
  if (!cleanDraft) return state;
  return updateLog(state, date, (log) => {
    if (log.mnemonicRevealed) return log;
    return { ...log, mnemonicDraft: cleanDraft, mnemonicRevealed: true };
  });
}

export function isReadyToComplete(log: DayLog): boolean {
  return (
    log.termSeen &&
    log.recallCardIds.length > 0 &&
    log.recallCardIds.every((cardId) => Boolean(log.recallRatings[cardId])) &&
    log.applicationRevealed &&
    log.applicationDone &&
    log.mnemonicRevealed
  );
}

export function completeDay(state: AppState, date: string): AppState {
  return updateLog(state, date, (log) => {
    if (log.completedAt || !isReadyToComplete(log)) return log;
    return { ...log, completedAt: new Date().toISOString() };
  });
}

export function setMepWritten(state: AppState, points: number): AppState {
  if (!Number.isInteger(points) || points < 0 || points > 100) return state;
  return { ...state, mepWritten: points };
}

export function ratingCounts(log: DayLog): Record<Rating, number> {
  const counts: Record<Rating, number> = { known: 0, almost: 0, unknown: 0 };
  for (const cardId of log.recallCardIds) {
    const rating = log.recallRatings[cardId];
    if (rating) counts[rating] += 1;
  }
  return counts;
}

/** Safe lookup for a planned card. Content tests guarantee that every ID exists. */
export function getRecallCard(cardId: string) {
  return CARD_BY_ID[cardId];
}
