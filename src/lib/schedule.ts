import { AREA_IDS } from '../data/areas';
import { ALL_CARDS } from '../data/cards';
import type { AreaId, Box, CardProgress, Rating, RecallCard } from '../types';
import { addDays, daysBetween } from './dates';

export const BOXES: readonly Box[] = [0, 1, 2, 3, 4];
export const CONTENT_ANCHOR = '2026-01-01';

export const BOX_INTERVAL_DAYS: Record<Box, number> = {
  0: 0,
  1: 1,
  2: 3,
  3: 7,
  4: 14,
};

/** Fächer: heute, morgen, 3, 7, 14 Tage. */
export const BOX_NAMES: Record<Box, string> = {
  0: 'Heute',
  1: 'Morgen',
  2: '3 Tage',
  3: '7 Tage',
  4: '14 Tage',
};

export const BOX_DESCRIPTIONS: Record<Box, string> = {
  0: 'Neue Karten. Sie kommen in die Tagesrunde, sobald ein Platz frei ist.',
  1: 'Karten, die noch nicht sicher sitzen. Nicht gewusste und fast gewusste Karten landen hier.',
  2: 'Erster sicherer Abruf nach drei Tagen.',
  3: 'Nach sieben Tagen zeigt sich, ob das Wissen bleibt.',
  4: 'Gefestigt. Gewusste Karten bleiben in diesem Fach und kommen nach vierzehn Tagen wieder.',
};

const mod = (value: number, divisor: number): number => ((value % divisor) + divisor) % divisor;

export function dayIndexFor(date: string): number {
  return daysBetween(CONTENT_ANCHOR, date);
}

/**
 * Gewusst: ein Fach weiter, höchstens 14 Tage. Neue Karten starten direkt in Fach 3 Tage.
 * Fast: ein Fach zurück, mindestens morgen.
 * Nicht gewusst: zurück in Fach Morgen.
 */
export function nextSchedule(
  currentBox: Box,
  rating: Rating,
  today: string,
): { box: Box; due: string } {
  let box: Box;
  if (rating === 'known') {
    box = Math.min(4, currentBox === 0 ? 2 : currentBox + 1) as Box;
  } else if (rating === 'almost') {
    box = Math.max(1, currentBox - 1) as Box;
  } else {
    box = 1;
  }
  return { box, due: addDays(today, BOX_INTERVAL_DAYS[box]) };
}

export function nextIntervalDays(currentBox: Box, rating: Rating): number {
  return BOX_INTERVAL_DAYS[nextSchedule(currentBox, rating, CONTENT_ANCHOR).box];
}

export function formatDueIn(days: number): string {
  return days <= 1 ? 'morgen' : `in ${days} Tagen`;
}

/** Text für den Selbstcheck-Knopf, z. B. "in 3 Tagen" oder "morgen". */
export function ratingHint(currentBox: Box, rating: Rating): string {
  return formatDueIn(nextIntervalDays(currentBox, rating));
}

export function applyCardRating(
  progress: CardProgress | undefined,
  cardId: string,
  rating: Rating,
  today: string,
): CardProgress {
  const currentBox = progress?.box ?? 0;
  const next = nextSchedule(currentBox, rating, today);
  return {
    cardId,
    box: next.box,
    due: next.due,
    reviews: (progress?.reviews ?? 0) + 1,
    lastRating: rating,
    lastReviewed: today,
  };
}

export function cardBox(progress: CardProgress | undefined): Box {
  return progress?.box ?? 0;
}

export function isCardDue(progress: CardProgress | undefined, date: string): boolean {
  return !progress || progress.due <= date;
}

