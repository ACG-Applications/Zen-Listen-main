import type { JapaneseSentence, JLPTLevel } from "../types";
import {
  MASTERY_STREAK,
  REVIEW_INTERVAL_MS,
  isDue,
  isMastered,
  progressKey,
  type ProgressMap,
} from "./progress";

/** Offered in the UI; `Infinity` is the "All" option. */
export const SET_SIZES = [10, 20, 50, Infinity] as const;
export const DEFAULT_SET_SIZE = 10;

const SIZE_KEY = "zen-listen:studySize";

export function loadSetSize(): number {
  try {
    const raw = localStorage.getItem(SIZE_KEY);
    if (raw === "all") return Infinity;
    const parsed = Number(raw);
    if (SET_SIZES.includes(parsed as (typeof SET_SIZES)[number])) return parsed;
  } catch {
    /* ignore */
  }
  return DEFAULT_SET_SIZE;
}

export function saveSetSize(size: number): void {
  try {
    localStorage.setItem(SIZE_KEY, size === Infinity ? "all" : String(size));
  } catch {
    /* ignore */
  }
}

/** Where a sentence is re-inserted after a successful recall (streak 1, then 2). */
const GAP_FIRST = 4;
const GAP_SECOND = 8;
/** After a reveal it comes back soon, while the answer is still fresh. */
export const MISS_GAP = 2;

/**
 * The batch of sentences currently being worked through. Stored so a reload
 * resumes the same batch instead of dealing a new one every time.
 */
export interface StudySet {
  level: JLPTLevel;
  /** Size chosen when the set was dealt (may be larger than keys.length). */
  size: number;
  /** Sentences in the set, by text. */
  keys: string[];
  /** Answers recorded since the set was dealt, correct or revealed. */
  solves: number;
}

const SET_KEY = "zen-listen:set:v1";
const LEVELS: readonly JLPTLevel[] = ["N5", "N4", "N3", "N2", "N1"];

/** Deals a new set from everything not yet mastered. */
export function createStudySet(
  bank: readonly JapaneseSentence[],
  map: ProgressMap,
  level: JLPTLevel,
  size: number,
): StudySet {
  return {
    level,
    size,
    keys: buildStudySet(bank, map, level, size).map((sentence) => sentence.kanji),
    solves: 0,
  };
}

/** The set's sentences that still need work, in the order they were dealt. */
export function deckForSet(
  bank: readonly JapaneseSentence[],
  set: StudySet,
  map: ProgressMap,
  level: JLPTLevel,
): JapaneseSentence[] {
  const byText = new Map(bank.map((sentence) => [sentence.kanji, sentence]));
  const deck: JapaneseSentence[] = [];
  for (const key of set.keys) {
    const sentence = byText.get(key);
    if (sentence && !isMastered(map, level, key)) deck.push(sentence);
  }
  return deck;
}

export function setMasteredCount(
  set: StudySet,
  map: ProgressMap,
  level: JLPTLevel,
): number {
  return set.keys.filter((key) => isMastered(map, level, key)).length;
}

export function isSetComplete(
  set: StudySet,
  map: ProgressMap,
  level: JLPTLevel,
): boolean {
  return set.keys.length > 0 && setMasteredCount(set, map, level) === set.keys.length;
}

export function loadStudySet(): StudySet | null {
  try {
    const raw = localStorage.getItem(SET_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudySet> | null;
    if (!parsed || typeof parsed !== "object") return null;
    if (!LEVELS.includes(parsed.level as JLPTLevel)) return null;
    if (!Array.isArray(parsed.keys) || parsed.keys.some((k) => typeof k !== "string")) {
      return null;
    }
    return {
      level: parsed.level as JLPTLevel,
      size: typeof parsed.size === "number" ? parsed.size : parsed.keys.length,
      keys: parsed.keys as string[],
      solves: typeof parsed.solves === "number" ? parsed.solves : 0,
    };
  } catch {
    return null;
  }
}

export function saveStudySet(set: StudySet | null): void {
  try {
    if (set) localStorage.setItem(SET_KEY, JSON.stringify(set));
    else localStorage.removeItem(SET_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * Sentences to work on next: everything not yet mastered, capped at `size`.
 * `bank` is expected to be shuffled already, so the slice is a random sample.
 */
export function buildStudySet(
  bank: readonly JapaneseSentence[],
  map: ProgressMap,
  level: JLPTLevel,
  size: number,
): JapaneseSentence[] {
  const unmastered = bank.filter(
    (sentence) => !isMastered(map, level, sentence.kanji),
  );
  return size === Infinity ? unmastered : unmastered.slice(0, size);
}

/**
 * Gap for the next appearance of a sentence just answered correctly, or null
 * when it has reached mastery and should leave the deck.
 */
export function gapAfterCorrect(streak: number): number | null {
  if (streak >= MASTERY_STREAK) return null;
  return streak <= 1 ? GAP_FIRST : GAP_SECOND;
}

/** Returns a new deck with `sentence` re-inserted `gap` places from the front. */
export function insertWithGap(
  deck: readonly JapaneseSentence[],
  sentence: JapaneseSentence,
  gap: number,
): JapaneseSentence[] {
  const at = Math.max(0, Math.min(gap, deck.length));
  const next = deck.slice();
  next.splice(at, 0, sentence);
  return next;
}

/**
 * Mastered sentences whose review clock has run out, in bank order (the caller
 * passes a shuffled bank). `limit` caps one review sitting.
 */
export function dueSentences(
  bank: readonly JapaneseSentence[],
  map: ProgressMap,
  level: JLPTLevel,
  now: number,
  limit = Infinity,
  intervalMs: number = REVIEW_INTERVAL_MS,
): JapaneseSentence[] {
  const due = bank.filter((sentence) =>
    isDue(map[progressKey(level, sentence.kanji)], now, intervalMs),
  );
  return limit === Infinity ? due : due.slice(0, limit);
}

/**
 * Applies one answer to the deck: mastery drops the sentence, otherwise it is
 * re-queued with a gap so the next recall is spaced rather than immediate.
 */
export function deckAfterAnswer(
  deck: readonly JapaneseSentence[],
  sentence: JapaneseSentence,
  streakAfter: number,
): JapaneseSentence[] {
  const gap = gapAfterCorrect(streakAfter);
  if (gap === null) return deck.slice();
  return insertWithGap(deck, sentence, gap);
}
