import { describe, expect, it } from 'vitest';
import { APPLICATION_BY_ID, APPLICATIONS } from '../data/applications';
import { ALL_CARDS, CARD_BY_ID } from '../data/cards';
import { MNEMONIC_BY_ID, MNEMONICS } from '../data/mnemonics';
import { TERM_BY_ID, TERMS } from '../data/terms';
import type { DayLog, Rating } from '../types';
import { addDays } from './dates';
import {
  completeDay,
  continueToMnemonic,
  createInitialState,
  currentStep,
  ensureDayLog,
  markTermSeen,
  pickApplicationForDate,
  pickMnemonicForDate,
  pickTermForDate,
  rateRecall,
  ratingCounts,
  resetState,
  revealApplication,
  revealMnemonic,
  revealRecall,
  setApplicationRating,
  setMepWritten,
  type Step,
} from './session';

const TODAY = '2026-12-28';

function recallStep(log: DayLog): Extract<Step, { kind: 'recall' }> {
  const step = currentStep(log);
  if (step.kind !== 'recall') throw new Error(`Abruf erwartet, erhalten: ${step.kind}`);
  return step;
}

describe('Tageslog und Inhalte', () => {
  it('startet mit 43 schriftlichen Punkten und ohne Fortschritt', () => {
    const state = createInitialState();
    expect(state.version).toBe(1);
    expect(state.mepWritten).toBe(43);
    expect(state.cardProgress).toEqual({});
    expect(state.logs).toEqual({});
  });

  it('legt für einen Tag genau drei Abrufkarten und gültige Inhalte an', () => {
    const state = ensureDayLog(createInitialState(), TODAY);
    const log = state.logs[TODAY];

    expect(log.recallCardIds).toHaveLength(3);
    expect(new Set(log.recallCardIds).size).toBe(3);
    log.recallCardIds.forEach((id) => expect(CARD_BY_ID[id]).toBeDefined());
    expect(log.termId).toBe(pickTermForDate(TODAY).id);
    expect(log.applicationId).toBe(pickApplicationForDate(TODAY).id);
    expect(log.mnemonicId).toBe(pickMnemonicForDate(TODAY).id);
    expect(log.recallRatings).toEqual({});
    expect(log.completedAt).toBeUndefined();
  });

  it('lässt einen bestehenden Tageslog unverändert und legt nur neue Tage an', () => {
    const start = ensureDayLog(createInitialState(), TODAY);
    expect(ensureDayLog(start, TODAY)).toBe(start);

    const partial = markTermSeen(start, TODAY);
    expect(ensureDayLog(partial, TODAY)).toBe(partial);

    const withNextDay = ensureDayLog(partial, addDays(TODAY, 1));
    expect(Object.keys(withNextDay.logs)).toEqual([TODAY, addDays(TODAY, 1)]);
    expect(withNextDay.logs[TODAY].termSeen).toBe(true);
    expect(withNextDay.logs[addDays(TODAY, 1)].termSeen).toBe(false);
  });

  it('wählt über 30 Tage immer gültige Begriffe, Anwendungsfälle und Karten', () => {
    let state = createInitialState();
    let date = TODAY;

    for (let index = 0; index < 30; index += 1) {
      state = ensureDayLog(state, date);
      const log = state.logs[date];
      expect(TERM_BY_ID[log.termId]).toBeDefined();
      expect(APPLICATION_BY_ID[log.applicationId]).toBeDefined();
      expect(MNEMONIC_BY_ID[log.mnemonicId]).toBeDefined();
      expect(log.recallCardIds).toHaveLength(3);
      expect(new Set(log.recallCardIds).size).toBe(3);
      log.recallCardIds.forEach((id) => expect(CARD_BY_ID[id]).toBeDefined());
      date = addDays(date, 1);
    }

    expect(Object.keys(state.logs)).toHaveLength(30);
  });
});