/** Choose new cards round-robin across the ten areas, rotated by the day index. */
function pickFreshCards(fresh: readonly RecallCard[], dayIndex: number, limit: number): RecallCard[] {
  const byArea = new Map<AreaId, RecallCard[]>();
  for (const card of [...fresh].sort((a, b) => a.id.localeCompare(b.id))) {
    const list = byArea.get(card.area) ?? [];
    list.push(card);
    byArea.set(card.area, list);
  }

  const startArea = mod(dayIndex * 3, AREA_IDS.length);
  const offset = Math.floor(dayIndex / AREA_IDS.length);
  const picked: RecallCard[] = [];

  for (let round = 0; round < fresh.length && picked.length < limit; round += 1) {
    let added = false;
    for (let step = 0; step < AREA_IDS.length && picked.length < limit; step += 1) {
      const area = AREA_IDS[(startArea + step) % AREA_IDS.length];
      const list = byArea.get(area);
      if (!list || list.length === 0) continue;
      const card = list[mod(round + offset, list.length)];
      if (!picked.some((item) => item.id === card.id)) {
        picked.push(card);
        added = true;
      }
    }
    if (!added) break;
  }

  for (const card of [...fresh].sort((a, b) => a.id.localeCompare(b.id))) {
    if (picked.length >= limit) break;
    if (!picked.some((item) => item.id === card.id)) picked.push(card);
  }

  return picked;
}

/**
 * Drei Karten für die Tagesrunde:
 * 1. fällige gelernte Karten (älteste Fälligkeit zuerst),
 * 2. neue Karten, über die Bereiche verteilt,
 * 3. reichen beide nicht, werden die nächsten Wiederholungen vorgezogen.
 */
export function dailySelection(
  cards: readonly RecallCard[],
  progress: Record<string, CardProgress>,
  date: string,
  dayIndex: number,
  count = 3,
): RecallCard[] {
  const dueLearned = cards
    .filter((card) => {
      const entry = progress[card.id];
      return Boolean(entry) && entry.due <= date;
    })
    .sort((a, b) => {
      const left = progress[a.id];
      const right = progress[b.id];
      return (
        left.due.localeCompare(right.due) || left.box - right.box || a.id.localeCompare(b.id)
      );
    });

  const upcoming = cards
    .filter((card) => {
      const entry = progress[card.id];
      return Boolean(entry) && entry.due > date;
    })
    .sort((a, b) => {
      const left = progress[a.id];
      const right = progress[b.id];
      return (
        left.due.localeCompare(right.due) || left.box - right.box || a.id.localeCompare(b.id)
      );
    });

  const freshCards = cards.filter((card) => !progress[card.id]);
  const fresh = pickFreshCards(freshCards, dayIndex, count);
  const picked: RecallCard[] = [];

  for (const card of [...dueLearned, ...fresh, ...upcoming]) {
    if (picked.length >= count) break;
    if (!picked.some((item) => item.id === card.id)) picked.push(card);
  }

  return picked;
}

/** Cards for one specific day. Uses the real deck unless tests pass another deck. */
export function selectDailyCards(
  progress: Record<string, CardProgress>,
  date: string,
  count = 3,
  cards: readonly RecallCard[] = ALL_CARDS,
): RecallCard[] {
  return dailySelection(cards, progress, date, dayIndexFor(date), count);
}

/** How many cards sit in each box. New cards count in box 0 (Heute). */
export function boxCounts(
  cards: readonly RecallCard[],
  progress: Record<string, CardProgress>,
): Record<Box, number> {
  const counts: Record<Box, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
  for (const card of cards) {
    counts[cardBox(progress[card.id])] += 1;
  }
  return counts;
}

/** Cards that are due today or earlier in each box. Box 0 counts all new cards. */
export function dueByBox(
  cards: readonly RecallCard[],
  progress: Record<string, CardProgress>,
  date: string,
): Record<Box, number> {
  const counts: Record<Box, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
  for (const card of cards) {
    const entry = progress[card.id];
    if (!entry) {
      counts[0] += 1;
    } else if (entry.due <= date) {
      counts[entry.box] += 1;
    }
  }
  return counts;
}
