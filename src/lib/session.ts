import { TASK_BY_ID, TASKS } from '../data/tasks';
import type {
  AppState,
  RoundOutcome,
  RoundRecord,
  Selfcheck,
  TaskAnswer,
  TopicId,
} from '../types';
import { DEFAULT_WRITTEN_POINTS } from './mep';
import { buildRoundAnalysis, buildRoundTaskIds, evaluateAnswer, isAutoTask } from './round';

export function createInitialState(): AppState {
  return {
    version: 2,
    createdAt: new Date().toISOString(),
    mepWritten: DEFAULT_WRITTEN_POINTS,
    topicStates: {},
    rounds: [],
  };
}

export function resetState(): AppState {
  return createInitialState();
}

export function activeRound(state: AppState): RoundRecord | undefined {
  if (!state.activeRoundId) return undefined;
  const round = state.rounds.find((entry) => entry.id === state.activeRoundId);
  return round && !round.completedAt ? round : undefined;
}

function replaceRound(state: AppState, roundId: string, next: RoundRecord): AppState {
  return {
    ...state,
    rounds: state.rounds.map((round) => (round.id === roundId ? next : round)),
  };
}

/** Starts a new round and makes it active. An unfinished round is never replaced. */
export function startRound(state: AppState, date: string, focusTopics: readonly TopicId[]): AppState {
  if (activeRound(state)) return state;

  const taskIds = buildRoundTaskIds({
    tasks: TASKS,
    topicStates: state.topicStates,
    date,
    focusTopics,
  });
  if (taskIds.length === 0) return state;

  const round: RoundRecord = {
    id: `round-${date}-${state.rounds.length + 1}`,
    date,
    startedAt: new Date().toISOString(),
    taskIds,
    index: 0,
    answers: {},
    correctness: {},
    drafts: {},
    revealed: {},
    outcomes: {},
  };

  return {
    ...state,
    rounds: [...state.rounds, round],
    activeRoundId: round.id,
  };
}

function editableRound(state: AppState, roundId: string): RoundRecord | undefined {
  if (state.activeRoundId !== roundId) return undefined;
  const round = state.rounds.find((entry) => entry.id === roundId);
  if (!round || round.completedAt) return undefined;
  if (round.taskIds[round.index] === undefined) return undefined;
  return round;
}

/** Stores an answer for an auto-checked card. The card is checked immediately. */
export function submitAnswer(
  state: AppState,
  roundId: string,
  taskId: string,
  answer: TaskAnswer,
): AppState {
  const round = editableRound(state, roundId);
  if (!round || round.taskIds[round.index] !== taskId) return state;
  if (round.answers[taskId]) return state;
  const task = TASK_BY_ID[taskId];
  if (!task || !isAutoTask(task)) return state;
  if (answer.kind === 'index') {
    if (task.type === 'order') return state;
    const count = task.type === 'find_error' ? task.steps.length : task.options.length;
    if (!Number.isInteger(answer.value) || answer.value < 0 || answer.value >= count) return state;
  } else {
    if (task.type !== 'order') return state;
    if (
      answer.value.length !== task.items.length ||
      new Set(answer.value).size !== answer.value.length
    ) {
      return state;
    }
  }

  return replaceRound(state, roundId, {
    ...round,
    answers: { ...round.answers, [taskId]: answer },
    correctness: { ...round.correctness, [taskId]: evaluateAnswer(task, answer) },
  });
}

/** Reveals the short answer. Mini cases also store the typed draft. */
export function revealAnswer(
  state: AppState,
  roundId: string,
  taskId: string,
  draft?: string,
): AppState {
  const round = editableRound(state, roundId);
  if (!round || round.taskIds[round.index] !== taskId) return state;
  if (round.revealed[taskId]) return state;
  const task = TASK_BY_ID[taskId];
  if (!task) return state;

  if (task.type === 'mini_case') {
    const cleanDraft = (draft ?? '').trim();
    if (!cleanDraft) return state;
    return replaceRound(state, roundId, {
      ...round,
      drafts: { ...round.drafts, [taskId]: cleanDraft },
      revealed: { ...round.revealed, [taskId]: true },
    });
  }

  if (!round.answers[taskId]) return state;
  return replaceRound(state, roundId, {
    ...round,
    revealed: { ...round.revealed, [taskId]: true },
  });
}

/**
 * Stores the self-check. On the last card the round is completed:
 * analysis is built and topic states (red/yellow/green) are updated for the plan.
 */
export function rateTask(
  state: AppState,
  roundId: string,
  taskId: string,
  selfcheck: Selfcheck,
  now: string = new Date().toISOString(),
): AppState {
  const round = editableRound(state, roundId);
  if (!round || round.taskIds[round.index] !== taskId) return state;
  if (!round.revealed[taskId] || round.outcomes[taskId]) return state;

  const task = TASK_BY_ID[taskId];
  if (!task) return state;

  const outcome: RoundOutcome = {
    taskId,
    topic: task.topic,
    type: task.type,
    correct: isAutoTask(task) ? Boolean(round.correctness[taskId]) : null,
    selfcheck,
  };
  const outcomes = { ...round.outcomes, [taskId]: outcome };
  const isLast = round.index >= round.taskIds.length - 1;

  if (!isLast) {
    return replaceRound(state, roundId, { ...round, outcomes, index: round.index + 1 });
  }

  const orderedOutcomes = round.taskIds
    .map((id) => outcomes[id])
    .filter((entry): entry is RoundOutcome => Boolean(entry));
  const analysis = buildRoundAnalysis(orderedOutcomes);
  const topicStates = { ...state.topicStates };
  for (const result of analysis) {
    topicStates[result.topic] = {
      status: result.color,
      lastDate: round.date,
      rounds: (topicStates[result.topic]?.rounds ?? 0) + 1,
    };
  }

  return {
    ...state,
    topicStates,
    activeRoundId: undefined,
    rounds: state.rounds.map((entry) =>
      entry.id === roundId
        ? { ...entry, outcomes, analysis, completedAt: now }
        : entry,
    ),
  };
}

export function setMepWritten(state: AppState, points: number): AppState {
  if (!Number.isInteger(points) || points < 0 || points > 100) return state;
  return { ...state, mepWritten: points };
}

export function completedRounds(state: AppState): RoundRecord[] {
  return state.rounds.filter((round) => Boolean(round.completedAt));
}

export function latestCompletedRound(state: AppState): RoundRecord | undefined {
  for (let index = state.rounds.length - 1; index >= 0; index -= 1) {
    if (state.rounds[index].completedAt) return state.rounds[index];
  }
  return undefined;
}
