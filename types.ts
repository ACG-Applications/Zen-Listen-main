export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

/**
 * Sentence-bank data conventions.
 *
 * The banks live in sentenceBank.ts (N5) and sentenceBankN{1..4}.ts. These rules
 * are what the renderer and the practice behaviour rely on:
 *
 * `kanji`     The sentence as displayed: its own kanji and katakana, no readings.
 *
 * `furigana`  Inline annotation in `base[reading]` form. A reading belongs to the
 *             kanji run immediately before the opening bracket, not to the first
 *             kanji in the text: `電子[でんし]レンジで温[あたた]めます` puts でんし
 *             over 電子 and あたた over 温, while `レンジで` stays bare. Katakana
 *             never takes a reading, and stripping every `[...]` must reproduce
 *             `kanji` exactly; a bracket with no kanji in front of it is dropped
 *             rather than rendered.
 *
 * `kana`      Flat transcription of the whole sentence: kanji replaced by their
 *             readings, katakana kept as katakana (コーヒー stays コーヒー, not
 *             こーひー), long-vowel marks preserved. This is what the speech engine
 *             is given (Speak: Kana), so it is the single source of pronunciation;
 *             `npm run check:banks` asserts it still matches the furigana.
 *
 * `wordBank`  The chunks a learner taps to rebuild `kanji`, each following the same
 *             `furigana` rules. Chunks whose `ja` appears in `kanji` are correct
 *             answers, the rest are distractors.
 *
 * `pattern`   Optional id from `data/patterns.json` (p1…p35), tagging which of the
 *             35 sentence patterns this sentence practises. The pattern coverage
 *             report reads it; a sentence without one is simply untagged.
 */

export interface WordChunk {
  /** Chunk text as displayed. */
  ja: string;
  /** Inline readings; same rules as JapaneseSentence["furigana"]. */
  furigana: string;
  /** English gloss. "?" means the chunk has no gloss to show. */
  en: string;
}

export interface JapaneseSentence {
  /** The sentence as displayed. */
  kanji: string;
  /** Flat all-kana transcription; katakana preserved. */
  kana: string;
  /** Inline readings: each reading binds to the kanji run before its bracket. */
  furigana: string;
  translation: string;
  /**
   * Optional note for sentences whose chunk glosses do not add up to the
   * translation — an idiom, or a word used in a non-literal sense. Shown under
   * the English after a reveal. Keep it to one sentence: it is a key, not an essay.
   */
  nuance?: string;
  /**
   * Two wrong English readings, for the comprehension check. They should differ
   * from the translation in subject, tense, polarity or one key detail — never by
   * swapping in an unrelated topic, which lets the learner eliminate on sight.
   */
  distractors?: [string, string];
  wordBank: WordChunk[];
  /** Optional pattern id (p1…p35) from data/patterns.json. */
  pattern?: string;
  audioBase64?: string; // Optional: stores the saved Gemini audio
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  LISTENING = 'LISTENING',
  FINISHED = 'FINISHED',
}
