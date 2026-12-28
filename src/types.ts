export type AreaId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

/** Leitner box: 0 = heute (neu), 1 = morgen, 2 = 3 Tage, 3 = 7 Tage, 4 = 14 Tage. */
export type Box = 0 | 1 | 2 | 3 | 4;

export type Rating = 'known' | 'almost' | 'unknown';

export type SelfRating = 'fit' | 'partly' | 'not';

export interface Area {
  id: AreaId;
  title: string;
  focus: string;
}

export interface Term {
  id: string;
  area: AreaId;
  title: string;
  definition: string[];
  keyPoints: string[];
}

export interface RecallCard {
  id: string;
  area: AreaId;
  prompt: string;
  answerPoints: string[];
}

export interface Application {
  id: string;
  area: AreaId;
  title: string;
  scenario: string;
  task: string;
  solutionPoints: string[];
  qualityNote: string;
}

export interface Mnemonic {
  id: string;
  area: AreaId;
  prompt: string;
  sample: string;
}

export interface CardProgress {
  cardId: string;
  box: Box;
  /** Local date key (YYYY-MM-DD) on which the card is due next. */
  due: string;
  reviews: number;
  lastRating?: Rating;
  lastReviewed?: string;
}

export interface DayLog {
  date: string;
  termId: string;
  recallCardIds: string[];
  termSeen: boolean;
  recallDrafts: Record<string, string>;
  revealedRecall: Partial<Record<string, boolean>>;
  recallRatings: Partial<Record<string, Rating>>;
  applicationId: string;
  applicationDraft: string;
  applicationRevealed: boolean;
  applicationDone: boolean;
  applicationRating?: SelfRating;
  mnemonicId: string;
  mnemonicDraft: string;
  mnemonicRevealed: boolean;
  completedAt?: string;
}

export interface AppState {
  version: 1;
  createdAt: string;
  mepWritten: number;
  cardProgress: Record<string, CardProgress>;
  logs: Record<string, DayLog>;
}
