import type { JapaneseSentence, WordChunk } from "../types";
import { furiganaToKana } from "./furigana";

/**
 * What we hand the speech engine.
 *
 * `kana` sends the sentence's verified reading, so the engine cannot mispronounce
 * a kanji — Windows' Sayaka, for instance, reads 涼 as りょう instead of すず.
 * `kanji` sends the original text, which some voices phrase more naturally.
 */
export type SpeechScript = "kana" | "kanji";

const STORAGE_KEY = "zen-listen:speechScript";

export function loadSpeechScript(): SpeechScript {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "kana" || raw === "kanji") return raw;
  } catch {
    /* ignore */
  }
  return "kana";
}

export function saveSpeechScript(script: SpeechScript): void {
  try {
    localStorage.setItem(STORAGE_KEY, script);
  } catch {
    /* ignore */
  }
}

export function sentenceSpeech(
  sentence: JapaneseSentence,
  script: SpeechScript,
): string {
  if (script === "kanji") return sentence.kanji;
  return sentence.kana || furiganaToKana(sentence.furigana) || sentence.kanji;
}

/**
 * Kana that are written one way and said another when they stand alone as a
 * particle. A chunk on its own carries no sentence around it, so the engine reads
 * は as "ha"; these are the readings a speaker actually gives them.
 *
 * Exact matches only: は inside a word (こんにちは, では) is left alone, and the
 * sentence path is unaffected because its verified kana already supplies context.
 */
const PARTICLE_READINGS: Record<string, string> = {
  は: "わ",
  へ: "え",
  を: "お",
};

export function wordSpeech(chunk: WordChunk, script: SpeechScript): string {
  const text =
    script === "kanji"
      ? chunk.ja
      : furiganaToKana(chunk.furigana) || chunk.ja;
  return PARTICLE_READINGS[text] ?? text;
}