describe('Ablauf der Tagesrunde', () => {
  it('führt vom Begriff bis zum Abschluss und plant die Karten neu ein', () => {
    let state = ensureDayLog(createInitialState(), TODAY);
    const ids = state.logs[TODAY].recallCardIds;
    const ratings: Rating[] = ['known', 'almost', 'unknown'];

    expect(currentStep(state.logs[TODAY])).toEqual({ kind: 'term' });

    state = markTermSeen(state, TODAY);
    let step = recallStep(state.logs[TODAY]);
    expect(step).toEqual({ kind: 'recall', cardId: ids[0], position: 1, total: 3 });

    // Ohne sichtbare Musterantwort darf nicht bewertet werden.
    state = rateRecall(state, TODAY, ids[0], 'known');
    expect(state.cardProgress[ids[0]]).toBeUndefined();
    expect(state.logs[TODAY].recallRatings).toEqual({});

    // Leere Eingaben öffnen die Musterantwort nicht.
    expect(revealRecall(state, TODAY, ids[0], '   ')).toBe(state);
    expect(state.logs[TODAY].revealedRecall[ids[0]]).toBeUndefined();

    state = revealRecall(state, TODAY, ids[0], '  Meine Antwort  ');
    expect(state.logs[TODAY].recallDrafts[ids[0]]).toBe('Meine Antwort');
    expect(state.logs[TODAY].revealedRecall[ids[0]]).toBe(true);
    expect(currentStep(state.logs[TODAY])).toMatchObject({ kind: 'recall', position: 1 });

    for (let index = 0; index < 3; index += 1) {
      step = recallStep(state.logs[TODAY]);
      expect(step.position).toBe(index + 1);
      expect(step.cardId).toBe(ids[index]);

      if (index > 0) {
        state = revealRecall(state, TODAY, ids[index], `Antwort ${index + 1}`);
        expect(currentStep(state.logs[TODAY])).toMatchObject({
          kind: 'recall',
          cardId: ids[index],
        });
      }

      state = rateRecall(state, TODAY, ids[index], ratings[index]);
      // Eine bereits bewertete Karte wird nicht erneut geplant.
      expect(rateRecall(state, TODAY, ids[index], 'known')).toEqual(state);
    }

    expect(currentStep(state.logs[TODAY])).toEqual({ kind: 'application' });
    expect(state.cardProgress[ids[0]]).toMatchObject({
      box: 2,
      due: addDays(TODAY, 3),
      reviews: 1,
      lastRating: 'known',
    });
    expect(state.cardProgress[ids[1]]).toMatchObject({
      box: 1,
      due: addDays(TODAY, 1),
      reviews: 1,
      lastRating: 'almost',
    });
    expect(state.cardProgress[ids[2]]).toMatchObject({
      box: 1,
      due: addDays(TODAY, 1),
      reviews: 1,
      lastRating: 'unknown',
    });

    // Anwendungsfall: Bewertung erst nach der Musterlösung, Weiter erst danach.
    state = setApplicationRating(state, TODAY, 'fit');
    expect(state.logs[TODAY].applicationRating).toBeUndefined();
    expect(revealApplication(state, TODAY, '  ')).toBe(state);
    state = revealApplication(state, TODAY, '  Mein Lösungsweg  ');
    expect(state.logs[TODAY].applicationDraft).toBe('Mein Lösungsweg');
    expect(state.logs[TODAY].applicationRevealed).toBe(true);
    expect(currentStep(state.logs[TODAY])).toEqual({ kind: 'application' });
    expect(completeDay(state, TODAY).logs[TODAY].completedAt).toBeUndefined();

    state = setApplicationRating(state, TODAY, 'partly');
    expect(state.logs[TODAY].applicationRating).toBe('partly');
    expect(currentStep(state.logs[TODAY])).toEqual({ kind: 'application' });

    state = continueToMnemonic(state, TODAY);
    expect(state.logs[TODAY].applicationDone).toBe(true);
    expect(currentStep(state.logs[TODAY])).toEqual({ kind: 'mnemonic' });

    // Ohne Merksatz kein Abschluss.
    expect(completeDay(state, TODAY).logs[TODAY].completedAt).toBeUndefined();
    expect(revealMnemonic(state, TODAY, '   ')).toBe(state);

    state = revealMnemonic(state, TODAY, '  Mein Merksatz  ');
    expect(state.logs[TODAY].mnemonicDraft).toBe('Mein Merksatz');
    expect(state.logs[TODAY].mnemonicRevealed).toBe(true);
    expect(currentStep(state.logs[TODAY])).toEqual({ kind: 'mnemonic' });

    state = completeDay(state, TODAY);
    expect(state.logs[TODAY].completedAt).toEqual(expect.any(String));
    expect(currentStep(state.logs[TODAY])).toEqual({ kind: 'done' });
    expect(ratingCounts(state.logs[TODAY])).toEqual({ known: 1, almost: 1, unknown: 1 });

    const completedAt = state.logs[TODAY].completedAt;
    expect(completeDay(state, TODAY).logs[TODAY].completedAt).toBe(completedAt);
  });

  it('zählt die drei Selbstchecks für das Ergebnis', () => {
    const state = ensureDayLog(createInitialState(), TODAY);
    expect(ratingCounts(state.logs[TODAY])).toEqual({ known: 0, almost: 0, unknown: 0 });
  });
});

describe('MEP-Wert und Zurücksetzen', () => {
  it('speichert nur gültige schriftliche Punkte', () => {
    const state = createInitialState();
    expect(setMepWritten(state, 50).mepWritten).toBe(50);
    expect(setMepWritten(state, 0).mepWritten).toBe(0);
    expect(setMepWritten(state, 100).mepWritten).toBe(100);
    expect(setMepWritten(state, 101).mepWritten).toBe(43);
    expect(setMepWritten(state, -1).mepWritten).toBe(43);
    expect(setMepWritten(state, 43.5).mepWritten).toBe(43);
  });

  it('setzt Fortschritt, Fächer, Tageslog und Rechner zurück', () => {
    let state = ensureDayLog(setMepWritten(createInitialState(), 60), TODAY);
    state = markTermSeen(state, TODAY);
    const fresh = resetState(TODAY);

    expect(fresh.mepWritten).toBe(43);
    expect(fresh.cardProgress).toEqual({});
    expect(Object.keys(fresh.logs)).toEqual([TODAY]);
    expect(fresh.logs[TODAY].termSeen).toBe(false);
    expect(fresh.logs[TODAY].completedAt).toBeUndefined();
    expect(fresh.logs[TODAY].recallCardIds).toHaveLength(3);
  });

  it('prüft die Inhaltslisten auf doppelte IDs', () => {
    const ids = [
      ...ALL_CARDS.map((item) => item.id),
      ...TERMS.map((item) => item.id),
      ...APPLICATIONS.map((item) => item.id),
      ...MNEMONICS.map((item) => item.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });
});
