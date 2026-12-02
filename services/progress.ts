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
  /** Correct answers given with the readings peeked at. These do not advance the streak. */
  assisted?: number;
  /** Epoch ms of the last correct recall; drives the review clock. */
  lastCorrectAt?: number;
}

/** A mastered sentence comes up for review after this long without a recall. */
export const REVIEW_INTERVAL_DAYS = 14;
export const REVIEW_INTERVAL_MS = REVIEW_INTERVAL_DAYS * 24 * 60 * 60 * 1000;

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

export function applyCorrect(
  entry?: SentenceProgress,
  now: number = Date.now(),
): SentenceProgress {
  return {
    streak: Math.min((entry?.streak ?? 0) + 1, MASTERY_STREAK),
    misses: entry?.misses ?? 0,
    seen: (entry?.seen ?? 0) + 1,
    lastCorrectAt: now,
  };
}

/** A revealed answer breaks the streak: mastery means recalls, not exposures. */
export function applyMiss(entry?: SentenceProgress): SentenceProgress {
  return {
    streak: 0,
    misses: (entry?.misses ?? 0) + 1,
    seen: (entry?.seen ?? 0) + 1,
    ...(entry?.assisted ? { assisted: entry.assisted } : {}),
    lastCorrectAt: entry?.lastCorrectAt,
  };
}

/**
 * A correct answer given with the readings visible. It re-arms the review clock
 * and keeps the sentence in the deck, but it does not advance the streak: the
 * recall was partly a reading exercise, so mastery has not been demonstrated.
 */
export function applyAssisted(
  entry?: SentenceProgress,
  now: number = Date.now(),
): SentenceProgress {
  return {
    streak: entry?.streak ?? 0,
    misses: entry?.misses ?? 0,
    seen: (entry?.seen ?? 0) + 1,
    assisted: (entry?.assisted ?? 0) + 1,
    lastCorrectAt: now,
  };
}

/**
 * True when a mastered sentence has gone REVIEW_INTERVAL_DAYS without a correct
 * recall. A mastered entry with no timestamp is not due: the migration stamps
 * those, so an untimestamped one means "we have no evidence it is stale".
 */
export function isDue(
  entry: SentenceProgress | undefined,
  now: number,
  intervalMs: number = REVIEW_INTERVAL_MS,
): boolean {
  if (!entry || entry.streak < MASTERY_STREAK) return false;
  if (typeof entry.lastCorrectAt !== "number") return false;
  return now - entry.lastCorrectAt >= intervalMs;
}

/**
 * One-time migration for progress saved before timestamps existed: start the
 * review clock for already-mastered sentences instead of declaring them all
 * overdue at once. Returns the same object when there is nothing to do.
 */
export function stampMissingTimestamps(
  map: ProgressMap,
  now: number,
): ProgressMap {
  let changed = false;
  const out: ProgressMap = { ...map };
  for (const [key, entry] of Object.entries(map)) {
    if (entry.streak >= MASTERY_STREAK && typeof entry.lastCorrectAt !== "number") {
      out[key] = { ...entry, lastCorrectAt: now };
      changed = true;
    }
  }
  return changed ? out : map;
}

export interface LevelCounts {
  total: number;
  mastered: number;
  /** Sentences answered correctly at least once with the readings visible. */
  assisted: number;
}

export function countMastered(
  bank: readonly JapaneseSentence[],
  map: ProgressMap,
  level: JLPTLevel,
): LevelCounts {
  let mastered = 0;
  let assisted = 0;
  for (const sentence of bank) {
    if (isMastered(map, level, sentence.kanji)) mastered += 1;
    else if ((progressFor(map, level, sentence.kanji)?.assisted ?? 0) > 0) assisted += 1;
  }
  return { total: bank.length, mastered, assisted };
}

export function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return parseProgress(JSON.parse(raw));
  } catch {
    return {};
  }
}

/** Validates untrusted data (storage or an imported file) into a ProgressMap. */
export function parseProgress(value: unknown): ProgressMap {
  if (!value || typeof value !== "object") return {};
  const out: ProgressMap = {};
  for (const [key, value2] of Object.entries(value as Record<string, unknown>)) {
    if (!value2 || typeof value2 !== "object") continue;
    const entry = value2 as Partial<SentenceProgress>;
    if (typeof entry.streak !== "number" || !Number.isFinite(entry.streak)) continue;
    const lastCorrectAt =
      typeof entry.lastCorrectAt === "number" &&
      Number.isFinite(entry.lastCorrectAt) &&
      entry.lastCorrectAt > 0
        ? Math.round(entry.lastCorrectAt)
        : undefined;
    out[key] = {
      streak: Math.max(0, Math.min(Math.round(entry.streak), MASTERY_STREAK)),
      misses:
        typeof entry.misses === "number" && entry.misses > 0
          ? Math.round(entry.misses)
          : 0,
      seen:
        typeof entry.seen === "number" && entry.seen > 0
          ? Math.round(entry.seen)
          : 0,
      ...(typeof entry.assisted === "number" && entry.assisted > 0
        ? { assisted: Math.round(entry.assisted) }
        : {}),
      ...(lastCorrectAt !== undefined ? { lastCorrectAt } : {}),
    };
  }
  return out;
}

/**
 * Union of two progress maps, taking the better value for each sentence, so
 * importing an older export can never destroy newer progress.
 */
export function mergeProgress(
  current: ProgressMap,
  incoming: ProgressMap,
): ProgressMap {
  const out: ProgressMap = { ...current };
  for (const [key, entry] of Object.entries(incoming)) {
    const existing = out[key];
    if (!existing) {
      out[key] = entry;
      continue;
    }
    const lastCorrectAt = Math.max(
      existing.lastCorrectAt ?? 0,
      entry.lastCorrectAt ?? 0,
    );
    out[key] = {
      streak: Math.max(existing.streak, entry.streak),
      misses: Math.max(existing.misses, entry.misses),
      seen: Math.max(existing.seen, entry.seen),
      ...((existing.assisted ?? 0) > 0 || (entry.assisted ?? 0) > 0
        ? { assisted: Math.max(existing.assisted ?? 0, entry.assisted ?? 0) }
        : {}),
      ...(lastCorrectAt > 0 ? { lastCorrectAt } : {}),
    };
  }
  return out;
}

export function saveProgress(map: ProgressMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* private mode / quota — progress just won't persist */
  }
}
