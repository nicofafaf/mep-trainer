import { describe, expect, it } from 'vitest';
import { TASKS, TASK_BY_ID } from '../data/tasks';
import type { AutoTask, RoundOutcome, Task, TaskAnswer, TopicId } from '../types';
import {
  buildRoundAnalysis,
  buildRoundTaskIds,
  evaluateAnswer,
  nextStepSentence,
  ROUND_SIZE,
  shuffleOrder,
} from './round';

function answerFor(task: Task, correct: boolean): TaskAnswer | null {
  if (task.type === 'mini_case') return null;
  if (task.type === 'order') {
    const value = task.items.map((_, index) => index);
    return { kind: 'order', value: correct ? value : [...value].reverse() };
  }
  if (task.type === 'find_error') {
    const wrong = (task.wrongIndex + 1) % task.steps.length;
    return { kind: 'index', value: correct ? task.wrongIndex : wrong };
  }
  return { kind: 'index', value: correct ? task.correct : (task.correct + 1) % task.options.length };
}

describe('Rundenauswahl', () => {
  it('baut eine Runde mit acht Karten, allen sechs Typen und ohne gleichen Typ hintereinander', () => {
    const ids = buildRoundTaskIds({
      tasks: TASKS,
      topicStates: {},
      date: '2026-12-28',
      focusTopics: ['lastenheft', 'pflichtenheft'],
    });
    expect(ids).toHaveLength(ROUND_SIZE);
    expect(new Set(ids).size).toBe(ROUND_SIZE);
    const types = ids.map((id) => TASK_BY_ID[id].type);
    expect(new Set(types)).toEqual(
      new Set(['choice', 'cloze', 'order', 'find_error', 'what_missing', 'mini_case']),
    );
    for (let index = 1; index < types.length; index += 1) {
      expect(types[index]).not.toBe(types[index - 1]);
    }
    const focusCount = ids.filter((id) =>
      ['lastenheft', 'pflichtenheft'].includes(TASK_BY_ID[id].topic),
    ).length;
    expect(focusCount).toBeGreaterThanOrEqual(4);
    expect(ids).toEqual(
      buildRoundTaskIds({
        tasks: TASKS,
        topicStates: {},
        date: '2026-12-28',
        focusTopics: ['lastenheft', 'pflichtenheft'],
      }),
    );
  });

  it('bleibt über viele Tage gültig und bevorzugt rote Themen', () => {
    let date = '2026-12-28';
    const focus: TopicId[] = ['risiko', 'gantt'];
    for (let day = 0; day < 14; day += 1) {
      const ids = buildRoundTaskIds({ tasks: TASKS, topicStates: {}, date, focusTopics: focus });
      expect(ids).toHaveLength(ROUND_SIZE);
      const types = ids.map((id) => TASK_BY_ID[id].type);
      for (let index = 1; index < types.length; index += 1) {
        expect(types[index]).not.toBe(types[index - 1]);
      }
      const focusCount = ids.filter((id) => focus.includes(TASK_BY_ID[id].topic)).length;
      expect(focusCount).toBeGreaterThanOrEqual(4);
      date = new Date(new Date(`${date}T12:00:00`).getTime() + 86_400_000).toISOString().slice(0, 10);
    }
  });
});

describe('Antwortprüfung und Reihenfolge', () => {
  it('mischt Reihenfolgen deterministisch und nie in der Lösungsreihenfolge', () => {
    const first = shuffleOrder(4, 'order:test');
    const second = shuffleOrder(4, 'order:test');
    expect(first).toEqual(second);
    expect([...first].sort()).toEqual([0, 1, 2, 3]);
    expect(first).not.toEqual([0, 1, 2, 3]);
    expect(shuffleOrder(3, 'order:other')).not.toEqual([0, 1, 2]);
  });

  it('prüft Choice, Lücke, Fehler und Reihenfolge', () => {
    const autoTasks = TASKS.filter((task): task is AutoTask => task.type !== 'mini_case');
    for (const task of autoTasks) {
      const right = answerFor(task, true);
      const wrong = answerFor(task, false);
      expect(right, task.id).not.toBeNull();
      expect(evaluateAnswer(task, right as TaskAnswer), `${task.id} richtig`).toBe(true);
      expect(evaluateAnswer(task, wrong as TaskAnswer), `${task.id} falsch`).toBe(false);
    }
  });
});

describe('Rundenanalyse', () => {
  const outcome = (
    topic: TopicId,
    selfcheck: RoundOutcome['selfcheck'],
    correct: boolean | null,
  ): RoundOutcome => ({ taskId: `${topic}-${Math.random()}`, topic, type: 'choice', correct, selfcheck });

  it('färbt Themen grün, gelb oder rot', () => {
    const analysis = buildRoundAnalysis([
      outcome('lastenheft', 'known', true),
      outcome('pflichtenheft', 'known', false),
      outcome('risiko', 'unknown', false),
      outcome('gantt', 'known', true),
      outcome('gantt', 'unknown', true),
      outcome('abnahme', 'known', null),
    ]);
    expect(analysis).toEqual([
      { topic: 'lastenheft', color: 'green' },
      { topic: 'pflichtenheft', color: 'yellow' },
      { topic: 'gantt', color: 'yellow' },
      { topic: 'risiko', color: 'red' },
      { topic: 'abnahme', color: 'green' },
    ]);
  });

  it('nennt in einem Satz das nächste Thema', () => {
    expect(
      nextStepSentence(
        [
          { topic: 'gantt', color: 'yellow' },
          { topic: 'risiko', color: 'red' },
        ],
        { focus: ['netzplan', 'abnahme'] },
      ),
    ).toBe('Als Nächstes: Risiko wiederholen.');
    expect(nextStepSentence([{ topic: 'gantt', color: 'yellow' }], { focus: ['netzplan'] })).toBe(
      'Als Nächstes: Gantt festigen.',
    );
    expect(nextStepSentence([{ topic: 'gantt', color: 'green' }], { focus: ['netzplan'] })).toBe(
      'Als Nächstes: Netzplan lernen.',
    );
    expect(nextStepSentence([{ topic: 'gantt', color: 'green' }])).toBe(
      'Als Nächstes: Unterlagen für die Abnahme prüfen.',
    );
  });
});
