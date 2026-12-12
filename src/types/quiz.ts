export type QuestionType = 'multiple-choice' | 'identification' | 'enumeration';

export type DeckId = string;
export type WeekDeckId = DeckId;

export type DeckFilterId = 'all' | DeckId;

export interface EnumerationItem {
  label: string;
  aliases?: string[];
}

export interface QuizQuestion {
  id: string;
  subjectId?: string;
  deckId: DeckId;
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

export interface SubjectMeta {
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  decks: DeckMeta[];
  questions: QuizQuestion[];
}

export interface UserPrefs {
  subjectId: string;
  deckId: DeckFilterId;
  formatFilter: 'all' | QuestionType;
  shuffle: boolean;
  soundEnabled?: boolean;
}
