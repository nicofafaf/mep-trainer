import { TASK_BY_ID } from '../data/tasks';
import { TOPIC_IDS } from '../data/topics';
import type {
  AppState,
  RoundOutcome,
  RoundRecord,
  TaskAnswer,
  TopicId,
  TopicResult,
  TopicState,
} from '../types';

export const STORAGE_KEY = 'mep-lernwerk:v2';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringRecord(value: unknown): value is Record<string, string> {
  return isRecord(value) && Object.values(value).every((entry) => typeof entry === 'string');
}

function isBooleanRecord(value: unknown): value is Record<string, boolean> {
  return isRecord(value) && Object.values(value).every((entry) => typeof entry === 'boolean');
}

function isTopicId(value: unknown): value is TopicId {
  return typeof value === 'string' && (TOPIC_IDS as readonly string[]).includes(value);
}

function isTaskAnswer(value: unknown): value is TaskAnswer {
  if (!isRecord(value)) return false;
  if (value.kind === 'index') return Number.isInteger(value.value);
  if (value.kind === 'order') {
    return Array.isArray(value.value) && value.value.every((entry) => Number.isInteger(entry));
  }
  return false;
}

function isOutcome(value: unknown): value is RoundOutcome {
  if (!isRecord(value)) return false;
  return (
    typeof value.taskId === 'string' &&
    isTopicId(value.topic) &&
    typeof value.type === 'string' &&
    (value.correct === null || typeof value.correct === 'boolean') &&
    (value.selfcheck === 'known' || value.selfcheck === 'unknown')
  );
}

function isTopicResult(value: unknown): value is TopicResult {
  if (!isRecord(value)) return false;
  return (
    isTopicId(value.topic) &&
    (value.color === 'green' || value.color === 'yellow' || value.color === 'red')
  );
}

function isRound(value: unknown): value is RoundRecord {
  if (!isRecord(value)) return false;
  if (
    typeof value.id !== 'string' ||
    typeof value.date !== 'string' ||
    typeof value.startedAt !== 'string' ||
    !Array.isArray(value.taskIds) ||
    value.taskIds.length === 0 ||
    !value.taskIds.every((id) => typeof id === 'string' && Boolean(TASK_BY_ID[id])) ||
    !Number.isInteger(value.index) ||
    typeof value.index !== 'number' ||
    value.index < 0 ||
    value.index > value.taskIds.length ||
    !isRecord(value.answers) ||
    !Object.values(value.answers).every(isTaskAnswer) ||
    !isBooleanRecord(value.correctness) ||
    !isStringRecord(value.drafts) ||
    !isBooleanRecord(value.revealed) ||
    !isRecord(value.outcomes) ||
    !Object.values(value.outcomes).every(isOutcome)
  ) {
    return false;
  }
  if (value.analysis !== undefined && (!Array.isArray(value.analysis) || !value.analysis.every(isTopicResult))) {
    return false;
  }
  return value.completedAt === undefined || typeof value.completedAt === 'string';
}

function isTopicState(value: unknown): value is TopicState {
  if (!isRecord(value)) return false;
  return (
    (value.status === 'green' ||
      value.status === 'yellow' ||
      value.status === 'red' ||
      value.status === 'new') &&
    typeof value.rounds === 'number' &&
    (value.lastDate === undefined || typeof value.lastDate === 'string')
  );
}

function isAppState(value: unknown): value is AppState {
  if (!isRecord(value)) return false;
  if (value.version !== 2 || typeof value.createdAt !== 'string') return false;
  if (
    typeof value.mepWritten !== 'number' ||
    !Number.isInteger(value.mepWritten) ||
    value.mepWritten < 0 ||
    value.mepWritten > 100
  ) {
    return false;
  }
  if (!isRecord(value.topicStates)) return false;
  const topicsValid = Object.entries(value.topicStates).every(
    ([topic, state]) => isTopicId(topic) && isTopicState(state),
  );
  if (!topicsValid) return false;
  if (!Array.isArray(value.rounds) || !value.rounds.every(isRound)) return false;
  return value.activeRoundId === undefined || typeof value.activeRoundId === 'string';
}

/**
 * Reads local state. Returns null for missing or invalid data so the app can start clean.
 * A stale active round pointer is removed.
 */
export function loadState(): AppState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isAppState(parsed)) return null;
    const active = parsed.activeRoundId
      ? parsed.rounds.find((round) => round.id === parsed.activeRoundId)
      : undefined;
    if (!active || active.completedAt) {
      return { ...parsed, activeRoundId: undefined };
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveState(state: AppState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked (for example in private mode). The app still works in memory.
  }
}
