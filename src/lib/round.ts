import { TOPIC_IDS, topicTitle } from '../data/topics';
import type {
  AutoTask,
  RoundOutcome,
  Task,
  TaskAnswer,
  TaskType,
  TopicColor,
  TopicId,
  TopicResult,
  TopicState,
} from '../types';

export const ROUND_SIZE = 8;

const BASE_TYPES: TaskType[] = ['choice', 'cloze', 'order', 'find_error', 'what_missing'];
const AUTO_TYPES = [...BASE_TYPES];
const SUCCESS_TYPES: TaskType[] = [...BASE_TYPES, 'mini_case'];

const STATUS_SCORE: Record<TopicState['status'] | 'new', number> = {
  red: 0,
  yellow: 1,
  new: 2,
  green: 3,
};

function hashSeed(text: string): number {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function rotate<T>(list: readonly T[], offset: number): T[] {
  if (list.length === 0) return [];
  const start = ((offset % list.length) + list.length) % list.length;
  return [...list.slice(start), ...list.slice(0, start)];
}

export function isAutoTask(task: Task): task is AutoTask {
  return task.type !== 'mini_case';
}

export function evaluateAnswer(task: AutoTask, answer: TaskAnswer): boolean {
  if (task.type === 'order') {
    return (
      answer.kind === 'order' &&
      answer.value.length === task.items.length &&
      answer.value.every((item, position) => item === position)
    );
  }
  if (answer.kind !== 'index') return false;
  if (task.type === 'find_error') return answer.value === task.wrongIndex;
  return answer.value === task.correct;
}

/** Deterministic shuffle so the same order task always starts the same way. */
export function shuffleOrder(length: number, seedText: string): number[] {
  const order = Array.from({ length }, (_, index) => index);
  let seed = hashSeed(seedText) || 1;
  for (let index = order.length - 1; index > 0; index -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const swap = seed % (index + 1);
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  if (length > 1 && order.every((item, position) => item === position)) {
    order.push(order.shift() as number);
  }
  return order;
}

interface SelectInput {
  tasks: readonly Task[];
  topicStates: Partial<Record<TopicId, TopicState>>;
  date: string;
  focusTopics: readonly TopicId[];
}

/**
 * Builds one round of eight cards:
 * one card of every type, two extra auto cards from today's focus topics, and no type twice in a row.
 */
export function buildRoundTaskIds(input: SelectInput): string[] {
  const { tasks, topicStates, date, focusTopics } = input;
  const used = new Set<string>();

  function pick(type: TaskType, focusOnly: boolean): Task | undefined {
    const candidates = tasks.filter(
      (task) =>
        task.type === type &&
        !used.has(task.id) &&
        (!focusOnly || focusTopics.includes(task.topic)),
    );
    if (candidates.length === 0) return undefined;

    const scored = candidates.map((task) => {
      const focusIndex = focusTopics.indexOf(task.topic);
      const focusScore = focusIndex >= 0 ? focusIndex : focusTopics.length;
      const status = topicStates[task.topic]?.status ?? 'new';
      return { task, score: focusScore * 10 + STATUS_SCORE[status] };
    });
    const best = Math.min(...scored.map((entry) => entry.score));
    const group = scored
      .filter((entry) => entry.score === best)
      .map((entry) => entry.task)
      .sort((left, right) => left.id.localeCompare(right.id));
    const offset = hashSeed(`${date}:${type}:${used.size}`) % group.length;
    return group[offset];
  }

  const picked: Task[] = [];
  function take(type: TaskType, focusOnly: boolean): boolean {
    if (picked.length > 0 && picked[picked.length - 1].type === type) return false;
    const task = pick(type, focusOnly);
    if (!task) return false;
    used.add(task.id);
    picked.push(task);
    return true;
  }

  for (const type of BASE_TYPES) {
    take(type, false);
  }

  // Two extra cards, focused on today's topics, without repeating the previous type.
  const extraTypes = rotate(AUTO_TYPES, hashSeed(`${date}:extra`));
  let extras = 0;
  for (const pass of [true, false]) {
    for (const type of extraTypes) {
      if (extras >= 2) break;
      if (take(type, pass)) extras += 1;
    }
    if (extras >= 2) break;
  }

  take('mini_case', false);

  // Safety net: fill to eight cards without two equal types side by side.
  for (const type of rotate(SUCCESS_TYPES, hashSeed(`${date}:fill`))) {
    while (picked.length < ROUND_SIZE && take(type, false)) {
      // take() updates picked; the while condition stops at eight cards.
    }
  }
  for (const task of tasks) {
    if (picked.length >= ROUND_SIZE) break;
    if (used.has(task.id)) continue;
    if (picked.length > 0 && picked[picked.length - 1].type === task.type) continue;
    used.add(task.id);
    picked.push(task);
  }

  return picked.map((task) => task.id);
}

/** Green: all known and all auto answers correct. Red: all unknown. Else yellow. */
export function buildRoundAnalysis(outcomes: readonly RoundOutcome[]): TopicResult[] {
  const byTopic = new Map<TopicId, RoundOutcome[]>();
  for (const outcome of outcomes) {
    const list = byTopic.get(outcome.topic) ?? [];
    list.push(outcome);
    byTopic.set(outcome.topic, list);
  }

  return TOPIC_IDS.filter((topic) => byTopic.has(topic)).map((topic) => {
    const list = byTopic.get(topic) as RoundOutcome[];
    let color: TopicColor;
    if (list.every((outcome) => outcome.selfcheck === 'unknown')) {
      color = 'red';
    } else if (
      list.every((outcome) => outcome.selfcheck === 'known' && outcome.correct !== false)
    ) {
      color = 'green';
    } else {
      color = 'yellow';
    }
    return { topic, color };
  });
}

/** One sentence: what is next after this round. */
export function nextStepSentence(
  analysis: readonly TopicResult[],
  nextPlanDay?: { focus: readonly TopicId[] },
): string {
  const red = analysis.find((result) => result.color === 'red');
  if (red) return `Als Nächstes: ${topicTitle(red.topic)} wiederholen.`;
  const yellow = analysis.find((result) => result.color === 'yellow');
  if (yellow) return `Als Nächstes: ${topicTitle(yellow.topic)} festigen.`;
  if (nextPlanDay?.focus[0]) {
    return `Als Nächstes: ${topicTitle(nextPlanDay.focus[0])} lernen.`;
  }
  return 'Als Nächstes: Unterlagen für die Abnahme prüfen.';
}
