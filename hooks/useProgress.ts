import { useCallback, useRef, useState } from "react";
import type { JLPTLevel } from "../types";
import {
  applyAssisted,
  applyCorrect,
  applyMiss,
  loadProgress,
  mergeProgress,
  progressKey,
  saveProgress,
  stampMissingTimestamps,
  type ProgressMap,
} from "../services/progress";

/**
 * "assisted" is a correct answer given with the readings peeked at: it keeps
 * the sentence in the deck and re-arms the review clock, but it cannot advance
 * the streak, so a crutch never shows up as mastery.
 */
export type AnswerOutcome = "correct" | "miss" | "assisted";

/**
 * Per-sentence progress, persisted in localStorage.
 *
 * `record` returns the resulting streak synchronously (read from a ref rather
 * than from state) because the caller needs it to decide how far to re-queue the
 * sentence in the same event.
 */
export function useProgress() {
  // Start the review clock for sentences mastered before timestamps existed.
  const [map, setMap] = useState<ProgressMap>(() => {
    const loaded = loadProgress();
    const stamped = stampMissingTimestamps(loaded, Date.now());
    if (stamped !== loaded) saveProgress(stamped);
    return stamped;
  });
  const mapRef = useRef(map);

  const record = useCallback(
    (level: JLPTLevel, kanji: string, outcome: AnswerOutcome): number => {
      const key = progressKey(level, kanji);
      const entry = mapRef.current[key];
      const nextEntry =
        outcome === "correct"
          ? applyCorrect(entry)
          : outcome === "assisted"
            ? applyAssisted(entry)
            : applyMiss(entry);
      const next = { ...mapRef.current, [key]: nextEntry };
      mapRef.current = next;
      setMap(next);
      saveProgress(next);
      return nextEntry.streak;
    },
    [],
  );

  /** Stable accessor so callbacks can read the latest map without a dependency. */
  const getMap = useCallback(() => mapRef.current, []);

  /**
   * Merges an imported backup: higher streak and counts win per sentence, so an
   * older export never overwrites newer progress. Returns how many sentences the
   * file carried.
   */
  const merge = useCallback((incoming: ProgressMap): number => {
    const next = mergeProgress(mapRef.current, incoming);
    mapRef.current = next;
    setMap(next);
    saveProgress(next);
    return Object.keys(incoming).length;
  }, []);

  const reset = useCallback(() => {
    mapRef.current = {};
    setMap({});
    saveProgress({});
  }, []);

  return { map, record, reset, merge, getMap };
}
