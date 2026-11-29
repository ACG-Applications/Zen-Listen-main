#!/usr/bin/env node
// Validates draft sentences before they are pasted into a bank.
//
// The draft is a JSON array (or a single object) of
//   { level, pattern?, kanji, kana, furigana, translation, wordBank: [{ ja, furigana, en }] }
// Each draft gets the same invariants as the banks, plus the level report that
// matters while writing: the hardest word and the hardest kanji it uses.
//
// Usage: node scripts/check-draft.mjs drafts.json
import fs from "node:fs";
import {
  LEVELS,
  LEVEL_NAMES,
  loadKanjiLevels,
  loadPatterns,
  loadVocabIndex,
  countDistractors,
  sentenceDefects,
  worstKanjiLevel,
  worstWordLevel,
} from "./lib/banks.mjs";

const file = process.argv[2];
if (!file) {
  console.error("usage: node scripts/check-draft.mjs <drafts.json>");
  process.exit(2);
}

// Windows editors like to add a BOM; a stray one should not look like bad JSON.
const raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
const parsed = JSON.parse(raw);
const drafts = Array.isArray(parsed) ? parsed : [parsed];
const patterns = new Map(loadPatterns().map((pattern) => [pattern.id, pattern]));
const kanjiTable = loadKanjiLevels();
const levelOfWord = loadVocabIndex();

let failures = 0;
drafts.forEach((draft, index) => {
  const level = String(draft.level || "").toUpperCase();
  const where = `draft ${index + 1} ${String(draft.kanji || "").slice(0, 20)}`;
  const problems = [];

  if (!LEVELS[level]) problems.push(`${where}: level must be N5..N1 (got "${draft.level}")`);

  problems.push(...sentenceDefects(draft, where));

  const distractors = countDistractors(draft);
  if (distractors < 2) {
    problems.push(`${where}: ${distractors} distractor(s) - the banks use 2`);
  }

  if (draft.pattern) {
    const pattern = patterns.get(draft.pattern);
    if (!pattern) problems.push(`${where}: unknown pattern id "${draft.pattern}"`);
    else if (pattern.level !== level) {
      problems.push(`${where}: pattern ${draft.pattern} is an ${pattern.level} pattern, draft is ${level}`);
    }
  }

  if (LEVELS[level]) {
    const worst = worstWordLevel(draft, levelOfWord);
    if (worst) {
      const gap = LEVELS[level] - worst.level;
      const note = gap <= 0 ? "ok" : gap === 1 ? "one level up" : "TOO HARD";
      console.log(
        `  ${where}: hardest word ${worst.text} (${LEVEL_NAMES[worst.level]}) - ${note}`,
      );
      if (gap >= 2) problems.push(`${where}: ${worst.text} is ${LEVEL_NAMES[worst.level]}, two levels above ${level}`);
    }
    const hardest = worstKanjiLevel(draft, kanjiTable.levels);
    if (hardest) {
      const gap = LEVELS[level] - hardest.level;
      const note = gap <= 0 ? "ok" : gap === 1 ? "one level up" : "TOO HARD";
      console.log(
        `  ${where}: hardest kanji ${hardest.text} (${LEVEL_NAMES[hardest.level]}) - ${note}`,
      );
      if (gap >= 2) {
        problems.push(
          `${where}: kanji ${hardest.text} is ${LEVEL_NAMES[hardest.level]}, two levels above ${level}`,
        );
      }
    }
  }

  if (problems.length) {
    failures += 1;
    console.log(`FAIL ${where}`);
    for (const problem of problems) console.log(`   ${problem}`);
  } else {
    console.log(`PASS ${where}`);
  }
});

console.log("");
if (failures) {
  console.log(`${failures} of ${drafts.length} draft(s) failed`);
  process.exit(1);
}
console.log(`${drafts.length} draft(s) passed`);
