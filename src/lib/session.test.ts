import { describe, expect, it } from 'vitest';
import { TASK_BY_ID } from '../data/tasks';
import { buildPlan } from './plan';
import { nextStepSentence } from './round';
import {
  activeRound,
  createInitialState,
  rateTask,
  resetState,
  revealAnswer,
  startRound,
  submitAnswer,
} from './session';
import type { AppState, AutoTask, Selfcheck, Task, TaskAnswer } from '../types';

function answerFor(task: Task, correct: boolean): TaskAnswer | null {
  if (task.type === 'mini_case') return null;
  const auto = task as AutoTask;
  if (auto.type === 'order') {
    const value = auto.items.map((_, index) => index);
    return { kind: 'order', value: correct ? value : [...value].reverse() };
  }
  if (auto.type === 'find_error') {
    const wrong = (auto.wrongIndex + 1) % auto.steps.length;
    return { kind: 'index', value: correct ? auto.wrongIndex : wrong };
  }
  return {
    kind: 'index',
    value: correct ? auto.correct : (auto.correct + 1) % auto.options.length,
  };
}

interface PlayOptions {
  selfcheck?: (task: Task, index: number) => Selfcheck;
  correct?: (task: Task, index: number) => boolean;
}

/** Plays the whole active round through the real state transitions. */
function playRound(state: AppState, options: PlayOptions = {}): AppState {
  let next = state;
  let guard = 0;
  while (activeRound(next) && guard < 20) {
    guard += 1;
    const round = activeRound(next);
    if (!round) break;
    const taskId = round.taskIds[round.index];
    const task = TASK_BY_ID[taskId];
    const auto = task.type !== 'mini_case';
    if (auto) {
      const answer = answerFor(task, options.correct?.(task, round.index) ?? true);
      next = submitAnswer(next, round.id, taskId, answer as TaskAnswer);
    }
    next = revealAnswer(next, round.id, taskId, auto ? undefined : 'Meine kurze Antwort.');
    const rating = options.selfcheck?.(task, round.index) ?? 'known';
    next = rateTask(next, round.id, taskId, rating, '2026-12-28T12:00:00.000Z');
  }
  return next;
}

describe('Ablauf einer Runde', () => {
  it('startet eine Runde mit acht Karten und speichert sie als aktiv', () => {
    const state = startRound(createInitialState(), '2026-12-28', ['lastenheft', 'pflichtenheft']);
    const round = activeRound(state);
    expect(round).toBeDefined();
    expect(round?.taskIds).toHaveLength(8);
    expect(round?.index).toBe(0);
    expect(state.rounds).toHaveLength(1);
    // Ein zweiter Start ersetzt die laufende Runde nicht.
    expect(startRound(state, '2026-12-28', ['risiko', 'gantt'])).toBe(state);
  });

  it('verlangt Antwort und Antwortanzeige vor dem Selbstcheck', () => {
    let state = startRound(createInitialState(), '2026-12-28', ['lastenheft', 'pflichtenheft']);
    const round = activeRound(state)!;
    const taskId = round.taskIds[0];
    expect(rateTask(state, round.id, taskId, 'known')).toBe(state);
    const task = TASK_BY_ID[taskId];
    const auto = task.type !== 'mini_case';
    const beforeReveal = auto
      ? submitAnswer(state, round.id, taskId, answerFor(task, true) as TaskAnswer)
      : state;
    // Vor dem Öffnen der Antwort ist kein Selbstcheck möglich.
    expect(rateTask(beforeReveal, round.id, taskId, 'known')).toBe(beforeReveal);
    const revealed = revealAnswer(beforeReveal, round.id, taskId, auto ? undefined : 'Antwort');
    expect(revealed).not.toBe(beforeReveal);
    expect(revealAnswer(revealed, round.id, taskId, 'Antwort')).toBe(revealed);
    expect(rateTask(revealed, round.id, taskId, 'unknown')).not.toBe(revealed);
  });

  it('schließt nach acht Bewertungen ab, färbt grün und aktualisiert den Plan', () => {
    let state = startRound(createInitialState(), '2026-12-28', ['lastenheft', 'pflichtenheft']);
    state = playRound(state);
    const round = state.rounds[0];
    expect(activeRound(state)).toBeUndefined();
    expect(round.completedAt).toBe('2026-12-28T12:00:00.000Z');
    expect(round.analysis?.length).toBeGreaterThanOrEqual(2);
    expect(round.analysis?.every((result) => result.color === 'green')).toBe(true);
    for (const result of round.analysis ?? []) {
      expect(state.topicStates[result.topic]?.status).toBe('green');
      expect(state.topicStates[result.topic]?.rounds).toBe(1);
    }
    expect(nextStepSentence(round.analysis ?? [], buildPlan('2026-12-29', state.topicStates)[0])).toMatch(
      /^Als Nächstes: /,
    );
  });

  it('macht bei „Nicht gewusst“ das Thema rot und zieht es im Plan nach vorn', () => {
    let state = startRound(createInitialState(), '2026-12-28', ['lastenheft', 'pflichtenheft']);
    state = playRound(state, {
      selfcheck: () => 'unknown',
      correct: () => false,
    });
    const round = state.rounds[0];
    expect(round.analysis?.every((result) => result.color === 'red')).toBe(true);
    const firstRed = round.analysis?.[0].topic;
    expect(firstRed).toBeDefined();
    expect(state.topicStates[firstRed!]?.status).toBe('red');
    const nextPlan = buildPlan('2026-12-29', state.topicStates);
    expect(nextPlan[0].focus).toContain(firstRed);
  });

  it('wertet „Gewusst“ mit falscher Antwort als gelb', () => {
    let state = startRound(createInitialState(), '2026-12-28', ['lastenheft', 'pflichtenheft']);
    state = playRound(state, {
      selfcheck: () => 'known',
      correct: () => false,
    });
    const analysis = state.rounds[0].analysis ?? [];
    // Mini-Fall hat keine automatische Prüfung und bleibt grün, alle anderen werden gelb.
    expect(analysis.some((result) => result.color === 'yellow')).toBe(true);
    expect(analysis.every((result) => result.color !== 'red')).toBe(true);
  });

  it('setzt alles sauber zurück', () => {
    let state = startRound(createInitialState(), '2026-12-28', ['lastenheft', 'pflichtenheft']);
    state = playRound(state);
    const fresh = resetState();
    expect(fresh.version).toBe(2);
    expect(fresh.rounds).toEqual([]);
    expect(fresh.topicStates).toEqual({});
    expect(fresh.activeRoundId).toBeUndefined();
  });
});
