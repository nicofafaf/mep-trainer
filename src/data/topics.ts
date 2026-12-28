import type { Topic, TopicId } from '../types';

export const TOPIC_IDS: readonly TopicId[] = [
  'lastenheft',
  'pflichtenheft',
  'anforderungen',
  'aufwand',
  'netzplan',
  'gantt',
  'machbarkeit',
  'wirtschaftlichkeit',
  'risiko',
  'entwurfsmuster',
  'datenmodell',
  'testplan',
  'abnahme',
];

export const TOPICS: Topic[] = [
  { id: 'lastenheft', title: 'Lastenheft' },
  { id: 'pflichtenheft', title: 'Pflichtenheft' },
  { id: 'anforderungen', title: 'Anforderungen' },
  { id: 'aufwand', title: 'Aufwandsschätzung' },
  { id: 'netzplan', title: 'Netzplan' },
  { id: 'gantt', title: 'Gantt' },
  { id: 'machbarkeit', title: 'Machbarkeit' },
  { id: 'wirtschaftlichkeit', title: 'Wirtschaftlichkeit' },
  { id: 'risiko', title: 'Risiko' },
  { id: 'entwurfsmuster', title: 'Entwurfsmuster' },
  { id: 'datenmodell', title: 'Datenmodell' },
  { id: 'testplan', title: 'Testplan' },
  { id: 'abnahme', title: 'Abnahme' },
];

export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((topic) => [topic.id, topic])) as Record<
  TopicId,
  Topic
>;

export function topicTitle(topicId: TopicId): string {
  return TOPIC_BY_ID[topicId].title;
}
