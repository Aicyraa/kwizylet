import type { CardProgress, QuizQuestion, UserPrefs } from '../types/quiz';

const KEYS = {
  progress: 'pembeds_progress_v1',
  customCards: 'pembeds_custom_cards_v1',
  prefs: 'pembeds_prefs_v1',
} as const;

function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / private-mode errors
  }
}

export function loadProgress(): Record<string, CardProgress> {
  const raw = safeGetItem(KEYS.progress);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, CardProgress>) : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress: Record<string, CardProgress>): void {
  safeSetItem(KEYS.progress, JSON.stringify(progress));
}

export function loadCustomCards(): QuizQuestion[] {
  const raw = safeGetItem(KEYS.customCards);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuizQuestion[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomCards(cards: QuizQuestion[]): void {
  safeSetItem(KEYS.customCards, JSON.stringify(cards));
}

const DEFAULT_PREFS: UserPrefs = {
  subjectId: 'pembeds',
  deckId: 'all',
  formatFilter: 'all',
  shuffle: false,
  soundEnabled: true,
};

export function loadPrefs(): UserPrefs {
  const raw = safeGetItem(KEYS.prefs);
  if (!raw) return DEFAULT_PREFS;
  try {
    const parsed = JSON.parse(raw) as Partial<UserPrefs>;
    return {
      subjectId: parsed.subjectId ?? DEFAULT_PREFS.subjectId,
      deckId: parsed.deckId ?? DEFAULT_PREFS.deckId,
      formatFilter: parsed.formatFilter ?? DEFAULT_PREFS.formatFilter,
      shuffle: typeof parsed.shuffle === 'boolean' ? parsed.shuffle : DEFAULT_PREFS.shuffle,
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean'
          ? parsed.soundEnabled
          : DEFAULT_PREFS.soundEnabled,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs: UserPrefs): void {
  safeSetItem(KEYS.prefs, JSON.stringify(prefs));
}
