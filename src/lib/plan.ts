import { TOPIC_IDS, topicTitle } from '../data/topics';
import type { TopicId, TopicState, TopicStatus } from '../types';
import { addDays } from './dates';

/** Abnahme des Prüfungsprojekts. Der Plan endet an diesem Tag. */
export const PLAN_END = '2027-01-07';
export const PLAN_MINUTES = '15–20 Min';
/** Vier Ketten je Tag, damit alle 40 Themen bis zum 07.01. einmal drankommen. */
export const TOPICS_PER_DAY = 4;

export interface PlanDay {
  date: string;
  focus: TopicId[];
  minutes: string;
  isToday: boolean;
  isFinal: boolean;
}

const STATUS_RANK: Record<TopicStatus, number> = {
  red: 0,
  yellow: 1,
  new: 2,
  green: 3,
};

export const STATUS_LABEL: Record<TopicStatus, string> = {
  red: 'Rot',
  yellow: 'Gelb',
  new: 'Neu',
  green: 'Grün',
};

/** Red first, then yellow, new and green. */
export function orderedTopics(topicStates: Partial<Record<TopicId, TopicState>>): TopicId[] {
  return [...TOPIC_IDS].sort((left, right) => {
    const a = topicStates[left];
    const b = topicStates[right];
    const rank = STATUS_RANK[a?.status ?? 'new'] - STATUS_RANK[b?.status ?? 'new'];
    if (rank !== 0) return rank;
    const date = (a?.lastDate ?? '').localeCompare(b?.lastDate ?? '');
    if (date !== 0) return date;
    return TOPIC_IDS.indexOf(left) - TOPIC_IDS.indexOf(right);
  });
}

/**
 * Daily plan from `now` through 07.01.2027. Each day has four focus topics, about 15–20 minutes.
 * Red topics move to the front automatically. The final day always includes the Abnahme.
 */
export function buildPlan(
  now: string,
  topicStates: Partial<Record<TopicId, TopicState>>,
): PlanDay[] {
  if (now > PLAN_END) return [];

  const dates: string[] = [];
  for (let cursor = now; cursor <= PLAN_END; cursor = addDays(cursor, 1)) {
    dates.push(cursor);
  }

  const ordered = orderedTopics(topicStates);
  const abnahmeIsRed = topicStates.abnahme?.status === 'red';
  // A red Abnahme stays in the normal queue, so it can come earlier than 07.01.
  const queue = abnahmeIsRed ? ordered : ordered.filter((topic) => topic !== 'abnahme');
  const nextTopic = (): TopicId => {
    const topic = queue.shift() as TopicId;
    queue.push(topic);
    return topic;
  };

  return dates.map((date) => {
    const isFinal = date === PLAN_END;
    let focus: TopicId[];

    const picks: TopicId[] = [];
    while (picks.length < TOPICS_PER_DAY) {
      const topic = nextTopic();
      if (!picks.includes(topic)) picks.push(topic);
    }
    focus = isFinal ? ['abnahme', ...picks.filter((topic) => topic !== 'abnahme').slice(0, TOPICS_PER_DAY - 1)] : picks;

    return {
      date,
      focus,
      minutes: PLAN_MINUTES,
      isToday: date === now,
      isFinal,
    };
  });
}

/** Topics for today's round. Falls back to the weakest topics after the plan end. */
export function focusTopicsFor(
  plan: readonly PlanDay[],
  topicStates: Partial<Record<TopicId, TopicState>>,
): TopicId[] {
  if (plan[0]) return plan[0].focus;
  return orderedTopics(topicStates).slice(0, TOPICS_PER_DAY);
}

export function planDayLabel(day: PlanDay): string {
  return `${day.focus.map(topicTitle).join(' und ')} · ${day.minutes}`;
}
