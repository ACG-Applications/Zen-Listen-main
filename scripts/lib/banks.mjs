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
      // Agreement on the reading matters most (新[あたら] is 新しい, not 新た),
      // then the shorter remainder.
      const score = tier * 1000 - shared * 100 + rest.length;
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
 * Can the sentence be assembled from exactly this multiset of chunks, in any
 * order? This is the question the app asks when you build a sentence, so a false
 * answer here means the exercise is unsolvable. It backtracks rather than taking
 * the first match: です at で + す is otherwise eaten by the chunk で.
 */
function canAssemble(bare, chunks) {
  const memo = new Map();
  const cover = (position, used) => {
    if (position === bare.length) return true;
    const key = `${position}:${used.map((flag) => (flag ? 1 : 0)).join("")}`;
    if (memo.has(key)) return memo.get(key);
    let reachable = false;
    for (let i = 0; i < chunks.length; i += 1) {
      if (used[i] || !bare.startsWith(chunks[i], position)) continue;
      const next = used.slice();
      next[i] = true;
      if (cover(position + chunks[i].length, next)) {
        reachable = true;
        break;
      }
    }
    memo.set(key, reachable);
    return reachable;
  };
  return cover(0, chunks.map(() => false));
}

function bareChunks(sentence) {
  return (sentence.wordBank || [])
    .map((word) => String(word.ja || "").replace(PUNCTUATION, ""))
    .filter(Boolean);
}

/** Can the sentence be assembled from the chunks at all? */
function tiles(sentence, chunks) {
  return canAssemble(sentence.replace(PUNCTUATION, ""), chunks.map((chunk) => chunk.replace(PUNCTUATION, "")));
}

/**
 * How many chunks the sentence does not need, capped at three.
 *
 * The bank keeps exactly two, so a sentence with more is as wrong as one with
 * fewer: the learner is left holding three pills that do not belong, with no way
 * to know which. The count is the total minus the size of the largest set of
 * chunks that can still cover the sentence exactly.
 */
export function countDistractors(sentence) {
  const bare = String(sentence.kanji || "").replace(PUNCTUATION, "");
  const chunks = bareChunks(sentence);

  const counts = new Map();
  for (const chunk of chunks) counts.set(chunk, (counts.get(chunk) ?? 0) + 1);
  const keys = [...counts.keys()].filter(Boolean);
  if (keys.length === 0) return chunks.length;

  const memo = new Map();
  const cover = (pos) => {
    if (pos === bare.length) return 0;
    const signature = `${pos}|${keys.map((key) => counts.get(key)).join(",")}`;
    if (memo.has(signature)) return memo.get(signature);
    let best = -1;
    for (const key of keys) {
      if (counts.get(key) === 0 || !bare.startsWith(key, pos)) continue;
      counts.set(key, counts.get(key) - 1);
      const rest = cover(pos + key.length);
      counts.set(key, counts.get(key) + 1);
      if (rest >= 0) best = Math.max(best, rest + 1);
    }
    memo.set(signature, best);
    return best;
  };

  const used = cover(0);
  if (used < 0) return 3; // cannot be built at all; sentenceDefects reports that
  return Math.min(3, chunks.length - used);
}


/** Worst (hardest) vocabulary level in a sentence, with the word that earned it. */
export function worstWordLevel(sentence, levelOf) {
  let worst = null;
  for (const segment of parseFurigana(String(sentence.furigana || ""))) {
    if (!segment.reading) continue;
    // A single kanji with a single kana reading is almost always a verb stem
    // (来[き] in 来て, from 来る = くる), which no dictionary form can match: the
    // lists would otherwise offer 来たる (きたる, N1) for it. The kanji check
    // still covers these.
    if (segment.text.length === 1 && segment.reading.length === 1) continue;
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
