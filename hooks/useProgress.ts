import { useCallback, useRef, useState } from "react";
import type { JLPTLevel } from "../types";
import {
  applyCorrect,
  applyMiss,
  loadProgress,
  progressKey,
  saveProgress,
  type ProgressMap,
} from "../services/progress";

export type AnswerOutcome = "correct" | "miss";

/**
 * Per-sentence progress, persisted in localStorage.
 *
 * `record` returns the resulting streak synchronously (read from a ref rather
 * than from state) because the caller needs it to decide how far to re-queue the
 * sentence in the same event.
 */
export function useProgress() {
  const [map, setMap] = useState<ProgressMap>(loadProgress);
  const mapRef = useRef(map);

  const record = useCallback(
    (level: JLPTLevel, kanji: string, outcome: AnswerOutcome): number => {
      const key = progressKey(level, kanji);
      const entry = mapRef.current[key];
      const nextEntry =
        outcome === "correct" ? applyCorrect(entry) : applyMiss(entry);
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

  const reset = useCallback(() => {
    mapRef.current = {};
    setMap({});
    saveProgress({});
  }, []);

  return { map, record, reset, getMap };
}
