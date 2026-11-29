// Rebuilds data/jlpt/kanji-levels.json from the two source datasets.
//
// The two extracts agree on every kanji they share (1,964 of them, verified when
// this script was first run), so the merge is a union: the extra entries only add
// coverage, they never change a level. Frequency ranks come from the AnchorI set.
//
// Usage:
//   curl -sSLo anchor.json https://raw.githubusercontent.com/AnchorI/jlpt-kanji-dictionary/main/jlpt-kanji.json
//   curl -sSLo other.json  https://raw.githubusercontent.com/christianytan/jlpt_kanji_json_msgpack/main/kanji_jlpt_only.json
//   node scripts/build-kanji-levels.mjs anchor.json other.json
import fs from "node:fs";
import path from "node:path";

const [anchorPath, otherPath] = process.argv.slice(2);
if (!anchorPath || !otherPath) {
  console.error("usage: node scripts/build-kanji-levels.mjs <anchor.json> <other.json>");
  process.exit(2);
}

const anchor = JSON.parse(fs.readFileSync(anchorPath, "utf8"));
const other = JSON.parse(fs.readFileSync(otherPath, "utf8"));

const levels = {};
const frequency = {};

for (const [kanji, entry] of Object.entries(other)) {
  if (typeof entry.jlpt === "number" && entry.jlpt >= 1 && entry.jlpt <= 5) {
    levels[kanji] = entry.jlpt;
  }
}

let conflicts = 0;
for (const entry of anchor) {
  if (!entry.jlpt) continue;
  const level = Number(String(entry.jlpt).replace("N", ""));
  const existing = levels[entry.kanji];
  if (existing !== undefined && existing !== level) conflicts += 1;
  if (existing === undefined) levels[entry.kanji] = level;
  if (typeof entry.frequency === "number") frequency[entry.kanji] = entry.frequency;
}

const sortedLevels = {};
for (const kanji of Object.keys(levels).sort()) sortedLevels[kanji] = levels[kanji];
const sortedFrequency = {};
for (const kanji of Object.keys(frequency).sort()) sortedFrequency[kanji] = frequency[kanji];

const out = path.resolve(import.meta.dirname, "..", "data", "jlpt", "kanji-levels.json");
fs.writeFileSync(out, JSON.stringify({ levels: sortedLevels, frequency: sortedFrequency }, null, 0) + "\n");

const counts = {};
for (const level of Object.values(sortedLevels)) counts[level] = (counts[level] || 0) + 1;
console.log(
  `wrote ${Object.keys(sortedLevels).length} kanji | per level ${JSON.stringify(counts)} | conflicts ${conflicts}`,
);
