import { useCallback, useEffect, useMemo, useState } from "react";
import {
  japaneseVoices,
  preferredOfflineVoice,
  resolveVoice,
  type ResolvedVoice,
  type VoiceLike,
} from "../services/voices";

const STORAGE_KEY = "zen-listen:voice";

interface StoredVoice {
  uri: string;
  name: string;
}

const readStoredVoice = (): StoredVoice | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredVoice>;
    if (typeof parsed?.uri !== "string" || !parsed.uri) return null;
    return { uri: parsed.uri, name: typeof parsed.name === "string" ? parsed.name : "" };
  } catch {
    return null;
  }
};

const writeStoredVoice = (value: StoredVoice | null) => {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* private mode / storage disabled — selection just won't persist */
  }
};

const listVoices = (): VoiceLike[] => {
  try {
    return window.speechSynthesis?.getVoices() ?? [];
  } catch {
    return [];
  }
};

/**
 * Japanese voices, the user's choice, and the voice the next utterance should
 * actually use.
 *
 * The browser populates its voice list asynchronously (Chrome returns [] on the
 * first call, Safari only after a gesture), so this listens for `voiceschanged`
 * and also re-checks shortly after mount.
 */
export function useVoice() {
  const [voices, setVoices] = useState<VoiceLike[]>(listVoices);
  const [ready, setReady] = useState(false);
  const [stored, setStored] = useState<StoredVoice | null>(readStoredVoice);
  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator === "undefined" ? true : navigator.onLine !== false,
  );

  useEffect(() => {
    const sync = () => {
      const next = listVoices();
      if (next.length > 0) setReady(true);
      setVoices((current) =>
        current.length === next.length &&
        current.every((voice, i) => voice.voiceURI === next[i]?.voiceURI)
          ? current
          : next,
      );
    };

    const synth = window.speechSynthesis;
    synth?.addEventListener?.("voiceschanged", sync);
    // Chrome can fire voiceschanged before the list is populated; check again.
    const timers = [300, 1200].map((ms) => window.setTimeout(sync, ms));
    // If nothing ever arrives, stop waiting so the UI can say there are no voices
    // instead of showing a permanently empty picker.
    const settle = window.setTimeout(() => setReady(true), 3000);
    sync();

    return () => {
      synth?.removeEventListener?.("voiceschanged", sync);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(settle);
    };
  }, []);

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  const select = useCallback((voiceURI: string) => {
    if (!voiceURI) {
      setStored(null);
      writeStoredVoice(null);
      return;
    }
    const match = listVoices().find((voice) => voice.voiceURI === voiceURI);
    const next = { uri: voiceURI, name: match?.name ?? "" };
    setStored(next);
    writeStoredVoice(next);
  }, []);

  const japanese = useMemo(() => japaneseVoices(voices), [voices]);

  const resolved = useMemo<ResolvedVoice>(
    () =>
      resolveVoice({
        voices,
        selectedURI: stored?.uri ?? "",
        selectedName: stored?.name,
        online,
      }),
    [voices, stored, online],
  );

  return {
    /** Japanese voices only, offline-capable first. */
    voices: japanese,
    /** True once the browser has answered (or we have waited long enough) so the
     *  UI can distinguish "still loading" from "this browser has none". */
    ready,
    /** Best voice that works without a connection, for retry-after-network-error. */
    offlineFallback: useMemo(() => preferredOfflineVoice(voices), [voices]),
    /** True when at least one offline-capable Japanese voice is installed. */
    hasOfflineVoice: useMemo(() => preferredOfflineVoice(voices) !== null, [voices]),
    selectedURI: stored?.uri ?? "",
    selectedName: stored?.name ?? "",
    select,
    resolved,
    online,
  };
}
