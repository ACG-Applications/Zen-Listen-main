/**
 * Voice selection for speech synthesis.
 *
 * Kept as pure functions over a structural subset of SpeechSynthesisVoice so the
 * resolution rules can be tested without a DOM (see the voice tests).
 */

export interface VoiceLike {
  voiceURI: string;
  name: string;
  lang: string;
  /** false = network/cloud voice (e.g. Chrome's Google 日本語, Edge Natural voices). */
  localService: boolean;
}

/** Sentinel for "let the browser decide"; also the empty select value. */
export const AUTOMATIC = "";

export type ResolutionReason =
  | "automatic" // nothing chosen, or the chosen voice is no longer installed
  | "selected" // the chosen voice is usable right now
  | "offline-substitute" // chosen voice is online-only and we are offline; used a local one
  | "online-unavailable"; // chosen voice is online-only, offline, and nothing local exists

export interface ResolvedVoice {
  /** Voice to hand to the utterance, or null to leave it to the browser. */
  voice: VoiceLike | null;
  reason: ResolutionReason;
}

const isJapanese = (voice: VoiceLike): boolean =>
  voice.lang.toLowerCase().startsWith("ja");

/**
 * Windows ships Sayaka/Haruka/Ayumi/Ichiro, macOS has Kyoko, iOS Kyoko/Otoya.
 * Order matters: Sayaka first because it is what the app's fallback names.
 */
const OFFLINE_PREFERENCE = [
  /sayaka/i,
  /kyoko/i,
  /haruka/i,
  /ayumi/i,
  /ichiro/i,
  /otoya/i,
];

/** Japanese voices only, local (offline-capable) first, then alphabetical. */
export function japaneseVoices(voices: readonly VoiceLike[]): VoiceLike[] {
  return voices
    .filter(isJapanese)
    .slice()
    .sort((a, b) => {
      if (a.localService !== b.localService) return a.localService ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
}

/** Best voice that works with no connection, or null if there is none. */
export function preferredOfflineVoice(
  voices: readonly VoiceLike[],
): VoiceLike | null {
  const local = japaneseVoices(voices).filter((voice) => voice.localService);
  for (const preference of OFFLINE_PREFERENCE) {
    const match = local.find((voice) => preference.test(voice.name));
    if (match) return match;
  }
  return local[0] ?? null;
}

/**
 * Display label without the locale tail, which every voice already shares:
 * "Microsoft Sayaka - Japanese (Japan)" -> "Microsoft Sayaka".
 */
export function voiceLabel(voice: VoiceLike): string {
  return voice.name
    .replace(/\s*-\s*Japanese.*$/i, "")
    .replace(/\s*\(Japan\)$/i, "")
    .trim();
}

/**
 * Picks the voice for the next utterance.
 *
 * `voiceURI` is the primary key because names are localised ("Microsoft Sayaka -
 * Japanese (Japan)" vs "... (日本)"), but browsers do change URIs across releases,
 * so `selectedName` is a second chance before giving up and using the default.
 */
export function resolveVoice({
  voices,
  selectedURI,
  selectedName,
  online,
}: {
  voices: readonly VoiceLike[];
  selectedURI: string;
  selectedName?: string;
  online: boolean;
}): ResolvedVoice {
  if (!selectedURI && !selectedName) {
    // Automatic normally means "leave it to the browser", but a browser whose
    // ja-JP default is a cloud voice (Edge's Natural voices, Chrome's Google one)
    // cannot speak at all while offline, so prefer a local voice up front instead
    // of burning a failed attempt first.
    const local = online ? null : preferredOfflineVoice(voices);
    return local
      ? { voice: local, reason: "offline-substitute" }
      : { voice: null, reason: "automatic" };
  }

  const chosen =
    voices.find((voice) => voice.voiceURI === selectedURI) ??
    (selectedName
      ? voices.find((voice) => voice.name === selectedName)
      : undefined);

  // Uninstalled, or a different browser/device: fall back to Automatic rather
  // than silently keeping a dead choice.
  if (!chosen) return { voice: null, reason: "automatic" };

  if (chosen.localService || online) return { voice: chosen, reason: "selected" };

  // Online-only voice while offline: substitute a local one when we can.
  const fallback = preferredOfflineVoice(voices);
  if (fallback) return { voice: fallback, reason: "offline-substitute" };

  // Nothing local to fall back to. Keep the chosen voice: `navigator.onLine` is
  // often wrong, so the attempt may still work, and it is the best we have.
  return { voice: chosen, reason: "online-unavailable" };
}
