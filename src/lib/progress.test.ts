import { describe, expect, it } from 'vitest';
import { ALL_CARDS } from '../data/cards';
import type { AreaId, CardProgress, DayLog, RecallCard } from '../types';
import { addDays } from './dates';
import {
  areaProgress,
  computeStreak,
  openTodayCount,
  totalCompletedDays,
  weakestAreas,
} from './progress';

const TODAY = '2026-12-28';

function makeLog(date: string, overrides: Partial<DayLog> = {}): DayLog {
  return {
    date,
    termId: 'term',
    recallCardIds: ['c1', 'c2', 'c3'],
    termSeen: true,
    recallDrafts: {},
    revealedRecall: {},
    recallRatings: {},
    applicationId: 'app',
    applicationDraft: '',
    applicationRevealed: false,
    applicationDone: false,
    mnemonicId: 'mnem',
    mnemonicDraft: '',
    mnemonicRevealed: false,
    ...overrides,
  };
}

function doneLog(date: string): DayLog {
  return makeLog(date, { completedAt: '2026-12-28T18:00:00.000Z' });
}

function progress(cardId: string, box: 1 | 2 | 3 | 4, due: string): CardProgress {
  return { cardId, box, due, reviews: 1, lastRating: 'known', lastReviewed: addDays(due, -1) };
}

function card(id: string, area: AreaId): RecallCard {
  return { id, area, prompt: 'Frage', answerPoints: ['Antwort eins', 'Antwort zwei'] };
}

describe('Serie', () => {
  it('zählt aufeinanderfolgende abgeschlossene Tage bis heute', () => {
    const logs: Record<string, DayLog> = {
      '2026-12-26': doneLog('2026-12-26'),
      '2026-12-27': doneLog('2026-12-27'),
      [TODAY]: doneLog(TODAY),
    };
    expect(computeStreak(logs, TODAY)).toBe(3);
    expect(totalCompletedDays(logs)).toBe(3);
  });

  it('zählt bis gestern, wenn heute noch offen ist', () => {
    const logs: Record<string, DayLog> = {
      '2026-12-26': doneLog('2026-12-26'),
      '2026-12-27': doneLog('2026-12-27'),
      [TODAY]: makeLog(TODAY),
    };
    expect(computeStreak(logs, TODAY)).toBe(2);
    expect(totalCompletedDays(logs)).toBe(2);
  });

  it('beginnt nach einer Lücke neu bei eins', () => {
    const logs: Record<string, DayLog> = {
      '2026-12-24': doneLog('2026-12-24'),
      '2026-12-25': doneLog('2026-12-25'),
      [TODAY]: doneLog(TODAY),
    };
    expect(computeStreak(logs, TODAY)).toBe(1);
  });

  it('liefert null ohne abgeschlossene Tage oder wenn heute und gestern offen sind', () => {
    expect(computeStreak({}, TODAY)).toBe(0);
    expect(computeStreak({ [TODAY]: makeLog(TODAY) }, TODAY)).toBe(0);
    expect(computeStreak({ '2026-12-26': doneLog('2026-12-26') }, TODAY)).toBe(0);
  });

  it('zählt über Monats- und Jahresgrenzen hinweg', () => {
    const logs: Record<string, DayLog> = {
      '2026-12-30': doneLog('2026-12-30'),
      '2026-12-31': doneLog('2026-12-31'),
      '2027-01-01': doneLog('2027-01-01'),
    };
    expect(computeStreak(logs, '2027-01-01')).toBe(3);
  });
});

describe('Heute fällig', () => {
  it('zählt die offenen Abrufkarten der heutigen Runde', () => {
    expect(openTodayCount(undefined)).toBe(0);
    expect(openTodayCount(makeLog(TODAY))).toBe(3);
    expect(
      openTodayCount(makeLog(TODAY, { recallRatings: { c1: 'known', c2: 'almost' } })),
    ).toBe(1);
    expect(
      openTodayCount(
        makeLog(TODAY, {
          recallRatings: { c1: 'known', c2: 'almost', c3: 'unknown' },
        }),
      ),
    ).toBe(0);
  });
});

describe('Fortschritt je Bereich', () => {
  it('liefert zehn Bereiche und zählt alle 63 Karten', () => {
    const stats = areaProgress({}, TODAY);
    expect(stats).toHaveLength(10);
    expect(stats.map((stat) => stat.area)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(stats.reduce((sum, stat) => sum + stat.total, 0)).toBe(ALL_CARDS.length);
    expect(stats.every((stat) => stat.mastery === 0)).toBe(true);
    expect(stats.every((stat) => stat.started === 0)).toBe(true);
  });

  it('berechnet den Fortschritt aus dem durchschnittlichen Kartenfach', () => {
    const cards = [card('a1', 1), card('a2', 1), card('b1', 2), card('d1', 4)];
    const map: Record<string, CardProgress> = {
      a1: progress('a1', 4, '2027-01-10'),
      b1: progress('b1', 1, '2026-12-27'),
    };

    const stats = areaProgress(map, TODAY, cards);
    const area1 = stats.find((stat) => stat.area === 1)!;
    const area2 = stats.find((stat) => stat.area === 2)!;
    const area4 = stats.find((stat) => stat.area === 4)!;

    expect(area1).toMatchObject({ total: 2, started: 1, mastery: 50, due: 1 });
    expect(area1.boxCounts).toEqual({ 0: 1, 1: 0, 2: 0, 3: 0, 4: 1 });
    expect(area2).toMatchObject({ total: 1, started: 1, mastery: 25, due: 1 });
    expect(area4).toMatchObject({ total: 1, started: 0, mastery: 0, due: 1 });
  });
});

describe('Schwächste Bereiche', () => {
  it('nennt noch keine Schwachstelle, solange kein Bereich begonnen wurde', () => {
    expect(weakestAreas(areaProgress({}, TODAY))).toEqual([]);
  });

  it('sortiert begonnene Bereiche mit dem niedrigsten Fortschritt zuerst', () => {
    const cards = [card('a1', 1), card('a2', 1), card('b1', 2), card('c1', 3), card('d1', 4)];
    const map: Record<string, CardProgress> = {
      a1: progress('a1', 4, '2027-01-10'),
      b1: progress('b1', 1, '2027-01-10'),
      d1: progress('d1', 2, '2027-01-10'),
    };

    const stats = areaProgress(map, TODAY, cards);
    const weakest = weakestAreas(stats);

    expect(weakest.map((stat) => stat.area)).toEqual([2, 1, 4]);
    expect(weakest[0].mastery).toBe(25);
    expect(weakest.every((stat) => stat.started > 0)).toBe(true);
  });

  it('begrenzt die Liste auf drei Bereiche', () => {
    const cards = [
      card('a', 1),
      card('b', 2),
      card('c', 3),
      card('d', 4),
      card('e', 5),
      card('f', 6),
    ];
    const map: Record<string, CardProgress> = {};
    for (const item of cards) map[item.id] = progress(item.id, 1, '2027-01-10');

    expect(weakestAreas(areaProgress(map, TODAY, cards))).toHaveLength(3);
    expect(weakestAreas(areaProgress(map, TODAY, cards))[0].area).toBe(1);
    expect(weakestAreas(areaProgress(map, TODAY, cards), 2)).toHaveLength(2);
  });
});
