export interface FuriganaSegment {
  /** Literal text, rendered as-is. */
  text: string;
  /** Kana reading, rendered above `text`, when the text is a kanji run. */
  reading?: string;
}

const KANJI = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

/**
 * Parses the sentence banks' inline annotation format, e.g.
 * `"電子[でんし]レンジで温[あたた]めます"`.
 *
 * A reading always belongs to the kanji run *immediately before* the opening
 * bracket — not to the first kanji run in the text before it. In
 * `"レンジで温[あたた]"` that is 温, while レンジで stays literal. Annotating the
 * first run instead (the previous behaviour) showed あたた above 電子 and left
 * 温 bare. A bracket with no kanji in front of it is dropped: there is nothing
 * to put the reading above.
 */
export function parseFurigana(input: string): FuriganaSegment[] {
  const segments: FuriganaSegment[] = [];

  const pushText = (text: string) => {
    if (text) segments.push({ text });
  };

  const pattern = /([^\[]*)\[([^\]]+)\]/g;
  const kanjiRun = new RegExp(KANJI.source + "+", "g");

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    // Literal text before this annotated group.
    pushText(input.slice(lastIndex, match.index));

    const base = match[1];
    const reading = match[2];
    const runs = base.match(kanjiRun);
    const kanji = runs?.[runs.length - 1];

    if (!kanji) {
      pushText(base);
    } else {
      const start = base.lastIndexOf(kanji);
      pushText(base.slice(0, start));
      segments.push({ text: kanji, reading });
      pushText(base.slice(start + kanji.length));
    }

    lastIndex = pattern.lastIndex;
  }

  // Trailing text after the last group.
  pushText(input.slice(lastIndex));

  return segments;
}
