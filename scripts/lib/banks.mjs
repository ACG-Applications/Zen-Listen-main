// Shared pieces for the authoring checks: bank loading, the JLPT vocabulary index,
// the kanji-level table, the pattern plan, and the invariants every sentence must
// satisfy.
//
// Everything here runs on Node 23.6+ because it imports the app's real TypeScript
// furigana parser rather than a copy of it, so the checks and the UI can never
// drift apart.
import fs from "node:fs";
import path from "node:path";
import { parseFurigana, furiganaToKana } from "../../services/furigana.ts";

export const LEVELS = { N5: 5, N4: 4, N3: 3, N2: 2, N1: 1 };
export const LEVEL_NAMES = { 5: "N5", 4: "N4", 3: "N3", 2: "N2", 1: "N1" };

export const BANKS = [
  { level: "N5", file: "sentenceBank.ts" },
  { level: "N4", file: "sentenceBankN4.ts" },
  { level: "N3", file: "sentenceBankN3.ts" },
  { level: "N2", file: "sentenceBankN2.ts" },
  { level: "N1", file: "sentenceBankN1.ts" },
];

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const KANJI_RUN = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/;
const KANA_ONLY = /^[\u3041-\u309f\u30a0-\u30ffー、。！？「」『』（）…・〜]+$/;
const KANA_SUFFIX = /^[\u3041-\u309f\u30a0-\u30ffー]*$/;

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out;
}

/** Reads one of the `sentenceBank*.ts` files as an array. */
export function loadBank(file) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  const start = src.indexOf("[", src.indexOf("="));
  return new Function(`return (${src.slice(start, src.lastIndexOf("]") + 1)});`)();
}

/** The 35 patterns, with their level and the per-pattern sentence floor. */
export function loadPatterns() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "data", "patterns.json"), "utf8")).patterns;
}

/** kanji -> level (5..1) and kanji -> frequency rank. */
export function loadKanjiLevels() {
  const raw = JSON.parse(
    fs.readFileSync(path.join(ROOT, "data", "jlpt", "kanji-levels.json"), "utf8"),
  );
  return { levels: new Map(Object.entries(raw.levels)), frequency: raw.frequency };
}

/**
 * JLPT vocabulary, keyed by the leading kanji run of each expression so an
 * inflected chunk (食べます) can be matched to its dictionary form (食べる).
 * Returns undefined for words the lists do not know.
 */
export function loadVocabIndex() {
  const byRun = new Map();
  for (const level of Object.keys(LEVELS)) {
    const file = path.join(ROOT, "data", "jlpt", `${level.toLowerCase()}.csv`);
    const rows = fs.readFileSync(file, "utf8").split(/\r?\n/);
    for (const row of rows.slice(1)) {
      if (!row.trim()) continue;
      const [rawExpression, rawReading] = parseCsvLine(row);
      const expression = (rawExpression || "").replace(/^～/, "").trim();
      const reading = (rawReading || "").trim();
      const run = expression.match(KANJI_RUN)?.[0];
      if (!run || !reading || reading.includes("～")) continue;
      const entry = { expression, reading, level: LEVELS[level] };
      const list = byRun.get(run);
      if (list) list.push(entry);
      else byRun.set(run, [entry]);
    }
  }

  function sharedPrefix(a, b) {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
    return i;
  }

  /** Level of the word best matching this ruby, or undefined. */
  return function levelOf(run, reading) {
    const candidates = byRun.get(run);
    if (!candidates) return undefined;
    let best = null;
    for (const candidate of candidates) {
      const shared = sharedPrefix(candidate.reading, reading);
      if (shared === 0) continue;
      const rest = candidate.expression.slice(run.length);
      // The exact word beats an inflected form (何, not 何か); among longer forms
      // the shortest extra kana wins (食べる, not 食べ物).
      const tier = candidate.expression === run ? 0 : KANA_SUFFIX.test(rest) ? 1 : 3;
      if (tier === 3) continue;
      const score = tier * 1000 + rest.length * 10 - shared;
      if (!best || score < best.score) best = { score, level: candidate.level };
    }
    return best?.level;
  };
}

