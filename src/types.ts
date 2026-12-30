export type TopicId =
  | 'lastenheft'
  | 'pflichtenheft'
  | 'anforderungen'
  | 'anforderungsarten'
  | 'usecases'
  | 'projekt'
  | 'projektrollen'
  | 'wasserfall'
  | 'vmodell'
  | 'scrum'
  | 'kanban'
  | 'aufwand'
  | 'netzplan'
  | 'gantt'
  | 'machbarkeit'
  | 'wirtschaftlichkeit'
  | 'roi'
  | 'nutzwertanalyse'
  | 'angebotsvergleich'
  | 'kalkulation'
  | 'risiko'
  | 'qualitaet'
  | 'uml'
  | 'klassendiagramm'
  | 'entwurfsmuster'
  | 'architektur'
  | 'schnittstellen'
  | 'er_modell'
  | 'datenmodell'
  | 'normalisierung'
  | 'testverfahren'
  | 'aequivalenz'
  | 'testplan'
  | 'aenderungsmanagement'
  | 'datenschutz'
  | 'recht'
  | 'dokumentation'
  | 'wartung'
  | 'praesentation'
  | 'abnahme';

export interface Topic {
  id: TopicId;
  title: string;
}

export type TaskType =
  | 'choice'
  | 'cloze'
  | 'order'
  | 'find_error'
  | 'what_missing'
  | 'mini_case';

interface TaskBase {
  id: string;
  topic: TopicId;
  type: TaskType;
  /** One sentence that sets the mini-case. */
  context: string;
  prompt: string;
  /** One short feedback sentence. */
  explanation: string;
  /** Short bullet points, each with at most five words. */
  answerPoints: string[];
}

export interface ChoiceTask extends TaskBase {
  type: 'choice';
  options: string[];
  correct: number;
}

export interface WhatMissingTask extends TaskBase {
  type: 'what_missing';
  options: string[];
  correct: number;
}

export interface ClozeTask extends TaskBase {
  type: 'cloze';
  before: string;
  after: string;
  options: string[];
  correct: number;
}

export interface OrderTask extends TaskBase {
  type: 'order';
  /** Items in the correct order. The UI shuffles them. */
  items: string[];
}

export interface FindErrorTask extends TaskBase {
  type: 'find_error';
  steps: string[];
  wrongIndex: number;
}

export interface MiniCaseTask extends TaskBase {
  type: 'mini_case';
}

export type Task = ChoiceTask | WhatMissingTask | ClozeTask | OrderTask | FindErrorTask | MiniCaseTask;
export type AutoTask = Exclude<Task, MiniCaseTask>;

export type TaskAnswer =
  | { kind: 'index'; value: number }
  | { kind: 'order'; value: number[] };

export type Selfcheck = 'known' | 'unknown';
export type TopicColor = 'green' | 'yellow' | 'red';
export type TopicStatus = TopicColor | 'new';

export interface TopicState {
  status: TopicStatus;
  lastDate?: string;
  rounds: number;
}

export interface RoundOutcome {
  taskId: string;
  topic: TopicId;
  type: TaskType;
  /** null for mini cases, which are checked by the learner. */
  correct: boolean | null;
  selfcheck: Selfcheck;
}

export interface TopicResult {
  topic: TopicId;
  color: TopicColor;
}

export interface RoundRecord {
  id: string;
  date: string;
  startedAt: string;
  taskIds: string[];
  index: number;
  answers: Record<string, TaskAnswer>;
  correctness: Record<string, boolean>;
  drafts: Record<string, string>;
  revealed: Record<string, boolean>;
  outcomes: Record<string, RoundOutcome>;
  analysis?: TopicResult[];
  completedAt?: string;
}

export interface AppState {
  version: 2;
  createdAt: string;
  mepWritten: number;
  topicStates: Partial<Record<TopicId, TopicState>>;
  rounds: RoundRecord[];
  activeRoundId?: string;
}
