export type QuestionType = 'multiple-choice' | 'identification' | 'enumeration';

export type WeekDeckId =
  | 'week-1'
  | 'week-2'
  | 'week-3'
  | 'week-4-5'
  | 'week-6'
  | 'custom';

export type DeckFilterId = 'all' | WeekDeckId;

export interface EnumerationItem {
  label: string;
  aliases?: string[];
}

export interface QuizQuestion {
  id: string;
  deckId: WeekDeckId;
  type: QuestionType;
  prompt: string;
  hint?: string;
  explanation: string;
  choices?: string[];
  correctIndex?: number;
  answers?: string[];
  items?: EnumerationItem[];
  requiredCount?: number;
  isCustom?: boolean;
}

export interface CardProgress {
  status: 'unseen' | 'correct' | 'missed';
  attempts: number;
  lastAnsweredAt?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface DeckMeta {
  id: DeckFilterId;
  shortLabel: string;
  label: string;
}

export interface UserPrefs {
  deckId: DeckFilterId;
  formatFilter: 'all' | QuestionType;
  shuffle: boolean;
}