/** Hard invariants: anything reported here is a defect, not a preference. */
export function sentenceDefects(sentence, where) {
  const defects = [];
  const kanji = String(sentence.kanji || "");
  const furigana = String(sentence.furigana || "");
  const kana = String(sentence.kana || "");

  const rebuilt = parseFurigana(furigana)
    .map((segment) => segment.text)
    .join("");
  if (rebuilt !== kanji) {
    defects.push(`${where}: furigana rebuilds as "${rebuilt}", kanji is "${kanji}"`);
  }

  const spoken = furiganaToKana(furigana);
  if (spoken !== kana) {
    defects.push(`${where}: kana is "${kana}" but the furigana reads "${spoken}"`);
  }

  if (!KANA_ONLY.test(kana)) {
    defects.push(`${where}: kana field is not kana-only: "${kana}"`);
  }

  if (!sentence.translation) defects.push(`${where}: missing translation`);

  const words = sentence.wordBank || [];
  if (words.length === 0) defects.push(`${where}: empty word bank`);

  const seen = new Set();
  for (const word of words) {
    const label = `${where} word "${word.ja}"`;
    if (!word.ja || !word.en) defects.push(`${label}: missing ja or en`);
    seen.add(word.ja);
    const wordRebuilt = parseFurigana(String(word.furigana || ""))
      .map((segment) => segment.text)
      .join("");
    if (wordRebuilt !== word.ja) {
      defects.push(`${label}: furigana "${word.furigana}" rebuilds as "${wordRebuilt}"`);
    }
  }

  // The chunks that appear must tile the sentence exactly, ignoring the
  // punctuation no chunk carries. Repeated chunks are legitimate: a sentence with
  // two を has two を blocks.
  if (!tiles(kanji, words.map((word) => word.ja).filter(Boolean))) {
    defects.push(`${where}: the word bank does not tile the sentence`);
  }

  return defects;
}

const PUNCTUATION = /[、。！？「」『』（）…・〜\s]/g;

/**
 * Can the sentence be assembled from these chunks, in any order?
 *
 * This is the question the app itself asks when you build a sentence, so a false
 * answer here means the exercise is unsolvable. It backtracks rather than taking
 * the first match: です at で + す is otherwise eaten by the chunk で.
 */
function tiles(sentence, chunks) {
  const bare = sentence.replace(PUNCTUATION, "");
  const usable = [...new Set(chunks.map((chunk) => chunk.replace(PUNCTUATION, "")).filter(Boolean))];
  const memo = new Map();
  const cover = (position) => {
    if (position === bare.length) return true;
    if (memo.has(position)) return memo.get(position);
    let reachable = false;
    for (const chunk of usable) {
      if (bare.startsWith(chunk, position) && cover(position + chunk.length)) {
        reachable = true;
        break;
      }
    }
    memo.set(position, reachable);
    return reachable;
  };
  return cover(0);
}

/**
 * Chunks that are not part of the sentence: the plausible wrong answers. The banks
 * settled on two per sentence, which is enough to make choosing a real decision.
 */
export function countDistractors(sentence) {
  const kanji = String(sentence.kanji || "");
  return (sentence.wordBank || []).filter(
    (word) => word.ja && !kanji.includes(word.ja),
  ).length;
}

/** Worst (hardest) vocabulary level in a sentence, with the word that earned it. */
export function worstWordLevel(sentence, levelOf) {
  let worst = null;
  for (const segment of parseFurigana(String(sentence.furigana || ""))) {
    if (!segment.reading) continue;
    const level = levelOf(segment.text, segment.reading);
    if (level === undefined) continue;
    if (!worst || level < worst.level) worst = { level, text: segment.text };
  }
  return worst;
}

/** Worst (hardest) kanji level in a sentence, with the character that earned it. */
export function worstKanjiLevel(sentence, levels) {
  let worst = null;
  for (const character of String(sentence.kanji || "").match(KANJI_RUN) || []) {
    for (const ch of character) {
      const level = levels.get(ch);
      if (level === undefined) continue;
      if (!worst || level < worst.level) worst = { level, text: ch };
    }
  }
  return worst;
}
