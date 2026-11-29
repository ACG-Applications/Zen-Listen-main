export interface FuriganaSegment {
  /** Literal text, rendered as-is. */
  text: string;
  /** Kana reading, rendered above `text`, when the text is a kanji run. */
  reading?: string;
}

const KANJI = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
const KANJI_RUN = new RegExp(KANJI.source + "+", "g");

interface Group {
  /** Literal text before the annotated run. */
  lead: string;
  /** The kanji run the reading belongs to, or "" when the bracket had none. */
  kanji: string;
  /** Literal text after the annotated run. */
  tail: string;
  /** Reading for `kanji`, absent when the bracket had no kanji. */
  reading?: string;
}

/**
 * The bare parser: one entry per `base[reading]` group, keeping the base's lead
 * and tail separate so callers can tell "text before the kanji" from "text after
 * it" — which is what deciding whether a reading already includes the okurigana
 * depends on.
 */
function splitGroups(input: string): Group[] {
  const groups: Group[] = [];
  const pattern = /([^\[]*)\[([^\]]+)\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    const gap = input.slice(lastIndex, match.index);
    const base = match[1];
    const reading = match[2];
    const runs = base.match(KANJI_RUN);
    const kanji = runs?.[runs.length - 1];

    if (!kanji) {
      groups.push({ lead: gap + base, kanji: "", tail: "" });
    } else {
      const start = base.lastIndexOf(kanji);
      groups.push({
        lead: gap + base.slice(0, start),
        kanji,
        tail: base.slice(start + kanji.length),
        reading,
      });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    groups.push({ lead: input.slice(lastIndex), kanji: "", tail: "" });
  }
  return groups;
}

/**
 * Parses the sentence banks' inline annotation format, e.g.
 * `"電子[でんし]レンジで温[あたた]めます"`.
 *
 * A reading always belongs to the kanji run *immediately before* the opening
 * bracket — not to the first kanji run in the text before it. In
 * `"レンジで温[あたた]"` that is 温, while レンジで stays literal. A bracket with
 * no kanji in front of it is dropped: there is nothing to put the reading above.
 */
export function parseFurigana(input: string): FuriganaSegment[] {
  const segments: FuriganaSegment[] = [];
  for (const group of splitGroups(input)) {
    if (group.lead) segments.push({ text: group.lead });
    if (group.kanji) {
      segments.push(
        group.reading
          ? { text: group.kanji, reading: group.reading }
          : { text: group.kanji },
      );
    }
    if (group.tail) segments.push({ text: group.tail });
  }
  return segments;
}

/**
 * The kana to hand a speech engine for an annotated string.
 *
 * Readings replace the kanji they annotate and literal kana stays. One detail
 * matters: some annotations fold the trailing okurigana into the reading
 * (`少し[すこし]`), others leave it outside (`少[すこ]し`). Reading and tail come
 * from the same bracket group, so overlap there is always deliberate — whereas
 * an overlap with the *next* group is a coincidence (`新幹線[しんかんせん]は速[はや]`
 * must keep that は), which is why nothing before a group is ever dropped.
 */
export function furiganaToKana(input: string): string {
  let out = "";
  for (const { lead, kanji, tail, reading } of splitGroups(input)) {
    out += lead;
    if (kanji) out += reading ?? kanji;
    if (tail && !(reading && reading.endsWith(tail))) out += tail;
  }
  return out;
}
