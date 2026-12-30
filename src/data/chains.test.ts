import { describe, expect, it } from 'vitest';
import { CHAINS, CHAIN_BY_TOPIC } from './chains';
import { TASKS } from './tasks';
import { TOPIC_IDS } from './topics';

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean);

describe('Ketten für die mündliche Prüfung', () => {
  it('gibt jedem Thema genau eine Kette in der Themenreihenfolge', () => {
    expect(CHAINS).toHaveLength(TOPIC_IDS.length);
    expect(CHAINS.length).toBeGreaterThanOrEqual(35);
    expect(CHAINS.length).toBeLessThanOrEqual(45);
    expect(CHAINS.map((chain) => chain.topic)).toEqual([...TOPIC_IDS]);
    for (const topic of TOPIC_IDS) {
      expect(CHAIN_BY_TOPIC[topic], topic).toBeDefined();
    }
  });

  it('hat je Kette eine Frage und 4 bis 5 kurze Stichpunkte im Sprechton', () => {
    for (const chain of CHAINS) {
      expect(chain.question.endsWith('?'), `${chain.topic} Fragezeichen`).toBe(true);
      expect(words(chain.question).length, `${chain.topic} Frage`).toBeLessThanOrEqual(14);
      expect(chain.steps.length, `${chain.topic} Punkte`).toBeGreaterThanOrEqual(4);
      expect(chain.steps.length, `${chain.topic} Punkte`).toBeLessThanOrEqual(5);
      expect(new Set(chain.steps).size, `${chain.topic} doppelte Punkte`).toBe(chain.steps.length);

      chain.steps.forEach((step, index) => {
        expect(words(step).length, `${chain.topic}: ${step}`).toBeLessThan(8);
        expect(step.endsWith('.'), `${chain.topic}: ${step}`).toBe(false);
        if (index === 0) {
          expect(step.startsWith('Erst '), `${chain.topic}: ${step}`).toBe(true);
        } else if (index === chain.steps.length - 1) {
          expect(step.startsWith('Zum Schluss'), `${chain.topic}: ${step}`).toBe(true);
        } else {
          expect(step.startsWith('Dann '), `${chain.topic}: ${step}`).toBe(true);
        }
      });
    }
  });

  it('nutzt für Sortieraufgaben dieselben kurzen Stichpunkte wie die Kette', () => {
    const orderTasks = TASKS.filter((task) => task.type === 'order');
    expect(orderTasks.length).toBeGreaterThanOrEqual(13);
    for (const task of orderTasks) {
      expect(task.items, task.id).toEqual(CHAIN_BY_TOPIC[task.topic].steps);
      expect(task.answerPoints, task.id).toEqual(task.items);
    }
  });
});
