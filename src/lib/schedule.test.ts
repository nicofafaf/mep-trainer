import { describe, expect, it } from 'vitest';
import { ALL_CARDS } from '../data/cards';
import type { Box, CardProgress, RecallCard, Rating } from '../types';
import { addDays } from './dates';
import {
  applyCardRating,
  BOX_INTERVAL_DAYS,
  BOXES,
  boxCounts,
  dailySelection,
  dayIndexFor,
  dueByBox,
  formatDueIn,
  nextSchedule,
  ratingHint,
} from './schedule';

const TODAY = '2026-12-28';

function progress(cardId: string, box: Box, due: string): CardProgress {
  return { cardId, box, due, reviews: 1, lastRating: 'known', lastReviewed: addDays(due, -1) };
}

function card(id: string, area: RecallCard['area']): RecallCard {
  return { id, area, prompt: 'Frage', answerPoints: ['Antwort eins', 'Antwort zwei'] };
}

describe('Fälligkeit: gewusst, fast, nicht gewusst', () => {
  it('legt neue Karten nach dem Selbstcheck in das passende Fach', () => {
    expect(nextSchedule(0, 'known', TODAY)).toEqual({ box: 2, due: '2026-12-31' });
    expect(nextSchedule(0, 'almost', TODAY)).toEqual({ box: 1, due: '2026-12-29' });
    expect(nextSchedule(0, 'unknown', TODAY)).toEqual({ box: 1, due: '2026-12-29' });
  });

  it('nicht gewusst kommt morgen wieder, gewusst später', () => {
    const unknown = nextSchedule(3, 'unknown', TODAY);
    const almost = nextSchedule(3, 'almost', TODAY);
    const known = nextSchedule(3, 'known', TODAY);

    expect(unknown).toEqual({ box: 1, due: '2026-12-29' });
    expect(almost).toEqual({ box: 2, due: '2026-12-31' });
    expect(known).toEqual({ box: 4, due: '2027-01-11' });
    expect(known.due > almost.due).toBe(true);
    expect(almost.due > unknown.due).toBe(true);
  });

  it('geht bei gewusst ein Fach weiter und bleibt bei 14 Tagen stehen', () => {
    expect(nextSchedule(1, 'known', TODAY).box).toBe(2);
    expect(nextSchedule(2, 'known', TODAY).box).toBe(3);
    expect(nextSchedule(3, 'known', TODAY).box).toBe(4);
    expect(nextSchedule(4, 'known', TODAY)).toEqual({ box: 4, due: addDays(TODAY, 14) });
    expect(nextSchedule(4, 'known', TODAY)).toEqual(nextSchedule(4, 'known', TODAY));
  });

  it('geht bei fast ein Fach zurück, aber nie vor morgen', () => {
    expect(nextSchedule(0, 'almost', TODAY).box).toBe(1);
    expect(nextSchedule(1, 'almost', TODAY).box).toBe(1);
    expect(nextSchedule(2, 'almost', TODAY).box).toBe(1);
    expect(nextSchedule(3, 'almost', TODAY).box).toBe(2);
    expect(nextSchedule(4, 'almost', TODAY).box).toBe(3);
  });

  it('hält für jedes Fach und jede Bewertung das passende Fälligkeitsdatum ein', () => {
    for (const box of BOXES) {
      for (const rating of ['known', 'almost', 'unknown'] as Rating[]) {
        const result = nextSchedule(box, rating, TODAY);
        expect(result.due).toBe(addDays(TODAY, BOX_INTERVAL_DAYS[result.box]));
        expect(result.box).toBeGreaterThanOrEqual(1);
        expect(result.box).toBeLessThanOrEqual(4);
      }
    }
  });

  it('berechnet Fälligkeiten über Monats- und Jahresgrenzen', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(addDays('2026-03-28', 3)).toBe('2026-03-31');
    expect(nextSchedule(2, 'known', '2026-12-28')).toEqual({ box: 3, due: '2027-01-04' });
  });

  it('zeigt die nächste Wiederholung als Text am Selbstcheck-Knopf', () => {
    expect(ratingHint(2, 'known')).toBe('in 7 Tagen');
    expect(ratingHint(0, 'known')).toBe('in 3 Tagen');
    expect(ratingHint(3, 'almost')).toBe('in 3 Tagen');
    expect(ratingHint(4, 'almost')).toBe('in 7 Tagen');
    expect(ratingHint(4, 'known')).toBe('in 14 Tagen');
    expect(ratingHint(4, 'unknown')).toBe('morgen');
    expect(formatDueIn(1)).toBe('morgen');
    expect(formatDueIn(3)).toBe('in 3 Tagen');
  });

  it('erhöht die Wiederholungszahl und merkt sich die letzte Bewertung', () => {
    const first = applyCardRating(undefined, 'anf-01', 'known', TODAY);
    expect(first).toMatchObject({
      cardId: 'anf-01',
      box: 2,
      due: '2026-12-31',
      reviews: 1,
      lastRating: 'known',
      lastReviewed: TODAY,
    });

    const second = applyCardRating(first, 'anf-01', 'unknown', '2026-12-31');
    expect(second).toMatchObject({
      cardId: 'anf-01',
      box: 1,
      due: '2027-01-01',
      reviews: 2,
      lastRating: 'unknown',
      lastReviewed: '2026-12-31',
    });
  });
});

