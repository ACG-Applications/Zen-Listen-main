import type { JLPTLevel } from "../types";
import { parseProgress, stampMissingTimestamps, type ProgressMap } from "./progress";

/** Identifies the file so a stray JSON drop is rejected with a real message. */
export const BACKUP_FORMAT = "zen-listen-progress";
/** v2 adds lastCorrectAt per sentence; v1 files are still readable. */
export const BACKUP_VERSION = 2;
const SUPPORTED_VERSIONS = [1, 2];

const LEVELS: readonly JLPTLevel[] = ["N5", "N4", "N3", "N2", "N1"];

export interface BackupFile {
  format: typeof BACKUP_FORMAT;
  version: number;
  exportedAt: string;
  /** Where the study session was when the backup was made. */
  level: JLPTLevel;
  /** Infinity is written as "all" because JSON has no Infinity. */
  setSize: number | "all";
  progress: ProgressMap;
}

export function buildBackup({
  progress,
  level,
  setSize,
  now = new Date(),
}: {
  progress: ProgressMap;
  level: JLPTLevel;
  setSize: number;
  now?: Date;
}): BackupFile {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: now.toISOString(),
    level,
    setSize: setSize === Infinity ? "all" : setSize,
    progress,
  };
}

export function backupFilename(now = new Date()): string {
  return `zen-listen-progress-${now.toISOString().slice(0, 10)}.json`;
}

/** A validated backup, with "all" already resolved to Infinity. */
export interface LoadedBackup {
  level: JLPTLevel;
  setSize: number;
  progress: ProgressMap;
  /** Number of sentences the file carried. */
  sentences: number;
}

/**
 * Turns the text of a chosen file into a backup, or into a message for the user.
 * Returns both slots rather than a discriminated union because this project does
 * not enable strictNullChecks, where `!result.ok` does not narrow.
 */
export function parseBackup(text: string): {
  backup: LoadedBackup | null;
  error: string | null;
} {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { backup: null, error: "That file is not valid JSON." };
  }

  if (!raw || typeof raw !== "object") {
    return { backup: null, error: "That file is not a Zen Listen backup." };
  }

  const data = raw as Record<string, unknown>;
  if (data.format !== BACKUP_FORMAT) {
    return { backup: null, error: "That file was not exported from Zen Listen." };
  }
  if (!SUPPORTED_VERSIONS.includes(data.version as number)) {
    return {
      backup: null,
      error: `That backup is version ${String(data.version)}; this app reads versions ${SUPPORTED_VERSIONS.join(" and ")}.`,
    };
  }

  // v1 files predate the review clock; start it now rather than marking every
  // master as overdue the moment it is imported.
  const progress = stampMissingTimestamps(
    parseProgress(data.progress),
    Date.now(),
  );
  const sentences = Object.keys(progress).length;
  if (sentences === 0) {
    return { backup: null, error: "That backup contains no progress entries." };
  }

  const level = LEVELS.includes(data.level as JLPTLevel)
    ? (data.level as JLPTLevel)
    : "N5";
  const setSize =
    data.setSize === "all"
      ? Infinity
      : typeof data.setSize === "number" && data.setSize > 0
        ? data.setSize
        : 10;

  return { backup: { level, setSize, progress, sentences }, error: null };
}
