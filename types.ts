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
 *             こーひー), long-vowel marks preserved. Nothing in the UI reads it
 *             yet; it is kept correct so a typing or reading mode can use it.
 *
 * `wordBank`  The chunks a learner taps to rebuild `kanji`, each following the same
 *             `furigana` rules. Chunks whose `ja` appears in `kanji` are correct
 *             answers, the rest are distractors.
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
  wordBank: WordChunk[];
  audioBase64?: string; // Optional: stores the saved Gemini audio
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  LISTENING = 'LISTENING',
  FINISHED = 'FINISHED',
}
