import type { EnumerationItem } from '../types/quiz';

export function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[Ωω]/g, ' ohm ')
    .replace(/\bohms\b/g, 'ohm')
    .replace(/č/g, 'c')
    .replace(/~/g, ' ')
    .replace(/[()[\]{}.,!?;:'"`/\\_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^(a|an|the)\s+/i, '')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) {
    prev[j] = j;
  }

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) {
      prev[j] = curr[j];
    }
  }

  return prev[b.length];
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isFuzzyMatch(userRaw: string, targetRaw: string): boolean {
  const user = normalizeAnswer(userRaw);
  const target = normalizeAnswer(targetRaw);

  if (!user || !target) return false;
  if (user === target) return true;

  // Allow compact spacing differences like "220ohms" vs "220 ohm" or "hc sr04" vs "hcsr04"
  const compactUser = user.replace(/\s+/g, '');
  const compactTarget = target.replace(/\s+/g, '');
  if (compactUser === compactTarget) return true;

  const maxLen = Math.max(user.length, target.length);

  // Short answers (<= 4 chars) require exact normalized match so pins/acronyms like 5 vs 6 or RX vs TX stay strict
  if (target.length <= 4) {
    // Still allow whole-word inclusion if user wrote e.g. "pin 3" or "rx led"
    if (target.length >= 2) {
      const wordPattern = new RegExp(`(?:^|\\s)${escapeRegex(target)}(?:$|\\s)`);
      if (wordPattern.test(user)) return true;
    }
    return false;
  }

  // Whole-word phrase inclusion for >= 4 char targets (e.g., "harvard architecture" matches "harvard")
  const phrasePattern = new RegExp(`(?:^|\\s)${escapeRegex(target)}(?:$|\\s)`);
  if (phrasePattern.test(user)) return true;

  // Typo tolerance scaled by length
  const dist = levenshtein(user, target);
  if (target.length <= 7 && maxLen <= 8) {
    return dist <= 1;
  }
  if (target.length >= 8) {
    return dist <= 2;
  }

  return false;
}

export interface IdentificationGradeResult {
  isCorrect: boolean;
  matched?: string;
}

export function gradeIdentification(
  input: string,
  acceptedAnswers: string[]
): IdentificationGradeResult {
  if (!input.trim()) {
    return { isCorrect: false };
  }

  for (const candidate of acceptedAnswers) {
    if (isFuzzyMatch(input, candidate)) {
      return { isCorrect: true, matched: candidate };
    }
  }

  return { isCorrect: false };
}

export type BoxMatchStatus = 'empty' | 'matched' | 'partial' | 'unmatched';

export interface EnumerationGradeResult {
  isCorrect: boolean;
  matchedCount: number;
  requiredCount: number;
  matchedItemIndices: number[];
  missedItemIndices: number[];
  inputMatches: Array<{ value: string; matchedIndex: number | null }>;
  boxMatches: BoxMatchStatus[];
}

export function expandEnumerationInputs(inputs: string[]): string[] {
  const expanded: string[] = [];
  for (const raw of inputs) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (/[,;\n]/.test(trimmed)) {
      for (const part of trimmed.split(/[,;\n]+/)) {
        const clean = part.trim();
        if (clean) expanded.push(clean);
      }
    } else {
      expanded.push(trimmed);
    }
  }
  return expanded;
}

export function gradeEnumeration(
  inputs: string[],
  items: EnumerationItem[],
  requiredCount?: number
): EnumerationGradeResult {
  const targetCount = requiredCount ?? items.length;
  const usedItemIndices = new Set<number>();
  const inputMatches: Array<{ value: string; matchedIndex: number | null }> = [];
  const boxMatches: BoxMatchStatus[] = [];

  for (const raw of inputs) {
    const tokens = raw
      .split(/[,;\n]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    if (tokens.length === 0) {
      boxMatches.push('empty');
      continue;
    }

    let boxMatchedTokens = 0;

    for (const value of tokens) {
      let matchedIndex: number | null = null;

      for (let i = 0; i < items.length; i++) {
        if (usedItemIndices.has(i)) continue;
        const item = items[i];
        const candidates = [item.label, ...(item.aliases ?? [])];
        if (candidates.some((c) => isFuzzyMatch(value, c))) {
          matchedIndex = i;
          usedItemIndices.add(i);
          boxMatchedTokens++;
          break;
        }
      }

      inputMatches.push({ value, matchedIndex });
    }

    if (boxMatchedTokens === tokens.length) {
      boxMatches.push('matched');
    } else if (boxMatchedTokens > 0) {
      boxMatches.push('partial');
    } else {
      boxMatches.push('unmatched');
    }
  }

  const matchedItemIndices = Array.from(usedItemIndices).sort((a, b) => a - b);
  const missedItemIndices: number[] = [];
  for (let i = 0; i < items.length; i++) {
    if (!usedItemIndices.has(i)) {
      missedItemIndices.push(i);
    }
  }

  const matchedCount = matchedItemIndices.length;
  return {
    isCorrect: matchedCount >= targetCount,
    matchedCount,
    requiredCount: targetCount,
    matchedItemIndices,
    missedItemIndices,
    inputMatches,
    boxMatches,
  };
}
