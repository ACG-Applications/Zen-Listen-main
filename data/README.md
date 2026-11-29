# Reference data for the authoring checks

None of this is bundled into the app or shipped to the browser. It is read only by
`npm run check:banks` and `npm run check:draft`, which need **Node 23.6+**: they
import the app's real TypeScript furigana parser (`services/furigana.ts`) through
Node's type stripping, so the checks and the UI cannot disagree about what a
sentence says.

## `jlpt/n1.csv` … `jlpt/n5.csv`

JLPT vocabulary lists, one CSV per level, columns `expression,reading,meaning,tags`.

- Source: [elzup/jlpt-word-list](https://github.com/elzup/jlpt-word-list) (MIT), a
  fork of [jamsinclair/open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks),
  originally derived from tanos.co.uk.
- These are a community reconstruction, not an official list: 人気 and 健康 are
  placed at N3, where most textbooks teach them earlier. The checks use them to
  *report*, never to reject.

## `jlpt/kanji-levels.json`

`{ "levels": { "人": 5, … }, "frequency": { "人": 1, … } }` — `levels` maps a kanji
to 5 (N5) … 1 (N1); `frequency` is the kanji's rank in the AnchorI set (1 = the
most common).

Levels are the union of two community extracts that agree on all 1,964 kanji they
share, so the merge only adds coverage:

- [AnchorI/jlpt-kanji-dictionary](https://github.com/AnchorI/jlpt-kanji-dictionary)
  (MIT) — the `N5`…`N1` labels and frequency ranks
- [christianytan/jlpt_kanji_json_msgpack](https://github.com/christianytan/jlpt_kanji_json_msgpack)
  — levels derived from KANJIDIC/JMdict (EDRDG, CC BY-SA 4.0) and Jonathan Waller's
  JLPT resources

Regenerate with `node scripts/build-kanji-levels.mjs <anchor.json> <other.json>`;
the download commands are in that script's header.

## `patterns.json`

The 35 sentence patterns from the Japanese Sentence Structure app (MIT), reduced to
what the checks need: `id`, `number`, `level`, `category`, `name`, `meaning`,
`structure`, `particles`, `minSentences`.

`level` and `minSentences` are this project's judgements, not the app's: which JLPT
level each pattern belongs to (13 × N5, 14 × N4, 8 × N3), and how many sentences a
pattern needs before it counts as covered. Adjust them here, not in the code.
