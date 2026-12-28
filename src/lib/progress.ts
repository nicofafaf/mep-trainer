import { AREAS, AREA_IDS } from '../data/areas';
import { ALL_CARDS } from '../data/cards';
import type { AreaId, Box, CardProgress, DayLog, RecallCard } from '../types';
import { addDays } from './dates';
import { cardBox } from './schedule';

export interface AreaProgress {
  area: AreaId;
  title: string;
  total: number;
  started: number;
  due: number;
  boxCounts: Record<Box, number>;
  /** Average box level in percent (0–4 → 0–100). */
  mastery: number;
}

export function isDayComplete(log: DayLog | undefined): boolean {
  return Boolean(log?.completedAt);
}

/** Consecutive completed days up to today (or up to yesterday if today is still open). */
export function computeStreak(logs: Record<string, DayLog>, today: string): number {
  let cursor = isDayComplete(logs[today]) ? today : addDays(today, -1);
  let streak = 0;
  while (isDayComplete(logs[cursor])) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function totalCompletedDays(logs: Record<string, DayLog>): number {
  return Object.values(logs).filter((log) => isDayComplete(log)).length;
}

/** Open recall cards in today's round: 3 at the start, 0 after the last rating. */
export function openTodayCount(log: DayLog | undefined): number {
  if (!log) return 0;
  return log.recallCardIds.filter((cardId) => !log.recallRatings[cardId]).length;
}

export function areaProgress(
  progress: Record<string, CardProgress>,
  today: string,
  cards: readonly RecallCard[] = ALL_CARDS,
): AreaProgress[] {
  return AREA_IDS.map((areaId) => {
    const areaCards = cards.filter((card) => card.area === areaId);
    const boxCounts: Record<Box, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
    let started = 0;
    let due = 0;
    let levelSum = 0;

    for (const card of areaCards) {
      const entry = progress[card.id];
      const box = cardBox(entry);
      boxCounts[box] += 1;
      levelSum += box / 4;
      if (entry) started += 1;
      if (!entry || entry.due <= today) due += 1;
    }

    return {
      area: areaId,
      title: AREAS.find((area) => area.id === areaId)?.title ?? '',
      total: areaCards.length,
      started,
      due,
      boxCounts,
      mastery: areaCards.length === 0 ? 0 : Math.round((levelSum / areaCards.length) * 100),
    };
  });
}

/** Practiced areas with the lowest progress first. Unpracticed areas are not ranked yet. */
export function weakestAreas(stats: readonly AreaProgress[], limit = 3): AreaProgress[] {
  return stats
    .filter((stat) => stat.started > 0)
    .sort((a, b) => a.mastery - b.mastery || b.due - a.due || a.area - b.area)
    .slice(0, limit);
}
