import { describe, expect, it } from 'vitest';
import { EXAM_DATE, EXAM_PARTS, EXAM_TASKS } from './exam';

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean);

describe('Nicos Prüfung (AP2 vom 25.11.2026)', () => {
  it('hat genau die vier Aufgaben mit 99 Punkten', () => {
    expect(EXAM_DATE).toBe('25.11.2026');
    expect(EXAM_TASKS).toHaveLength(4);
    expect(EXAM_TASKS.map((task) => task.number)).toEqual(['1', '2', '3', '4']);
    expect(EXAM_TASKS.map((task) => task.points)).toEqual([23, 26, 22, 28]);
    expect(EXAM_TASKS.reduce((sum, task) => sum + task.points, 0)).toBe(99);
    for (const task of EXAM_TASKS) {
      expect(task.title.length, task.id).toBeGreaterThan(3);
      expect(task.parts.length, task.id).toBeGreaterThanOrEqual(1);
      const partsPoints = task.parts.reduce((sum, part) => sum + part.points, 0);
      expect(partsPoints, `${task.id} Teilpunkte`).toBe(task.points);
    }
  });

  it('hat zwölf Teilaufgaben mit eindeutigen Kennungen', () => {
    expect(EXAM_PARTS).toHaveLength(12);
    expect(EXAM_PARTS.map((entry) => entry.part.id)).toEqual([
      '1a',
      '1b',
      '1c',
      '2a',
      '2b',
      '3',
      '4a',
      '4ba',
      '4bb',
      '4c',
      '4da',
      '4db',
    ]);
    for (const { part } of EXAM_PARTS) {
      expect(part.label, part.id).toBe(part.id);
      expect(part.points, part.id).toBeGreaterThan(0);
    }
  });

  it('gibt jeder Teilaufgabe den Wortlaut in kurz und eine kurze Frage', () => {
    for (const { part } of EXAM_PARTS) {
      expect(part.short.length, `${part.id} Wortlaut`).toBeGreaterThan(15);
      expect(words(part.short).length, `${part.id} Wortlaut`).toBeLessThanOrEqual(14);
      expect(words(part.question).length, `${part.id} Frage`).toBeLessThanOrEqual(14);
      expect(part.question.endsWith('?'), `${part.id} Fragezeichen`).toBe(true);
    }
  });

  it('hat je Teilaufgabe eine Sprech-Kette mit 4 bis 5 kurzen Punkten', () => {
    for (const { part } of EXAM_PARTS) {
      const { steps } = part;
      expect(steps.length, `${part.id} Punkte`).toBeGreaterThanOrEqual(4);
      expect(steps.length, `${part.id} Punkte`).toBeLessThanOrEqual(5);
      expect(new Set(steps).size, `${part.id} doppelte Punkte`).toBe(steps.length);
      steps.forEach((step, index) => {
        expect(words(step).length, `${part.id}: ${step}`).toBeLessThan(8);
        expect(step.endsWith('.'), `${part.id}: ${step}`).toBe(false);
        if (index === 0) {
          expect(step.startsWith('Erst '), `${part.id}: ${step}`).toBe(true);
        } else if (index === steps.length - 1) {
          expect(step.startsWith('Zum Schluss'), `${part.id}: ${step}`).toBe(true);
        } else {
          expect(step.startsWith('Dann '), `${part.id}: ${step}`).toBe(true);
        }
      });
    }
  });

  it('gibt eine Lösung in kurzen Stichpunkten, die Nico mündlich sagen kann', () => {
    for (const { part } of EXAM_PARTS) {
      const { solution } = part;
      expect(solution.length, `${part.id} Lösung`).toBeGreaterThanOrEqual(2);
      expect(solution.length, `${part.id} Lösung`).toBeLessThanOrEqual(6);
      expect(new Set(solution).size, `${part.id} doppelte Lösung`).toBe(solution.length);
      for (const point of solution) {
        expect(words(point).length, `${part.id}: ${point}`).toBeLessThan(8);
        expect(point.endsWith('.'), `${part.id}: ${point}`).toBe(false);
      }
    }
  });
});
