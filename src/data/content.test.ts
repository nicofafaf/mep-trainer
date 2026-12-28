import { describe, expect, it } from 'vitest';
import { AREAS, AREA_IDS } from './areas';
import { APPLICATIONS } from './applications';
import { ALL_CARDS } from './cards';
import { CONCEPT_COVERAGE } from './concepts';
import { MNEMONICS } from './mnemonics';
import { TERMS } from './terms';

const allContentText = [
  ...TERMS.flatMap((term) => [term.title, ...term.definition, ...term.keyPoints]),
  ...ALL_CARDS.flatMap((card) => [card.prompt, ...card.answerPoints]),
  ...APPLICATIONS.flatMap((app) => [
    app.title,
    app.scenario,
    app.task,
    ...app.solutionPoints,
    app.qualityNote,
  ]),
  ...MNEMONICS.flatMap((mnemonic) => [mnemonic.prompt, mnemonic.sample]),
].join('\n');

const normalizedContent = allContentText.toLocaleLowerCase('de-DE').replace(/\s+/g, ' ');

function countCards(areaId: number): number {
  return ALL_CARDS.filter((card) => card.area === areaId).length;
}

describe('Zehn Prüfungsbereiche', () => {
  it('enthält genau die zehn Bereiche in der richtigen Reihenfolge', () => {
    expect(AREAS.map((area) => area.id)).toEqual([...AREA_IDS]);
    expect(AREAS.map((area) => area.title)).toEqual([
      'Anforderungen',
      'Architektur',
      'UML',
      'Daten',
      'Oberfläche',
      'Tests',
      'Projekt',
      'Sicherheit',
      'Prüfungsaufgaben',
      'Gesprächsverhalten',
    ]);
    expect(AREAS.every((area) => area.focus.length > 0)).toBe(true);
  });
});

describe('Inhaltsbestand', () => {
  it('hat 63 Abrufkarten mit mindestens sechs Karten je Bereich', () => {
    expect(ALL_CARDS).toHaveLength(63);
    for (const areaId of AREA_IDS) {
      expect(countCards(areaId), `Bereich ${areaId}`).toBeGreaterThanOrEqual(6);
    }
    expect(new Set(ALL_CARDS.map((card) => card.id)).size).toBe(ALL_CARDS.length);
    for (const card of ALL_CARDS) {
      expect(card.id, 'ID').toMatch(/^[a-z]+-\d{2}$/);
      expect(AREA_IDS).toContain(card.area);
      expect(card.prompt.trim().length, card.id).toBeGreaterThan(15);
      expect(card.answerPoints.length, card.id).toBeGreaterThanOrEqual(2);
      expect(
        card.answerPoints.every((point) => point.trim().length > 5),
        card.id,
      ).toBe(true);
    }
  });

  it('hat 20 Begriffe des Tages, mindestens zwei je Bereich', () => {
    expect(TERMS).toHaveLength(20);
    for (const areaId of AREA_IDS) {
      const count = TERMS.filter((term) => term.area === areaId).length;
      expect(count, `Bereich ${areaId}`).toBeGreaterThanOrEqual(2);
    }
    expect(new Set(TERMS.map((term) => term.id)).size).toBe(TERMS.length);
    for (const term of TERMS) {
      expect(term.definition.length, term.id).toBeGreaterThanOrEqual(2);
      expect(term.definition.every((paragraph) => paragraph.trim().length > 30), term.id).toBe(true);
      expect(term.keyPoints.length, term.id).toBeGreaterThanOrEqual(3);
    }
  });

  it('hat 12 Anwendungsfälle mit Musterlösung, mindestens einen je Bereich', () => {
    expect(APPLICATIONS).toHaveLength(12);
    for (const areaId of AREA_IDS) {
      const count = APPLICATIONS.filter((app) => app.area === areaId).length;
      expect(count, `Bereich ${areaId}`).toBeGreaterThanOrEqual(1);
    }
    expect(new Set(APPLICATIONS.map((app) => app.id)).size).toBe(APPLICATIONS.length);
    for (const app of APPLICATIONS) {
      expect(app.title.trim().length, app.id).toBeGreaterThan(5);
      expect(app.scenario.trim().length, app.id).toBeGreaterThan(40);
      expect(app.task.trim().length, app.id).toBeGreaterThan(20);
      expect(app.solutionPoints.length, app.id).toBeGreaterThanOrEqual(4);
      expect(app.qualityNote.trim().length, app.id).toBeGreaterThan(20);
    }
  });

  it('hat 12 Merksätze, mindestens einen je Bereich', () => {
    expect(MNEMONICS).toHaveLength(12);
    for (const areaId of AREA_IDS) {
      const count = MNEMONICS.filter((mnemonic) => mnemonic.area === areaId).length;
      expect(count, `Bereich ${areaId}`).toBeGreaterThanOrEqual(1);
    }
    expect(new Set(MNEMONICS.map((mnemonic) => mnemonic.id)).size).toBe(MNEMONICS.length);
    for (const mnemonic of MNEMONICS) {
      expect(mnemonic.prompt.trim().length, mnemonic.id).toBeGreaterThan(15);
      expect(mnemonic.sample.trim().length, mnemonic.id).toBeGreaterThan(15);
    }
  });

  it('verwendet keine Emojis und keine leeren Texte', () => {
    expect(allContentText).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(allContentText).not.toMatch(/\bTODO\b|\bTBD\b/);
  });
});

describe('Vollständigkeit der geforderten Begriffe', () => {
  it('deckt alle Begriffe der zehn Bereiche in den Lerntexten ab', () => {
    const missing: string[] = [];

    for (const group of CONCEPT_COVERAGE) {
      for (const needle of group.needles) {
        if (!normalizedContent.includes(needle)) {
          missing.push(`${group.area} ${group.label}: ${needle}`);
        }
      }
    }

    expect(missing).toEqual([]);
  });

  it('prüft jeden Bereich der Abdeckungsliste', () => {
    expect(CONCEPT_COVERAGE.map((group) => group.area)).toEqual([...AREA_IDS]);
    expect(CONCEPT_COVERAGE.every((group) => group.needles.length >= 7)).toBe(true);
    expect(CONCEPT_COVERAGE.reduce((sum, group) => sum + group.needles.length, 0)).toBeGreaterThanOrEqual(140);
  });
});
