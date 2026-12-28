import { describe, expect, it } from 'vitest';
import { TASKS, TASK_TYPE_LABEL } from './tasks';
import { TOPIC_IDS } from './topics';
import type { AutoTask } from '../types';

const TYPES = ['choice', 'cloze', 'order', 'find_error', 'what_missing', 'mini_case'] as const;
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean);

function sentences(text: string): number {
  return text.split(/[.!?]+(?:\s+|$)/).filter((part) => part.trim().length > 0).length;
}

describe('Aufgabeninhalt', () => {
  it('deckt alle 13 Themen mit je einem Mini-Fall ab', () => {
    for (const topic of TOPIC_IDS) {
      const mini = TASKS.filter((task) => task.topic === topic && task.type === 'mini_case');
      expect(mini, topic).toHaveLength(1);
    }
  });

  it('hat mindestens sieben Aufgaben pro Aufgabentyp und alle sechs Typen', () => {
    for (const type of TYPES) {
      const count = TASKS.filter((task) => task.type === type).length;
      expect(count, type).toBeGreaterThanOrEqual(7);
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

  it('hält jeden Text kurz: ein Satz Kontext, ein Satz Feedback, höchstens fünf Wörter je Punkt', () => {
    for (const task of TASKS) {
      expect(words(task.context).length, `${task.id} Kontext`).toBeLessThanOrEqual(22);
      expect(task.context.length, `${task.id} Kontextlänge`).toBeLessThanOrEqual(67);
      expect(sentences(task.context), `${task.id} Kontextsätze`).toBe(1);
      expect(words(task.prompt).length, `${task.id} Frage`).toBeLessThanOrEqual(14);
      expect(words(task.explanation).length, `${task.id} Feedback`).toBeLessThanOrEqual(16);
      expect(task.explanation.length, `${task.id} Feedbacklänge`).toBeLessThanOrEqual(54);
      expect(sentences(task.explanation), `${task.id} Feedbacksätze`).toBe(1);
      expect(task.answerPoints.length, `${task.id} Antwortpunkte`).toBeGreaterThanOrEqual(2);
      expect(task.answerPoints.length, `${task.id} Antwortpunkte`).toBeLessThanOrEqual(4);
      for (const point of task.answerPoints) {
        expect(words(point).length, `${task.id}: ${point}`).toBeLessThanOrEqual(5);
      }
    }
  });

  it('hat gültige Optionen, Reihenfolgen und Fehlerstellen', () => {
    for (const task of TASKS) {
      if (task.type === 'mini_case') continue;
      const auto = task as AutoTask;
      if (auto.type === 'order') {
        expect(auto.items.length, auto.id).toBeGreaterThanOrEqual(3);
        expect(auto.items.length, auto.id).toBeLessThanOrEqual(4);
        expect(new Set(auto.items).size, auto.id).toBe(auto.items.length);
        expect(auto.answerPoints, auto.id).toEqual(auto.items);
        continue;
      }
      const options = auto.type === 'find_error' ? auto.steps : auto.options;
      const correct = auto.type === 'find_error' ? auto.wrongIndex : auto.correct;
      expect(options.length, auto.id).toBeGreaterThanOrEqual(3);
      expect(options.length, auto.id).toBeLessThanOrEqual(4);
      expect(new Set(options).size, auto.id).toBe(options.length);
      expect(correct, auto.id).toBeGreaterThanOrEqual(0);
      expect(correct, auto.id).toBeLessThan(options.length);
      if (auto.type === 'cloze') {
        expect(auto.before.endsWith(' '), auto.id).toBe(true);
        expect(auto.after.trim().length, auto.id).toBeGreaterThan(0);
      }
    }
  });

  it('spielt in Nicos Projekt: HausBoard, Electric Sphere, 80 h oder 07.01.', () => {
    const projectTerms = /HausBoard|Electric Sphere|80 h|07\.01/;
    for (const task of TASKS) {
      expect(projectTerms.test(task.context), task.id).toBe(true);
    }
  });
});