describe('Fächer', () => {
  it('zählt neue Karten in Fach 0 und sortiert gelernte Karten in die Fächer 1 bis 4', () => {
    const freshCounts = boxCounts(ALL_CARDS, {});
    expect(freshCounts).toEqual({ 0: 63, 1: 0, 2: 0, 3: 0, 4: 0 });

    const map: Record<string, CardProgress> = {};
    const ids = ALL_CARDS.slice(0, 3).map((item) => item.id);
    map[ids[0]] = applyCardRating(undefined, ids[0], 'known', TODAY);
    map[ids[1]] = applyCardRating(undefined, ids[1], 'almost', TODAY);
    map[ids[2]] = applyCardRating(undefined, ids[2], 'unknown', TODAY);

    expect(boxCounts(ALL_CARDS, map)).toEqual({ 0: 60, 1: 2, 2: 1, 3: 0, 4: 0 });
  });

  it('zählt fällige Karten je Fach erst ab ihrem Fälligkeitsdatum', () => {
    const cards = [card('a', 1), card('b', 1), card('c', 2), card('d', 2), card('e', 3)];
    const map: Record<string, CardProgress> = {
      a: progress('a', 2, '2026-12-31'),
      b: progress('b', 1, '2026-12-27'),
      c: progress('c', 4, '2027-01-11'),
    };

    expect(dueByBox(cards, map, TODAY)).toEqual({ 0: 2, 1: 1, 2: 0, 3: 0, 4: 0 });

    const tomorrow = addDays(TODAY, 1);
    expect(dueByBox(cards, map, tomorrow)).toEqual({ 0: 2, 1: 1, 2: 0, 3: 0, 4: 0 });

    const inThreeDays = addDays(TODAY, 3);
    expect(dueByBox(cards, map, inThreeDays)).toEqual({ 0: 2, 1: 1, 2: 1, 3: 0, 4: 0 });

    expect(dueByBox(cards, {}, TODAY)).toEqual({ 0: 5, 1: 0, 2: 0, 3: 0, 4: 0 });
  });
});

describe('Tagesauswahl', () => {
  it('wählt am ersten Tag drei neue Karten aus drei Bereichen', () => {
    const selected = dailySelection(ALL_CARDS, {}, '2026-01-01', 0, 3);
    expect(selected).toHaveLength(3);
    expect(selected.map((item) => item.area)).toEqual([1, 2, 3]);
    expect(new Set(selected.map((item) => item.id)).size).toBe(3);
  });

  it('bevorzugt fällige Karten vor neuen Karten', () => {
    const map = { 'anf-06': progress('anf-06', 1, '2026-12-20') };
    const selected = dailySelection(ALL_CARDS, map, TODAY, dayIndexFor(TODAY), 3);

    expect(selected).toHaveLength(3);
    expect(selected[0].id).toBe('anf-06');
    expect(new Set(selected.map((item) => item.id)).size).toBe(3);
  });

  it('nimmt drei fällige Karten in der Reihenfolge Fälligkeit, Fach, ID', () => {
    const map = {
      'arch-02': progress('arch-02', 2, TODAY),
      'anf-02': progress('anf-02', 3, '2026-12-27'),
      'daten-02': progress('daten-02', 1, TODAY),
    };
    const selected = dailySelection(ALL_CARDS, map, TODAY, dayIndexFor(TODAY), 3);

    // Bei gleicher Fälligkeit entscheidet das niedrigere Fach, danach die ID.
    expect(selected.map((item) => item.id)).toEqual(['anf-02', 'daten-02', 'arch-02']);
  });

  it('zieht die nächsten Wiederholungen vor, wenn weder fällige noch neue Karten reichen', () => {
    const map: Record<string, CardProgress> = {};
    for (const item of ALL_CARDS) {
      map[item.id] = progress(item.id, 4, '2027-01-10');
    }
    map['anf-01'] = progress('anf-01', 4, '2027-01-05');
    map['anf-02'] = progress('anf-02', 4, '2027-01-04');
    map['anf-03'] = progress('anf-03', 4, '2027-01-06');

    const selected = dailySelection(ALL_CARDS, map, TODAY, 0, 3);
    expect(selected.map((item) => item.id)).toEqual(['anf-02', 'anf-01', 'anf-03']);
  });

  it('liefert immer drei verschiedene Karten', () => {
    const dates = ['2026-01-01', '2026-01-02', '2026-02-14', TODAY, '2027-03-01'];
    for (const date of dates) {
      const selected = dailySelection(ALL_CARDS, {}, date, dayIndexFor(date), 3);
      expect(selected).toHaveLength(3);
      expect(new Set(selected.map((item) => item.id)).size).toBe(3);
    }
  });
});
