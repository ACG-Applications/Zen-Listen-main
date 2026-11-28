import type { JapaneseSentence, JLPTLevel } from "../types";
import { MASTERY_STREAK, isMastered, type ProgressMap } from "./progress";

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
