#!/usr/bin/env node
// Authoring checks for the sentence banks.
//
// Hard failures (exit 1): a furigana string that does not rebuild its sentence, a
// kana field that disagrees with the furigana, a sentence or word chunk that
// appears twice, an unknown pattern id, a word bank that does not tile the
// sentence. These are defects, never preferences.
//
// Reports (exit 0 unless --strict): how the vocabulary and kanji of each bank
// compare with its level, and which of the 35 patterns still need sentences.
//
// Usage: node scripts/check-banks.mjs [--strict] [--level=N4]
import {
  BANKS,
  LEVELS,
  LEVEL_NAMES,
  loadBank,
  loadKanjiLevels,
  loadPatterns,
  countDistractors,
  loadVocabIndex,
  sentenceDefects,
  worstKanjiLevel,
  worstWordLevel,
} from "./lib/banks.mjs";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const onlyLevel = args.find((arg) => arg.startsWith("--level="))?.split("=")[1]?.toUpperCase();

const patterns = loadPatterns();
const patternById = new Map(patterns.map((pattern) => [pattern.id, pattern]));
const kanjiTable = loadKanjiLevels();
const levelOfWord = loadVocabIndex();

const defects = [];
const duplicates = [];
const seen = new Map();

const perBank = [];
const patternCounts = new Map(); // pattern id -> count of sentences in its own level's bank

for (const { level, file } of BANKS) {
  const bankLevel = LEVELS[level];
  const sentences = loadBank(file);
  const stats = {
    level,
    total: sentences.length,
    vocabWithin: 0,
    vocabOneUp: 0,
    vocabTwoUp: 0,
    vocabOffenders: new Map(),
    thinDistractors: 0,
    kanjiWithin: 0,
    kanjiUp: 0,
    kanjiOffenders: new Map(),
  };

  sentences.forEach((sentence, index) => {
    const where = `${level}[${index}] ${String(sentence.kanji).slice(0, 24)}`;
    defects.push(...sentenceDefects(sentence, where));

    if (seen.has(sentence.kanji)) {
      duplicates.push(`"${sentence.kanji}" in ${level}[${index}] and ${seen.get(sentence.kanji)}`);
    } else {
      seen.set(sentence.kanji, `${level}[${index}]`);
    }

    if (sentence.pattern) {
      const pattern = patternById.get(sentence.pattern);
      if (!pattern) {
        defects.push(`${where}: unknown pattern id "${sentence.pattern}"`);
      } else if (pattern.level === level) {
        patternCounts.set(pattern.id, (patternCounts.get(pattern.id) || 0) + 1);
      }
    }

    const distractors = countDistractors(sentence);
    if (distractors < 2) stats.thinDistractors += 1;
    else if (distractors > 2)
      defects.push(`${where}: ${distractors === 3 ? "three or more" : distractors} distractors, the bank keeps two`);

    const worst = worstWordLevel(sentence, levelOfWord);
    if (worst) {
      const gap = bankLevel - worst.level;
      if (gap <= 0) stats.vocabWithin += 1;
      else if (gap === 1) stats.vocabOneUp += 1;
      else {
        stats.vocabTwoUp += 1;
        stats.vocabOffenders.set(worst.text, (stats.vocabOffenders.get(worst.text) || 0) + 1);
      }
    }

    const hardest = worstKanjiLevel(sentence, kanjiTable.levels);
    if (hardest) {
      if (hardest.level >= bankLevel) stats.kanjiWithin += 1;
      else {
        stats.kanjiUp += 1;
        const label = `${hardest.text}(${LEVEL_NAMES[hardest.level]})`;
        stats.kanjiOffenders.set(label, (stats.kanjiOffenders.get(label) || 0) + 1);
      }
    }
  });

  perBank.push(stats);
}

const top = (map, limit = 6) =>
  [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, count]) => `${label}×${count}`)
    .join(", ");

// ---- hard failures -------------------------------------------------------
if (defects.length || duplicates.length) {
  console.log("DEFECTS");
  for (const defect of defects) console.log(`  ${defect}`);
  for (const duplicate of duplicates) console.log(`  duplicate: ${duplicate}`);
  console.log("");
}

// ---- reports -------------------------------------------------------------
console.log("VOCABULARY LEVEL (JLPT word lists)");
for (const stats of perBank) {
  if (onlyLevel && stats.level !== onlyLevel) continue;
  console.log(
    `  ${stats.level}: ${stats.total} sentences | within level ${stats.vocabWithin} | one level up ${stats.vocabOneUp} | two or more up ${stats.vocabTwoUp}`,
  );
  const offenders = top(stats.vocabOffenders);
  if (offenders) console.log(`      ${offenders}`);
}

console.log("\nDISTRACTORS");
for (const stats of perBank) {
  if (onlyLevel && stats.level !== onlyLevel) continue;
  console.log(
    `  ${stats.level}: ${stats.total - stats.thinDistractors}/${stats.total} sentences offer two or more distractors`,
  );
}

console.log("\nKANJI LEVEL (JLPT kanji list)");
for (const stats of perBank) {
  if (onlyLevel && stats.level !== onlyLevel) continue;
  console.log(
    `  ${stats.level}: ${stats.kanjiWithin}/${stats.total} sentences use only ${stats.level} kanji or easier | ${stats.kanjiUp} use a harder kanji`,
  );
  const offenders = top(stats.kanjiOffenders);
  if (offenders) console.log(`      ${offenders}`);
}

console.log("\nPATTERN COVERAGE (35 patterns)");
const tagged = [...patternCounts.values()].reduce((sum, count) => sum + count, 0);
if (tagged === 0) {
  console.log(
    '  no sentence carries a "pattern" tag yet, so coverage is unknown - not zero.',
  );
  console.log('  tag a sentence with e.g. "pattern": "p11" to start measuring.');
}
let uncovered = 0;
const LEVEL_ORDER = ["N5", "N4", "N3", "N2", "N1"];
for (const level of LEVEL_ORDER) {
  if (onlyLevel && level !== onlyLevel) continue;
  const list = patterns.filter((pattern) => pattern.level === level);
  const short = list.filter(
    (pattern) => (patternCounts.get(pattern.id) || 0) < pattern.minSentences,
  );
  uncovered += short.length;
  const covered = list.length - short.length;
  console.log(`  ${level}: ${covered}/${list.length} patterns have ${list[0]?.minSentences ?? 4}+ sentences`);
  if (short.length) {
    console.log(
      `      short: ${short.map((pattern) => `${pattern.id}(${patternCounts.get(pattern.id) || 0})`).join(", ")}`,
    );
  }
}

const noLevel = patterns.filter((pattern) => !LEVEL_ORDER.includes(pattern.level));
if (noLevel.length) {
  console.log(`  ${noLevel.length} patterns have no level assigned`);
}

const hardFailures = defects.length + duplicates.length;
console.log("");
if (hardFailures) {
  console.log(`FAILED: ${hardFailures} defect(s)`);
  process.exit(1);
}
if (strict && uncovered) {
  console.log(`FAILED (--strict): ${uncovered} pattern(s) below their sentence floor`);
  process.exit(1);
}
console.log(`OK: ${seen.size} sentences across ${BANKS.length} banks, no defects`);
