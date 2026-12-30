import { describe, expect, it } from 'vitest';
import { TASKS, TASK_TYPE_LABEL } from './tasks';
import { TOPIC_IDS } from './topics';
import type { AutoTask } from '../types';

const AUTO_TYPES = ['choice', 'cloze', 'order', 'find_error', 'what_missing'] as const;
const TYPES = [...AUTO_TYPES, 'mini_case'] as const;
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean);

function sentences(text: string): number {
  return text.split(/[.!?]+(?:\s+|$)/).filter((part) => part.trim().length > 0).length;
}

function optionList(task: AutoTask): string[] {
  if (task.type === 'find_error') return task.steps;
  if (task.type === 'order') return task.items;
  return task.options;
}

describe('Aufgabeninhalt', () => {
  it('hat 134 Aufgaben und deckt alle 40 Themen mit je einem Mini-Fall ab', () => {
    expect(TASKS).toHaveLength(134);
    expect(TOPIC_IDS).toHaveLength(40);
    for (const topic of TOPIC_IDS) {
      const mini = TASKS.filter((task) => task.topic === topic && task.type === 'mini_case');
      expect(mini, topic).toHaveLength(1);
    }
  });

  it('gibt jedem Thema zwei bis vier Auto-Aufgaben mit verschiedenen Typen', () => {
    for (const topic of TOPIC_IDS) {
      const auto = TASKS.filter((task) => task.topic === topic && task.type !== 'mini_case');
      expect(auto.length, `${topic} Auto-Aufgaben`).toBeGreaterThanOrEqual(2);
      expect(auto.length, `${topic} Auto-Aufgaben`).toBeLessThanOrEqual(4);
      const types = auto.map((task) => task.type);
      expect(new Set(types).size, `${topic} gleiche Typen`).toBe(types.length);
    }
  });

  it('verteilt die Auto-Typen gleichmäßig: 18 bis 19 je Typ und 40 Mini-Fälle', () => {
    for (const type of TYPES) {
      const count = TASKS.filter((task) => task.type === type).length;
      if (type === 'mini_case') {
        expect(count, type).toBe(TOPIC_IDS.length);
      } else {
        expect(count, type).toBeGreaterThanOrEqual(18);
        expect(count, type).toBeLessThanOrEqual(19);
      }
      expect(TASK_TYPE_LABEL[type].length).toBeGreaterThan(2);
    }
  });

  it('hat eindeutige IDs und bezieht sich nur auf bekannte Themen', () => {
    const ids = TASKS.map((task) => task.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const task of TASKS) {
      expect(TOPIC_IDS, task.id).toContain(task.topic);
    }
  });

  it('hält jeden Text kurz: ein Satz Kontext, knappe Frage, knappe Begründung, unter acht Wörter je Punkt', () => {
    for (const task of TASKS) {
      expect(words(task.context).length, `${task.id} Kontext`).toBeLessThanOrEqual(18);
      expect(task.context.length, `${task.id} Kontextlänge`).toBeLessThanOrEqual(120);
      expect(sentences(task.context), `${task.id} Kontextsätze`).toBe(1);

      expect(words(task.prompt).length, `${task.id} Frage`).toBeLessThanOrEqual(14);
      expect(task.prompt.length, `${task.id} Fragenlänge`).toBeLessThanOrEqual(75);
      expect(task.prompt.endsWith('?'), `${task.id} Fragezeichen`).toBe(true);
      expect(sentences(task.prompt), `${task.id} Fragesätze`).toBe(1);

      expect(words(task.explanation).length, `${task.id} Feedback`).toBeLessThanOrEqual(20);
      expect(task.explanation.length, `${task.id} Feedbacklänge`).toBeLessThanOrEqual(140);
      expect(task.explanation.length, `${task.id} Feedbacklänge minimal`).toBeGreaterThanOrEqual(60);
      expect(sentences(task.explanation), `${task.id} Feedbacksätze`).toBeLessThanOrEqual(2);

      expect(task.answerPoints.length, `${task.id} Antwortpunkte`).toBeGreaterThanOrEqual(2);
      expect(task.answerPoints.length, `${task.id} Antwortpunkte`).toBeLessThanOrEqual(5);
      for (const point of task.answerPoints) {
        expect(words(point).length, `${task.id}: ${point}`).toBeLessThan(8);
      }
    }
  });

  it('gibt jedem Auto-Typ genau vier plausible Antworten, Reihenfolgen oder Fehlerstellen', () => {
    const giveaway =
      /\b(nur|nie|niemals|immer|jedes Mal|ausschließlich|sofort|Kaffeeliste|Firmenlogo|Bürozeiten|Firmenname|niemand)\b/i;

    for (const task of TASKS) {
      if (task.type === 'mini_case') continue;
      const auto = task as AutoTask;
      const options = optionList(auto);
      if (auto.type === 'order') {
        // Sortieraufgaben sind Ketten mit 4 bis 5 Punkten.
        expect(options.length, auto.id).toBeGreaterThanOrEqual(4);
        expect(options.length, auto.id).toBeLessThanOrEqual(5);
        expect(new Set(options).size, auto.id).toBe(options.length);
      } else {
        expect(options, auto.id).toHaveLength(4);
        expect(new Set(options).size, auto.id).toBe(4);
      }
      expect(auto.answerPoints, auto.id).toEqual(
        auto.type === 'order' ? auto.items : auto.answerPoints,
      );
      for (const option of options) {
        expect(giveaway.test(option), `${auto.id} Wegwerf-Option: ${option}`).toBe(false);
      }

      if (auto.type === 'order') {
        expect(auto.answerPoints, auto.id).toEqual(auto.items);
        continue;
      }

      const correct = auto.type === 'find_error' ? auto.wrongIndex : auto.correct;
      expect(Number.isInteger(correct), auto.id).toBe(true);
      expect(correct, auto.id).toBeGreaterThanOrEqual(0);
      expect(correct, auto.id).toBeLessThan(4);

      if (auto.type === 'cloze') {
        expect(auto.before.endsWith(' '), auto.id).toBe(true);
        expect(auto.after.trim().length, auto.id).toBeGreaterThan(0);
      }

      if (auto.type !== 'find_error') {
        const lengths = auto.options.map((option) => option.length);
        const shortest = Math.min(...lengths);
        const longest = Math.max(...lengths);
        // Technische Begriffe wie „Template Method“ dürfen kurz sein; lange Optionen bleiben trotzdem nah beieinander.
        if (longest > 20) {
          expect(longest / shortest, `${auto.id} Längenunterschied`).toBeLessThanOrEqual(2);
        }
      }
    }
  });

  it('verrät die Lösung nicht durch die Länge oder eine feste Position', () => {
    const optionTasks = TASKS.filter(
      (task): task is Extract<AutoTask, { type: 'choice' | 'cloze' | 'what_missing' }> =>
        task.type === 'choice' || task.type === 'cloze' || task.type === 'what_missing',
    );
    let strictLongestCorrect = 0;
    let strictShortestCorrect = 0;
    for (const task of optionTasks) {
      const lengths = task.options.map((option) => option.length);
      const correctLength = lengths[task.correct];
      const longest = Math.max(...lengths);
      const shortest = Math.min(...lengths);
      if (correctLength === longest && lengths.filter((length) => length === longest).length === 1) {
        strictLongestCorrect += 1;
      }
      if (
        correctLength === shortest &&
        lengths.filter((length) => length === shortest).length === 1
      ) {
        strictShortestCorrect += 1;
      }
    }
    const optionLimit = Math.ceil(optionTasks.length * 0.25);
    expect(strictLongestCorrect, 'richtige Antwort selten auffällig am längsten').toBeLessThanOrEqual(
      optionLimit,
    );
    expect(strictShortestCorrect, 'richtige Antwort selten auffällig am kürzesten').toBeLessThanOrEqual(
      optionLimit,
    );

    const positionTypes = ['choice', 'cloze', 'what_missing', 'find_error'] as const;
    for (const type of positionTypes) {
      const counts = [0, 0, 0, 0];
      for (const task of TASKS) {
        if (task.type !== type) continue;
        const index = task.type === 'find_error' ? task.wrongIndex : task.correct;
        counts[index as 0 | 1 | 2 | 3] += 1;
      }
      expect(counts.every((count) => count >= 1), `${type}: alle vier Positionen`).toBe(true);
      expect(Math.max(...counts), `${type}: keine feste Position`).toBeLessThanOrEqual(
        Math.ceil(counts.reduce((sum, count) => sum + count, 0) / 3),
      );
    }
  });

  it('spielt in Nicos Projekt: HausBoard, Electric Sphere, 80 h oder 07.01.', () => {
    const projectTerms = /HausBoard|Electric Sphere|80 h|80 Stunden|07\.01/;
    for (const task of TASKS) {
      expect(projectTerms.test(task.context), task.id).toBe(true);
    }
  });
});
