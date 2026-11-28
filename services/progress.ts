import type { JLPTLevel, JapaneseSentence } from "../types";

/** How many successful, spaced recalls make a sentence "mastered". */
export const MASTERY_STREAK = 3;

/** Bumped if the stored shape changes; unknown versions are ignored on load. */
const STORAGE_KEY = "zen-listen:progress:v1";

export interface SentenceProgress {
  /** Consecutive successful recalls, capped at MASTERY_STREAK. */
  streak: number;
  /** Times the answer was revealed instead of built. */
  misses: number;
  /** Times the sentence has been attempted. */
  seen: number;
}

export type ProgressMap = Record<string, SentenceProgress>;

/**
 * The banks have no IDs, so a sentence is identified by its text. Array indexes
 * would silently re-point every score the moment a sentence is inserted mid-bank.
 */
export const progressKey = (level: JLPTLevel, kanji: string): string =>
  `${level}:${kanji}`;

export const progressFor = (
  map: ProgressMap,
  level: JLPTLevel,
  kanji: string,
): SentenceProgress | undefined => map[progressKey(level, kanji)];

export const streakOf = (
  map: ProgressMap,
  level: JLPTLevel,
  kanji: string,
): number => progressFor(map, level, kanji)?.streak ?? 0;

export const isMastered = (
  map: ProgressMap,
  level: JLPTLevel,
  kanji: string,
): boolean => streakOf(map, level, kanji) >= MASTERY_STREAK;

export function applyCorrect(entry?: SentenceProgress): SentenceProgress {
  return {
    streak: Math.min((entry?.streak ?? 0) + 1, MASTERY_STREAK),
    misses: entry?.misses ?? 0,
    seen: (entry?.seen ?? 0) + 1,
  };
}

/** A revealed answer breaks the streak: mastery means recalls, not exposures. */
export function applyMiss(entry?: SentenceProgress): SentenceProgress {
  return {
    streak: 0,
    misses: (entry?.misses ?? 0) + 1,
    seen: (entry?.seen ?? 0) + 1,
  };
}

export interface LevelCounts {
  total: number;
  mastered: number;
}

export function countMastered(
  bank: readonly JapaneseSentence[],
  map: ProgressMap,
  level: JLPTLevel,
): LevelCounts {
  let mastered = 0;
  for (const sentence of bank) {
    if (isMastered(map, level, sentence.kanji)) mastered += 1;
  }
  return { total: bank.length, mastered };
}

export function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: ProgressMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!value || typeof value !== "object") continue;
      const entry = value as Partial<SentenceProgress>;
      if (typeof entry.streak !== "number") continue;
      out[key] = {
        streak: Math.max(0, Math.min(entry.streak, MASTERY_STREAK)),
        misses: typeof entry.misses === "number" ? entry.misses : 0,
        seen: typeof entry.seen === "number" ? entry.seen : 0,
      };
    }
    return out;
  } catch {
    return {};
  }
}

export function saveProgress(map: ProgressMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* private mode / quota — progress just won't persist */
  }
}
