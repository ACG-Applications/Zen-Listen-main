import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { getShuffledBank, shuffle } from "./services/sentenceService";
import { parseFurigana } from "./services/furigana";
import { AUTOMATIC, voiceLabel, type VoiceLike } from "./services/voices";
import {
  MISS_GAP,
  SET_SIZES,
  createStudySet,
  deckAfterAnswer,
  deckForSet,
  dueSentences,
  insertWithGap,
  isSetComplete,
  loadSetSize,
  loadStudySet,
  saveSetSize,
  saveStudySet,
  setMasteredCount,
  type StudySet,
} from "./services/study";
import { countMastered, REVIEW_INTERVAL_DAYS } from "./services/progress";
import {
  backupFilename,
  buildBackup,
  parseBackup,
} from "./services/backup";
import {
  loadSpeechScript,
  saveSpeechScript,
  sentenceSpeech,
  wordSpeech,
  type SpeechScript,
} from "./services/speech";
import patternData from "./data/patterns.json";
import { useVoice } from "./hooks/useVoice";
import { useProgress } from "./hooks/useProgress";
import { useRecorder } from "./hooks/useRecorder";
import { JapaneseSentence, AppState, JLPTLevel, WordChunk } from "./types";

const SLOW_AUDIO_RATE = 0.6;
const NORMAL_AUDIO_RATE = 1.0;

/**
 * `?pattern=p12` restricts the session to that pattern's sentences. It exists so a
 * new batch can be reviewed without playing a whole level; the pattern field is
 * otherwise invisible in the UI.
 */
const PATTERN_FILTER =
  typeof window === "undefined"
    ? null
    : new URLSearchParams(window.location.search).get("pattern");

/** The level a filtered pattern belongs to, so ?pattern=p12 opens N4 by itself. */
const PATTERN_LEVEL: JLPTLevel | null = PATTERN_FILTER
  ? ((patternData.patterns.find((pattern) => pattern.id === PATTERN_FILTER)
      ?.level as JLPTLevel) ?? null)
  : null;

const JLPT_LEVELS: JLPTLevel[] = ["N5", "N4", "N3", "N2", "N1"];

interface EphemeralRecordings {
  before?: string; // data URL, pre-solve "first impression"
  after?: string; // data URL, post-solve "shadow"
}

const THEME_STORAGE_KEY = "zen-listen:theme";
type Theme = "light" | "dark";

// Saved choice wins; otherwise follow the OS preference (the inline script in
// index.html has already applied it to <html> before first paint).
const readInitialTheme = (): Theme => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* ignore */
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12 3v1.5M12 19.5V21M4.5 12H3m18 0h-1.5M6.34 6.34 5.28 5.28m13.44 13.44-1.06-1.06M17.66 6.34l1.06-1.06M5.28 18.72l1.06-1.06M12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Z"
    />
  </svg>
);

const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
    />
  </svg>
);

const FuriganaText = ({
  text,
  showFurigana,
}: {
  text: string;
  showFurigana: boolean;
}) => (
  <>
    {parseFurigana(text).map((segment, index) =>
      segment.reading ? (
        <ruby
          key={index}
          className="mx-0 text-inherit"
          style={{ rubyAlign: "start", rubyPosition: "over" }}
        >
          {segment.text}
          <rt
            className={`text-[0.55em] font-bold text-red-600 dark:text-red-400 transition-all duration-300 ${showFurigana ? "opacity-100" : "opacity-0 overflow-hidden"}`}
            style={{ lineHeight: "1.6", paddingBottom: "2px" }}
          >
            {segment.reading}
          </rt>
        </ruby>
      ) : (
        <span key={index} className="text-inherit">
          {segment.text}
        </span>
      ),
    )}
  </>
);

const Toggle = ({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) => (
  <label className="flex items-center cursor-pointer space-x-3 group">
    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted group-hover:text-black dark:group-hover:text-ink transition-colors">
      {label}
    </span>
    <div className="relative">
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={onChange}
      />
      <div
        className={`block w-10 h-6 rounded-full transition-colors ${checked ? "bg-black dark:bg-blue-500" : "bg-gray-200 dark:bg-white/20"}`}
      ></div>
      <div
        className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${checked ? "translate-x-4" : ""}`}
      ></div>
    </div>
  </label>
);

const VoicePicker = ({ voice }: { voice: ReturnType<typeof useVoice> }) => (
  <div className="flex flex-col items-end space-y-1">
    <div className="flex items-center space-x-3">
      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted">
        Voice
      </span>
      <select
        value={voice.selectedURI}
        onChange={(event) => voice.select(event.target.value)}
        aria-label="Speech voice"
        className="max-w-[9rem] cursor-pointer truncate border-b border-line-2 bg-transparent pb-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500 transition-colors hover:text-black focus:outline-none dark:text-muted dark:hover:text-ink"
      >
        <option value={AUTOMATIC}>Automatic</option>
        {voice.voices.map((item) => (
          <option key={item.voiceURI} value={item.voiceURI}>
            {voiceLabel(item)}
            {item.localService ? "" : " · online"}
          </option>
        ))}
      </select>
    </div>

    {voice.resolved.reason === "offline-substitute" &&
      voice.resolved.voice && (
        <p className="text-[10px] text-gray-500 dark:text-muted">
          Offline — using {voiceLabel(voice.resolved.voice)}
        </p>
      )}
    {voice.resolved.reason === "online-unavailable" && (
      <p className="text-[10px] text-gray-500 dark:text-muted">
        Offline — this voice needs a connection
      </p>
    )}
    {voice.ready && voice.voices.length === 0 && (
      <p className="text-[10px] text-gray-500 dark:text-muted">
        No Japanese voices in this browser
      </p>
    )}
  </div>
);

const SetSizePicker = ({
  value,
  onChange,
}: {
  value: number;
  onChange: (size: number) => void;
}) => (
  <div className="flex items-center space-x-3">
    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted">
      Set
    </span>
    <select
      value={value === Infinity ? "all" : String(value)}
      onChange={(event) =>
        onChange(
          event.target.value === "all" ? Infinity : Number(event.target.value),
        )
      }
      aria-label="Sentences per study set"
      title="Sentences per study set"
      className="max-w-[9rem] cursor-pointer truncate border-b border-line-2 bg-transparent pb-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500 transition-colors hover:text-black focus:outline-none dark:text-muted dark:hover:text-ink"
    >
      {SET_SIZES.map((size) => (
        <option
          key={String(size)}
          value={size === Infinity ? "all" : String(size)}
        >
          {size === Infinity ? "All" : size}
        </option>
      ))}
    </select>
  </div>
);

const SpeechPicker = ({
  value,
  onChange,
}: {
  value: SpeechScript;
  onChange: (script: SpeechScript) => void;
}) => (
  <div className="flex items-center space-x-3">
    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-muted">
      Speak
    </span>
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as SpeechScript)}
      aria-label="What is sent to the voice"
      title="Kana sends the verified reading, so kanji cannot be misread; Kanji sends the original text"
      className="max-w-[9rem] cursor-pointer truncate border-b border-line-2 bg-transparent pb-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500 transition-colors hover:text-black focus:outline-none dark:text-muted dark:hover:text-ink"
    >
      <option value="kana">Kana</option>
      <option value="kanji">Kanji</option>
    </select>
  </div>
);

/** Set progress as a rail on desktop, with the level total as plain counters. */
const ProgressRail = ({
  level,
  setMastered,
  setTotal,
  label,
  solves,
  mastered,
  total,
  assisted,
  setAssisted,
  due,
  reviewing,
  onSave,
  onLoad,
  onReview,
}: {
  level: JLPTLevel;
  setMastered: number;
  setTotal: number;
  label: string;
  solves?: number;
  mastered: number;
  total: number;
  /** Level sentences answered correctly with the readings visible. */
  assisted: number;
  /** Assisted answers given in the set being worked through now. */
  setAssisted: number;
  due: number;
  reviewing: boolean;
  onSave: () => void;
  onLoad: () => void;
  onReview: () => void;
}) => {
  if (setTotal === 0) return null;
  const pct = Math.round((setMastered / setTotal) * 100);
  const masteredPct = total > 0 ? Math.round((mastered / total) * 100) : 0;
  const assistedPct = total > 0 ? Math.round(((mastered + assisted) / total) * 100) : 0;
  const summary = `${setMastered} of ${setTotal} in this ${label}, ${mastered} of ${total} ${level} mastered${assisted > 0 ? `, ${assisted} assisted` : ""}${due > 0 ? `, ${due} due for review` : ""}`;
  const action =
    "text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-black dark:text-muted dark:hover:text-ink";
  return (
    <div
      className="fixed left-3 top-1/2 z-20 hidden w-16 -translate-y-1/2 flex-col items-center gap-2 lg:flex"
      title={summary}
      aria-label={summary}
    >
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-muted">
        {level}
      </span>
      <div className="relative h-40 w-1.5 overflow-hidden rounded-full bg-line-2 dark:bg-white/10">
        <div
          className="absolute inset-x-0 bottom-0 rounded-full bg-green-500/80 transition-[height] duration-700 dark:bg-green-400/70"
          style={{ height: `${pct}%` }}
        />
      </div>
      <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.1em] tabular-nums text-gray-500 dark:text-muted">
        {setMastered}/{setTotal} {label}
      </span>
      {setAssisted > 0 && (
        <span
          className="whitespace-nowrap text-[10px] tabular-nums text-amber-600 dark:text-amber-400"
          title="Correct answers in this set given with the readings visible — they do not count as mastery"
        >
          {setAssisted} assisted
        </span>
      )}
      {solves !== undefined && (
        <span className="whitespace-nowrap text-[10px] tabular-nums text-gray-500 dark:text-muted">
          {solves} solves
        </span>
      )}

      {/* Level bar: solid green is mastered, the amber band above it is
          assisted — reached, but not yet earned cleanly. */}
      <div
        className="relative h-24 w-1.5 overflow-hidden rounded-full bg-line-2 dark:bg-white/10"
        title={`${mastered} of ${total} ${level} mastered${assisted > 0 ? `, ${assisted} assisted` : ""}`}
      >
        <div
          className="absolute inset-x-0 bottom-0 bg-amber-500/70 transition-[height] duration-700 dark:bg-amber-400/60"
          style={{ height: `${assistedPct}%` }}
        />
        <div
          className="absolute inset-x-0 bottom-0 bg-green-500/80 transition-[height] duration-700 dark:bg-green-400/70"
          style={{ height: `${masteredPct}%` }}
        />
      </div>
      <span className="whitespace-nowrap text-[10px] tabular-nums text-gray-500 dark:text-muted">
        {mastered}/{total} mastered
      </span>
      {assisted > 0 && (
        <span
          className="whitespace-nowrap text-[10px] tabular-nums text-amber-600 dark:text-amber-400"
          title="Answered correctly with the readings visible — they return for a clean recall"
        >
          {assisted} assisted
        </span>
      )}

      {!reviewing && due > 0 && (
        <button
          onClick={onReview}
          title="Review the sentences that are due"
          className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.15em] text-green-600 transition-colors hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
        >
          {due} due
        </button>
      )}

      <div className="mt-1 h-px w-6 bg-line-2 dark:bg-white/15" />

      <button
        onClick={onSave}
        title="Export progress to a file"
        aria-label="Export progress to a file"
        className={action}
      >
        Save
      </button>
      <button
        onClick={onLoad}
        title="Import progress from a file"
        aria-label="Import progress from a file"
        className={action}
      >
        Load
      </button>
    </div>
  );
};

const HistoryNav = ({
  canGoBack,
  isViewingHistory,
  onPrev,
  onNext,
}: {
  canGoBack: boolean;
  isViewingHistory: boolean;
  onPrev: () => void;
  onNext: () => void;
}) => {
  const pill =
    "flex items-center space-x-1.5 rounded-full border px-4 py-2.5 shadow-sm transition-all duration-300 active:scale-90 text-[10px] font-bold uppercase tracking-[0.2em]";
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onPrev}
        disabled={!canGoBack}
        aria-label="Review the previous sentence"
        className={`${pill} ${
          canGoBack
            ? "border-line bg-surface text-gray-500 hover:border-line-2 hover:text-black hover:shadow-md dark:text-muted dark:hover:text-ink"
            : "pointer-events-none opacity-0"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        <span>Review</span>
      </button>

      {isViewingHistory && (
        <button
          onClick={onNext}
          aria-label="Next saved sentence"
          className={`${pill} border-line bg-surface text-gray-500 hover:border-line-2 hover:text-black hover:shadow-md dark:text-muted dark:hover:text-ink`}
        >
          <span>Next</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

const WordBlock = ({
  chunk,
  showEigo,
  showWordFurigana,
  onClick,
  variant = "available",
}: {
  chunk: WordChunk;
  showEigo: boolean;
  showWordFurigana: boolean;
  onClick: () => void;
  variant?: "available" | "selected" | "correct";
}) => {
  const hasFurigana = chunk.furigana.includes("[");
  const showTooltip =
    (showEigo && chunk.en !== "?") || (showWordFurigana && hasFurigana);

  const buttonClasses = {
    available:
      "bg-surface border-line text-gray-700 dark:text-body hover:border-line-2 hover:shadow hover:text-black dark:hover:text-ink",
    selected: "bg-raised border-line-2 text-black dark:text-ink hover:bg-line",
    correct: "bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/30 text-green-600 dark:text-green-300 cursor-default",
  }[variant];

  return (
    <div className="relative group hover:z-50">
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-surface border border-line-2 shadow-xl rounded-lg p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 flex flex-col items-center gap-1">
          {showWordFurigana && hasFurigana && (
            <div className="text-base font-semibold">
              <FuriganaText text={chunk.furigana} showFurigana={true} />
            </div>
          )}

          {showEigo && chunk.en !== "?" && (
            <div className="text-xs text-gray-600 dark:text-body font-medium">{chunk.en}</div>
          )}

          <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-surface" />
        </div>
      )}

      <button
        onClick={onClick}
        disabled={variant === "correct" && !onClick}
        className={`px-5 py-3 rounded-xl border text-xl font-medium shadow-sm transition-all active:scale-95 ${buttonClasses}`}
      >
        {chunk.ja}
      </button>
    </div>
  );
};

const App: React.FC = () => {
  // A stored set also tells us which level and size to reopen on.
  const [initialSet] = useState<StudySet | null>(() => loadStudySet());

  const [level, setLevel] = useState<JLPTLevel>(
    PATTERN_LEVEL ?? initialSet?.level ?? "N5",
  );
  const [sentence, setSentence] = useState<JapaneseSentence | null>(null);

  const [showFurigana, setShowFurigana] = useState(true);
  const [isSlowAudio, setIsSlowAudio] = useState(false);
  const [enableWordAudio, setEnableWordAudio] = useState(false);
  /** Comprehension check: pick the English that matches what was heard. */
  const [comprehensionOn, setComprehensionOn] = useState(
    () => localStorage.getItem("zen-listen:comprehension") === "1",
  );
  const [compPick, setCompPick] = useState<number | null>(null);
  const [compOptions, setCompOptions] = useState<
    { text: string; correct: boolean }[] | null
  >(null);
  const [showEigo, setShowEigo] = useState(false);
  const [showWordFurigana, setShowWordFurigana] = useState(false);
  /**
   * Readings peeked at during the current attempt. Peeking is allowed, but it is
   * a deliberate act with a price: a correct answer given while it is on is
   * recorded as assisted and cannot advance the streak.
   */
  const [peeked, setPeeked] = useState(false);
  /** Assisted answers given in the set currently being worked through. */
  const [sessionAssisted, setSessionAssisted] = useState(0);
  /** True when at least one chunk in this sentence carries a reading to peek at. */
  const hasReadings = !!sentence &&
    (sentence.wordBank || []).some((c) => c.furigana.includes("["));
  const [showTranslation, setShowTranslation] = useState(false);

  const [selectedWords, setSelectedWords] = useState<WordChunk[]>([]);
  const [availableWords, setAvailableWords] = useState<WordChunk[]>([]);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [isCorrect, setIsCorrect] = useState(false);
  const [history, setHistory] = useState<JapaneseSentence[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);

  // DECK STATE — held in a ref so callbacks never read a stale deck.
  const deckRef = useRef<JapaneseSentence[]>([]);
  const bankCacheRef = useRef<Partial<Record<JLPTLevel, JapaneseSentence[]>>>({});
  const [bank, setBank] = useState<{
    level: JLPTLevel;
    sentences: JapaneseSentence[];
  } | null>(null);
  const [setSize, setSetSize] = useState<number>(
    initialSet?.size ?? loadSetSize,
  );
  const [speechScript, setSpeechScript] =
    useState<SpeechScript>(loadSpeechScript);
  const [isRevealed, setIsRevealed] = useState(false);
  const [setRecord, setSetRecord] = useState<StudySet | null>(initialSet);
  const setRecordRef = useRef<StudySet | null>(initialSet);
  const [setComplete, setSetComplete] = useState(false);
  /** Short-lived message under the title after Save/Load. */
  const [transferNote, setTransferNote] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Review session: due sentences, worked through one at a time.
  const [isReviewing, setReviewing] = useState(false);
  const [reviewTotal, setReviewTotal] = useState(0);
  const [reviewDone, setReviewDone] = useState(0);
  const reviewQueueRef = useRef<JapaneseSentence[]>([]);
  const [reviewPrompt, setReviewPrompt] = useState(false);

  const [recording, setRecording] = useState<EphemeralRecordings>({});
  const [isSequencePlaying, setIsSequencePlaying] = useState(false);
  const [shadowOpen, setShadowOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem("zen-listen:shadowOpen") === "1";
    } catch {
      return false;
    }
  });
  const [isHowToOpen, setIsHowToOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const voice = useVoice();
  const {
    map: progressMap,
    record: recordProgress,
    reset: resetProgress,
    merge: mergeProgressMap,
    getMap: getProgressMap,
  } = useProgress();
  const recorder = useRecorder();

  const initialBankRef = useRef<WordChunk[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem("zen-listen:shadowOpen", shadowOpen ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [shadowOpen]);

  // Every new sentence starts with its readings hidden again.
  useEffect(() => {
    setPeeked(false);
    setCompPick(null);
    setCompOptions(
      sentence && sentence.distractors
        ? shuffle(
            [sentence.translation, ...sentence.distractors].map((text, i) => ({
              text,
              correct: i === 0,
            })),
          )
        : null,
    );
  }, [sentence]);

  useEffect(() => {
    try {
      localStorage.setItem("zen-listen:comprehension", comprehensionOn ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [comprehensionOn]);

  // Apply the theme class, persist the choice and keep the PWA/status-bar colour
  // in sync so the browser chrome matches the page.
  useEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDark ? "#090c11" : "#f6f1e6");
  }, [theme]);

  // Save/Load feedback clears itself; there is nowhere else to put a toast.
  useEffect(() => {
    if (!transferNote) return;
    const timer = window.setTimeout(() => setTransferNote(null), 6000);
    return () => window.clearTimeout(timer);
  }, [transferNote]);

  // Handle Esc key for closing modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsHowToOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const playSuccessSound = useCallback(() => {
    if (!audioContextRef.current)
      audioContextRef.current = new (
        window.AudioContext || (window as any).webkitAudioContext
      )();
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  }, []);

  const speak = useCallback(
    (text: string, rate: number = 0.9) => {
      if (!text) return;
      if (document.hidden) return;

      const synth = window.speechSynthesis;
      synth.cancel();

      const utter = (voiceToUse: VoiceLike | null, allowRetry: boolean) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "ja-JP";
        utterance.rate = rate;
        if (voiceToUse) utterance.voice = voiceToUse as SpeechSynthesisVoice;

        if (allowRetry) {
          utterance.onerror = (event: SpeechSynthesisErrorEvent) => {
            // A cloud voice while offline fails with "network"; retry once on a
            // local voice so the sentence is still spoken.
            if (event.error !== "network") return;
            const fallback = voice.offlineFallback;
            if (fallback && fallback.voiceURI !== voiceToUse?.voiceURI) {
              utter(fallback, false);
            }
          };
        }

        synth.speak(utterance);
      };

      utter(voice.resolved.voice, true);
    },
    [voice.resolved.voice, voice.offlineFallback],
  );

  const getBank = useCallback(async (targetLevel: JLPTLevel) => {
    const cached = bankCacheRef.current[targetLevel];
    if (cached) return cached;
    const loaded = await getShuffledBank(targetLevel);
    bankCacheRef.current[targetLevel] = loaded;
    return loaded;
  }, []);

  /** The set is both React state (for the rail) and a persisted record. */
  const applySetRecord = useCallback((next: StudySet | null) => {
    setRecordRef.current = next;
    setSetRecord(next);
    saveStudySet(next);
  }, []);

  const initSession = useCallback(
    async (
      targetLevel: JLPTLevel = level,
      size: number = setSize,
      forceNewSet = false,
    ) => {
      window.speechSynthesis.cancel();

      // Starting a study session always leaves review mode.
      setReviewing(false);
      reviewQueueRef.current = [];
      setReviewTotal(0);
      setReviewDone(0);

      setAppState(AppState.LOADING);
      setSelectedWords([]);
      setAvailableWords([]);
      setIsCorrect(false);
      setIsRevealed(false);
      setHistoryIndex(null);
      setRecording({});
      setShowTranslation(false);
      setIsSequencePlaying(false);
      setSessionAssisted(0);

      try {
        const fullBank = await getBank(targetLevel);
        // QA affordance: ?pattern=p12 deals only that pattern's sentences, which is
        // how a batch of new content can be reviewed without playing a whole level.
        const filtered = PATTERN_FILTER
          ? fullBank.filter((s) => s.pattern === PATTERN_FILTER)
          : fullBank;
        const bankForSession = filtered.length > 0 ? filtered : fullBank;
        setBank({ level: targetLevel, sentences: bankForSession });
        const map = getProgressMap();

        if (forceNewSet) applySetRecord(null);

        // Resume the stored set when it still applies; otherwise deal a new one.
        // This is what makes a reload continue the same batch instead of re-dealing.
        let set = setRecordRef.current;
        if (!set || set.level !== targetLevel || set.size !== size) {
          set = createStudySet(bankForSession, map, targetLevel, size);
          applySetRecord(set);
          deckRef.current = [];
        }

        if (set.keys.length === 0) {
          // Whole level mastered: keep practising by reviewing everything again.
          deckRef.current = bankForSession;
          setSetComplete(false);
        } else if (isSetComplete(set, map, targetLevel)) {
          deckRef.current = [];
          setSetComplete(true);
          setSentence(null);
          setAppState(AppState.IDLE);
          return;
        } else {
          setSetComplete(false);
          if (deckRef.current.length === 0) {
            deckRef.current = deckForSet(bankForSession, set, map, targetLevel);
          }
          if (deckRef.current.length === 0) {
            // Set no longer resolvable (a sentence's text was edited?): re-deal.
            const fresh = createStudySet(bankForSession, map, targetLevel, size);
            applySetRecord(fresh);
            deckRef.current = fresh.keys.length
              ? deckForSet(bankForSession, fresh, map, targetLevel)
              : bankForSession;
          }
        }

        // Pop the first sentence off the deck
        const newSentence = deckRef.current[0];
        if (!newSentence) {
          setAppState(AppState.IDLE);
          return;
        }
        deckRef.current = deckRef.current.slice(1);

        setSentence(newSentence);
        const shuffledWords = shuffle(newSentence.wordBank || []);
        initialBankRef.current = [...shuffledWords];
        setAvailableWords(shuffledWords);
        setAppState(AppState.LISTENING);
      } catch (error) {
        console.error("Initialization error", error);
        setAppState(AppState.IDLE);
      }
    },
    [level, setSize, getBank, getProgressMap, applySetRecord],
  );

  /** Counts one answer against the current set's solve total. */
  const bumpSetSolves = useCallback(() => {
    const current = setRecordRef.current;
    if (!current) return;
    applySetRecord({ ...current, solves: current.solves + 1 });
  }, [applySetRecord]);

  const handleReset = () => {
    deckRef.current = [];
    initSession(level, setSize, true);
  };

  const handleNewSet = () => {
    setSetComplete(false);
    deckRef.current = [];
    initSession(level, setSize, true);
  };

  const handleLevelChange = (newLevel: JLPTLevel) => {
    if (newLevel === level) return;
    setLevel(newLevel);
    deckRef.current = []; // a new level starts a new set
    initSession(newLevel, setSize, true);
  };

  const handleSetSizeChange = (size: number) => {
    setSetSize(size);
    saveSetSize(size);
    deckRef.current = []; // a new set size starts a new set
    initSession(level, size, true);
  };

  const handleSpeechScriptChange = (script: SpeechScript) => {
    setSpeechScript(script);
    saveSpeechScript(script);
  };

  const handleResetProgress = () => {
    if (
      !window.confirm(
        "Reset all mastered progress? This cannot be undone.",
      )
    ) {
      return;
    }
    resetProgress();
    deckRef.current = [];
    applySetRecord(null);
    initSession(level, setSize, true);
  };

  /** Downloads the current progress as a small, versioned JSON file. */
  const handleSave = () => {
    try {
      const backup = buildBackup({
        progress: getProgressMap(),
        level,
        setSize,
      });
      const blob = new Blob([JSON.stringify(backup, null, 1)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = backupFilename();
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setTransferNote(`Saved ${backupFilename()}`);
    } catch {
      setTransferNote("Could not save your progress.");
    }
  };

  /** Merges a backup file into the current progress and restarts the session. */
  const handleLoadFile = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    // Reset first so choosing the same file twice still fires a change event.
    event.target.value = "";
    if (!file) return;

    let text: string;
    try {
      text = await file.text();
    } catch {
      setTransferNote("Could not read that file.");
      return;
    }

    const result = parseBackup(text);
    const loaded = result.backup;
    if (!loaded) {
      setTransferNote(result.error ?? "Could not load that file.");
      return;
    }

    mergeProgressMap(loaded.progress);
    const size = loaded.setSize;
    setLevel(loaded.level);
    setSetSize(size);
    saveSetSize(size);
    applySetRecord(null);
    deckRef.current = [];
    initSession(loaded.level, size, true);
    setTransferNote(`Loaded ${loaded.sentences} sentences · ${loaded.level}`);
  };

  /**
   * Review sitting: up to one set's worth of mastered sentences whose review
   * clock has run out. A correct answer re-arms the clock; revealing still
   * demotes the sentence back into the normal rotation.
   */
  const startReview = useCallback(async () => {
    setReviewPrompt(false);
    // Counts as today's nudge: finishing a capped sitting should not immediately
    // pop the prompt again for whatever is still due (the rail stays available).
    try {
      localStorage.setItem(
        "zen-listen:reviewSnoozedOn",
        new Date().toISOString().slice(0, 10),
      );
    } catch {
      /* ignore */
    }
    const fullBank = await getBank(level);
    const due = dueSentences(
      fullBank,
      getProgressMap(),
      level,
      Date.now(),
      setSize,
    );

    if (due.length === 0) {
      setTransferNote("Nothing is due for review right now.");
      return;
    }

    window.speechSynthesis.cancel();
    reviewQueueRef.current = due.slice(1);
    setReviewTotal(due.length);
    setReviewDone(0);
    setSetComplete(false);
    setReviewing(true);
    setHistoryIndex(null);
    setSelectedWords([]);
    setIsCorrect(false);
    setIsRevealed(false);
    setShowTranslation(false);
    setSentence(due[0]);
    const words = shuffle(due[0].wordBank || []);
    initialBankRef.current = [...words];
    setAvailableWords(words);
    setAppState(AppState.LISTENING);
  }, [level, setSize, getBank, getProgressMap]);

  const finishReview = useCallback(() => {
    setTransferNote(`Review complete · ${reviewTotal} sentences`);
    reviewQueueRef.current = [];
    deckRef.current = [];
    initSession(level, setSize);
  }, [initSession, level, reviewTotal, setSize]);

  const nextReview = useCallback(() => {
    const next = reviewQueueRef.current.shift();
    if (!next) {
      finishReview();
      return;
    }
    window.speechSynthesis.cancel();
    setHistoryIndex(null);
    setSelectedWords([]);
    setIsCorrect(false);
    setIsRevealed(false);
    setShowTranslation(false);
    setSentence(next);
    const words = shuffle(next.wordBank || []);
    initialBankRef.current = [...words];
    setAvailableWords(words);
    setAppState(AppState.LISTENING);
  }, [finishReview]);

  /** "Later" remembers today so the prompt does not reappear until tomorrow. */
  const snoozeReview = useCallback(() => {
    setReviewPrompt(false);
    try {
      localStorage.setItem(
        "zen-listen:reviewSnoozedOn",
        new Date().toISOString().slice(0, 10),
      );
    } catch {
      /* ignore */
    }
  }, []);

  const playAudio = useCallback(async () => {
    const activeSentence =
      historyIndex !== null ? history[historyIndex] : sentence;
    if (activeSentence) {
      speak(
        sentenceSpeech(activeSentence, speechScript),
        isSlowAudio ? SLOW_AUDIO_RATE : NORMAL_AUDIO_RATE,
      );
    }
  }, [history, historyIndex, sentence, isSlowAudio, speak, speechScript]);

  const playMySentence = () => {
    if (selectedWords.length === 0) return;
    const mySentence = selectedWords
      .map((w) => wordSpeech(w, speechScript))
      .join("");
    speak(mySentence, isSlowAudio ? SLOW_AUDIO_RATE : NORMAL_AUDIO_RATE);
  };

  const checkAnswer = (newSelectedWords: WordChunk[]) => {
    if (!sentence) return;

    const cleanRegex = /[.,\/#!$%\^&\*;:{}=\-_`~()！？。、（）\s]/g;
    const cleanTarget = sentence.kanji.replace(cleanRegex, "");
    const joinedUserWords = newSelectedWords
      .map((w) => w.ja)
      .join("")
      .replace(cleanRegex, "");

    if (joinedUserWords === cleanTarget) {
      // A correct recall advances the streak; once mastered the sentence leaves
      // the deck, otherwise it is re-queued a few places later.
      const streak = recordProgress(
        level,
        sentence.kanji,
        peeked ? "assisted" : "correct",
      );
      if (peeked) setSessionAssisted((n) => n + 1);
      if (isReviewing) {
        // Reviewing only re-arms the sentence's clock; it is already mastered.
        setReviewDone((done) => done + 1);
      } else {
        deckRef.current = deckAfterAnswer(deckRef.current, sentence, streak);
        bumpSetSolves();
      }

      setIsCorrect(true);
      setAppState(AppState.FINISHED);
      playSuccessSound();
      setHistory((prev) => [...prev, sentence]);

      // Auto-play sentence slightly after success chime
      setTimeout(
        () =>
          speak(
            sentenceSpeech(sentence, speechScript),
            isSlowAudio ? SLOW_AUDIO_RATE : NORMAL_AUDIO_RATE,
          ),
        400,
      );
    }
  };

  /**
   * Reveal instead of building the sentence. Counts as a miss so the mastery
   * streak means "recalled three times", not "seen three times", and puts the
   * sentence back near the front of the deck.
   */
  const handleReveal = () => {
    if (!sentence || isCorrect || isRevealed) return;
    recordProgress(level, sentence.kanji, "miss");
    if (isReviewing) {
      // Forgetting a mastered sentence demotes it back into the normal rotation.
      setReviewDone((done) => done + 1);
    } else {
      deckRef.current = insertWithGap(deckRef.current, sentence, MISS_GAP);
      bumpSetSolves();
    }
    setIsRevealed(true);
    setShowTranslation(true);
    speak(
      sentenceSpeech(sentence, speechScript),
      isSlowAudio ? SLOW_AUDIO_RATE : NORMAL_AUDIO_RATE,
    );
  };

  const handleWordClick = (
    chunk: WordChunk,
    index: number,
    fromBank: boolean,
  ) => {
    if (isRevealed) return;

    if (isCorrect) {
      // In correct state, clicking a word just speaks it
      speak(wordSpeech(chunk, speechScript), 0.75);
      return;
    }

    if (fromBank && enableWordAudio) {
      speak(wordSpeech(chunk, speechScript), 0.75); // Slower for single words
    }

    if (fromBank) {
      const newSelected = [...selectedWords, chunk];
      setSelectedWords(newSelected);
      setAvailableWords((prev) => prev.filter((_, i) => i !== index));
      checkAnswer(newSelected);
    } else {
      // Removing a word: Speak it if Word Audio is on
      if (enableWordAudio) {
        speak(wordSpeech(chunk, speechScript), 0.75);
      }
      const newSelected = selectedWords.filter((_, i) => i !== index);
      setSelectedWords(newSelected);

      // Smarter undo: Insert back into the bank and sort by original order
      setAvailableWords((prev) => {
        const nextBank = [...prev, chunk];
        return nextBank.sort((a, b) => {
          const indexA = initialBankRef.current.findIndex((w) => w.ja === a.ja);
          const indexB = initialBankRef.current.findIndex((w) => w.ja === b.ja);
          return indexA - indexB;
        });
      });
    }
  };

  const handleClearAll = () => {
    if (isCorrect) return;
    setSelectedWords([]);
    setAvailableWords([...initialBankRef.current]);
  };

  const navigateHistory = (direction: "prev" | "next") => {
    if (direction === "prev") {
      if (historyIndex === null) {
        if (history.length > 0) setHistoryIndex(history.length - 1);
      } else if (historyIndex > 0) setHistoryIndex(historyIndex - 1);
    } else {
      if (historyIndex !== null) {
        if (historyIndex < history.length - 1)
          setHistoryIndex(historyIndex + 1);
        else setHistoryIndex(null);
      }
    }
  };

  useEffect(() => {
    // Only run once on mount
    initSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const displayedSentence =
    historyIndex !== null ? history[historyIndex] : sentence;
  const isViewingHistory = historyIndex !== null;
  const canGoBack =
    history.length > 0 && (historyIndex === null || historyIndex > 0);
  const fadeUp =
    "animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-forwards";

  // Mastered/total for the current level, from the bank we already loaded.
  const counts = useMemo(
    () =>
      bank && bank.level === level
        ? countMastered(bank.sentences, progressMap, level)
        : { total: 0, mastered: 0, assisted: 0 },
    [bank, progressMap, level],
  );
  /** Glosses are hidden while the comprehension question is unanswered. */
  const comprehensionPending = !!(
    comprehensionOn &&
    compOptions &&
    isCorrect &&
    compPick === null &&
    !isViewingHistory
  );
  const levelComplete = counts.total > 0 && counts.mastered === counts.total;

  // Progress of the batch being worked through right now.
  const setCounts = useMemo(() => {
    if (!setRecord) return { mastered: 0, total: 0, solves: 0 };
    return {
      mastered: setMasteredCount(setRecord, progressMap, level),
      total: setRecord.keys.length,
      solves: setRecord.solves,
    };
  }, [setRecord, progressMap, level]);
  // What the rail tracks: the study batch, or the review sitting while one runs.
  const railSetMastered = isReviewing ? reviewDone : setCounts.mastered;
  const railSetTotal = isReviewing ? reviewTotal : setCounts.total;
  const railSetLabel = isReviewing ? "review" : "set";

  // Mastered sentences whose review clock has run out. Recomputed whenever
  // progress changes; at a 14-day granularity it need not tick while open.
  const dueCount = useMemo(() => {
    if (!bank || bank.level !== level) return 0;
    return dueSentences(bank.sentences, progressMap, level, Date.now()).length;
  }, [bank, progressMap, level]);

  // One nudge per day, and never over the top of a session in progress.
  useEffect(() => {
    if (isReviewing || reviewPrompt || dueCount === 0) return;
    try {
      const snoozedOn = localStorage.getItem("zen-listen:reviewSnoozedOn");
      if (snoozedOn === new Date().toISOString().slice(0, 10)) return;
    } catch {
      /* ignore */
    }
    setReviewPrompt(true);
  }, [dueCount, isReviewing, reviewPrompt]);

  const handleRecordBefore = async () => {
    if (recorder.isRecording) {
      const url = await recorder.stop();
      if (url) setRecording((prev) => ({ ...prev, before: url }));
    } else {
      await recorder.start();
    }
  };

  const handleRecordAfter = async () => {
    if (recorder.isRecording) {
      const url = await recorder.stop();
      if (url) setRecording((prev) => ({ ...prev, after: url }));
    } else {
      await recorder.start();
    }
  };

  const handleDeleteBefore = () => {
    setRecording((prev) => ({ ...prev, before: undefined }));
  };

  const handleDeleteAfter = () => {
    setRecording((prev) => ({ ...prev, after: undefined }));
  };

  const playSequence = () => {
    if (isSequencePlaying) return;
    setIsSequencePlaying(true);

    // 1. Play Model
    speak(
      sentenceSpeech(displayedSentence!, speechScript),
      isSlowAudio ? SLOW_AUDIO_RATE : NORMAL_AUDIO_RATE,
    );

    // 2. Wait roughly 3.5s (estimate for sentence length), then play Before
    setTimeout(() => {
      if (recording.before) {
        const audioBefore = new Audio(recording.before);
        audioBefore.play();

        // 3. Wait for Before to finish, then play After
        audioBefore.onended = () => {
          setTimeout(() => {
            if (recording.after) {
              const audioAfter = new Audio(recording.after);
              audioAfter.play();
              audioAfter.onended = () => setIsSequencePlaying(false);
            } else {
              setIsSequencePlaying(false);
            }
          }, 1000); // 1s pause
        };
      } else if (recording.after) {
        const audioAfter = new Audio(recording.after);
        audioAfter.play();
        audioAfter.onended = () => setIsSequencePlaying(false);
      } else {
        setIsSequencePlaying(false);
      }
    }, 3500);
  };

  return (
    <div className="app-shell flex flex-col items-center p-4 md:p-8 bg-page text-[#2c2c2c] dark:text-ink selection:bg-raised dark:selection:bg-white/10 font-sans transition-all duration-700">
      <ProgressRail
        level={level}
        setMastered={railSetMastered}
        setTotal={railSetTotal}
        label={railSetLabel}
        solves={isReviewing ? undefined : setCounts.solves}
        mastered={counts.mastered}
        total={counts.total}
        assisted={counts.assisted}
        setAssisted={sessionAssisted}
        due={dueCount}
        reviewing={isReviewing}
        onSave={handleSave}
        onLoad={() => fileInputRef.current?.click()}
        onReview={startReview}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={handleLoadFile}
      />

      {/* --- HOW TO MODAL --- */}
      {isHowToOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 dark:bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsHowToOpen(false)}
        >
          <div
            className="bg-surface rounded-2xl shadow-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-black dark:text-ink tracking-wide">
                How to use Zen Listen
              </h2>
              <button
                onClick={() => setIsHowToOpen(false)}
                className="text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-6 text-sm text-gray-600 dark:text-body leading-relaxed">
              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">The basics</h3>
                <p>
                  Listen to the sentence using the big blue speaker button.
                  Then, tap the word blocks below to build what you heard. Tap
                  them again to remove them. When you are correct, you'll see a
                  green tick.
                </p>
                <p className="mt-2">
                  Stuck? <strong>Show answer</strong> under the word blocks
                  reveals the sentence, speaks it and shows the translation. It
                  counts as a miss, so the sentence comes back soon.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">Getting help</h3>
                <p>
                  Hover over any word (or long-press on mobile) to see its
                  English meaning and reading. This works on both the available
                  words and the ones you have placed in the sentence.
                </p>
              </section>

              <section className="bg-blue-50/50 dark:bg-blue-500/10 p-4 rounded-xl border border-blue-100 dark:border-blue-500/30">
                <h3 className="font-bold text-blue-600 dark:text-blue-300 mb-1 flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                  </svg>
                  Shadow & Compare
                </h3>
                <p className="mb-2">
                  This is the most powerful feature for learning:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-1 mb-2">
                  <li>
                    <strong>Capture first impression:</strong> Record yourself
                    before solving. This is your raw interpretation.
                  </li>
                  <li>
                    <strong>My first impression:</strong> After solving, listen
                    back to what you thought it was.
                  </li>
                  <li>
                    <strong>Record Shadow:</strong> Make a second attempt now
                    that you know the correct sentence.
                  </li>
                  <li>
                    <strong>Play Sequence:</strong> Listen to the Model, then
                    your First Impression, then your Shadow back-to-back.
                  </li>
                </ul>
                <p className="text-xs text-blue-600/80 dark:text-blue-300/80 italic">
                  Comparing your attempts shows you exactly what your ear
                  missed.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">Toggles</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    <strong>Furigana:</strong> shows or hides the red readings
                    over the finished sentence.
                  </li>
                  <li>
                    <strong>Slow Audio:</strong> plays the model speaker at 0.6×
                    for listening practice.
                  </li>
                  <li>
                    <strong>Word Audio:</strong> speaks each word as you tap it.
                  </li>
                  <li>
                    <strong>Word Eigo:</strong> shows the English gloss in a
                    word's tooltip.
                  </li>
                  <li>
                    <strong>Word Furigana:</strong> shows the reading in a word's
                    tooltip.
                  </li>
                  <li>
                    <strong>Voice:</strong> Chooses the Japanese voice. Automatic
                    uses the browser default; online voices (marked “· online”)
                    fall back to a local voice such as Sayaka when you are
                    offline.
                  </li>
                  <li>
                    <strong>Speak:</strong> What is sent to the voice —{" "}
                    <em>Kana</em> by default, or <em>Kanji</em>. See{" "}
                    <strong>Speech</strong> below for the trade-off.
                  </li>
                  <li>
                    <strong>Dark Mode:</strong> Use the moon/sun button next to
                    the JLPT levels to switch themes. Your choice is remembered
                    on this device.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">
                  Readings and peeking
                </h3>
                <p>
                  The chunk readings are <strong>hidden while you answer</strong>{" "}
                  — otherwise the drill becomes transcription rather than
                  listening. If you need them, <strong>Peek at readings</strong>{" "}
                  (beside <em>Show answer</em>) turns them on for the sentence and
                  marks the attempt <strong>assisted</strong>.
                </p>
                <p className="mt-2">
                  An assisted answer still counts as correct: the sentence stays
                  in the batch and its review clock restarts. What it cannot do is
                  advance the streak, so a peeked answer never becomes a mastery
                  tick. It returns for a clean pass instead.
                </p>
                <p className="mt-2">
                  The rail shows both: solid green is mastered, the amber band
                  above it is assisted but not yet clean. The line under it reads{" "}
                  <em>142/200 mastered</em> with <em>9 assisted</em> beneath. That
                  second number is the honest one — it is how much of your recall
                  came with the readings on.
                </p>
                <p className="mt-2">
                  <strong>Allow reading peek</strong> in the settings decides
                  whether the peek control appears at all. With it off there is no
                  crutch to reach for.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">
                  Comprehension check
                </h3>
                <p>
                  Off by default. With it on, a sentence you have just built asks{" "}
                  <strong>what did you hear?</strong> — three English readings, one
                  right. The wrong ones differ in subject, tense or polarity, so you
                  cannot eliminate on topic alone.
                </p>
                <p className="mt-2">
                  It tests a different skill from assembling the chunks: assembling
                  proves you heard the words, this proves you understood them. Word
                  glosses hide while the question is open, for the same reason.
                </p>
                <p className="mt-2">
                  Every sentence in the bank carries a check, at all five levels.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">
                  Progress
                </h3>
                <p>
                  A sentence is <strong>mastered</strong> after three correct
                  recalls, spaced apart rather than back to back — a{" "}
                  <strong>Show answer</strong> resets that streak. Mastered
                  sentences leave the batch.
                </p>
                <p className="mt-2">
                  The rail on the left shows progress through the{" "}
                  <strong>current set</strong>, how many solves it has taken, and
                  the mastered count for the level; on a phone those numbers sit
                  under the title.
                </p>
                <p className="mt-2">
                  <strong>Set</strong> limits how many sentences you work through
                  at once — 10 is about 30 solves. A set runs until every sentence
                  in it is mastered, then you are offered a new one.{" "}
                  <strong>New set</strong>, next to Set, abandons the rest of the
                  batch at any time; the streaks you have earned are kept.
                </p>
                <button
                  onClick={() => {
                    setIsHowToOpen(false);
                    handleResetProgress();
                  }}
                  className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-red-500 hover:text-red-600 dark:text-red-400 transition-colors"
                >
                  Reset all progress
                </button>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">Review</h3>
                <p>
                  A mastered sentence comes back after{" "}
                  <strong>{REVIEW_INTERVAL_DAYS} days</strong> without a correct
                  recall. When any are due you get one nudge a day, plus a{" "}
                  <strong>N due</strong> line in the rail whenever there is a
                  backlog.
                </p>
                <p className="mt-2">
                  A sitting deals at most one set's worth, so a long break does
                  not dump the whole level on you. Answer correctly and the
                  sentence is put away for another {REVIEW_INTERVAL_DAYS} days;
                  reveal the answer and it stops being mastered — it returns to
                  the normal rotation and the level count drops by one.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">
                  Saving your progress
                </h3>
                <p>
                  Progress lives in <strong>this browser only</strong> — clearing
                  site data, reinstalling, or switching browser starts you again.
                  So the rail has <strong>Save</strong> and{" "}
                  <strong>Load</strong> under the mastered count; on a phone they
                  sit under the numbers below the title.
                </p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>
                    <strong>Save</strong> downloads{" "}
                    <code className="text-xs">
                      zen-listen-progress-DATE.json
                    </code>{" "}
                    — a small file to keep in OneDrive, mail to yourself, or carry
                    to another machine.
                  </li>
                  <li>
                    <strong>Load</strong> reads one back and{" "}
                    <strong>merges</strong> it: the better streak and the higher
                    counts win per sentence, so an older backup can never wipe
                    newer progress. It then switches to the level and set size
                    recorded in the file and deals a fresh batch.
                  </li>
                </ul>
                <p className="mt-2">
                  <strong>
                    The file holds progress, not your current batch.
                  </strong>{" "}
                  Loading never restores the set you were part-way through; a
                  fresh batch is dealt from the merged streaks, at the size of
                  your Set setting. Nothing is lost by that — an unfinished
                  sentence keeps its streak and reappears in a later batch. So
                  loading a file you have just saved changes nothing, which is
                  the quickest way to confirm it worked.
                </p>
                <p className="mt-2 text-xs text-gray-500 dark:text-muted">
                  A file that isn't a Zen Listen backup is refused with a reason
                  rather than half-applied.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">Speech</h3>
                <p>
                  Every sentence is spoken from its verified reading, not from
                  the kanji. A voice given 涼しかった may pick りょう over すず;
                  the readings in the bank exist so that it cannot. The{" "}
                  <strong>Speak</strong> choice decides what reaches the voice:
                </p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>
                    <strong>Kana</strong> (default) — the sentence's own kana
                    transcription. It covers every sound the app makes: the
                    model audio, Slow Audio, the replay after a correct answer,
                    word taps, and Play My Sentence.
                  </li>
                  <li>
                    <strong>Kanji</strong> — the original text. Some voices
                    phrase kanji more naturally, and kana carries no word
                    boundaries, so if particles start sounding like “ha”
                    instead of “wa”, switch here.
                  </li>
                </ul>
                <p className="mt-2 text-xs text-gray-500 dark:text-muted">
                  Your choice is remembered on this device.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-black dark:text-ink mb-1">History</h3>
                <p>
                  Once you have solved a sentence, a{" "}
                  <strong>Review</strong> button appears next to the green tick.
                  Use it to step back through sentences you've already solved;
                  while reviewing, the same spot offers{" "}
                  <strong>Next</strong> to move forward again.
                </p>
              </section>
            </div>

            <button
              onClick={() => setIsHowToOpen(false)}
              className="mt-8 w-full py-3 bg-black dark:bg-ink text-white dark:text-page rounded-xl text-xs font-semibold tracking-[0.2em] uppercase hover:bg-gray-800 dark:hover:bg-ink/80 transition-all active:scale-[0.98]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
      {/* ------------------- */}

      {reviewPrompt && dueCount > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={snoozeReview}
        >
          <div
            className="bg-surface rounded-2xl shadow-xl max-w-sm w-full p-6 text-center animate-in zoom-in-95 duration-200"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-lg font-semibold text-black dark:text-ink">
              Time for a review
            </p>
            <p className="mt-2 text-sm text-gray-600 dark:text-body leading-relaxed">
              {dueCount} {dueCount === 1 ? "sentence has" : "sentences have"}{" "}
              gone {REVIEW_INTERVAL_DAYS} days without a recall. A correct answer
              re-arms the clock; revealing one sends it back to the study pool.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={startReview}
                className="px-6 py-3 bg-black dark:bg-ink text-white dark:text-page rounded-full text-xs font-semibold hover:bg-gray-800 dark:hover:bg-ink/80 transition-all active:scale-95 tracking-[0.2em] uppercase"
              >
                Review now
              </button>
              <button
                onClick={snoozeReview}
                className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 hover:text-black dark:text-muted dark:hover:text-ink transition-colors"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* The reading area and the controls share a row at xl; the footer stays
          below both, so it can never be picked up as a third column. */}
      <div className="flex w-full flex-col items-center xl:flex-row xl:items-start xl:justify-center xl:gap-12">
      <div className="zl-controls z-30 flex w-full flex-col items-end space-y-4 xl:order-2 xl:sticky xl:top-10 xl:w-80 xl:shrink-0 xl:space-y-0 xl:gap-y-4">
        {/* --- Antonio (top right) --- */}
        <img
          src={`${import.meta.env.BASE_URL}Antonio.png`}
          alt="ACG Applications"
          className="h-11 w-11 object-contain md:h-12 md:w-12"
        />
        <nav className="flex items-center justify-end space-x-4 md:space-x-6 h-6">
          {JLPT_LEVELS.map((lvl) => (
            <button
              key={lvl}
              onClick={() => handleLevelChange(lvl)}
              className={`text-xs font-semibold tracking-[0.4em] transition-all duration-300 ${
                level === lvl
                  ? "text-black dark:text-ink scale-125"
                  : "text-gray-200 dark:text-white/20 hover:text-gray-500 dark:hover:text-muted"
              }`}
            >
              {lvl}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            aria-pressed={theme === "dark"}
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-6 w-6 items-center justify-center rounded-full text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300 dark:focus-visible:ring-white/30"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </nav>

        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 md:flex-nowrap md:space-x-6 xl:contents">
          <div className="hidden items-center space-x-6 md:flex">
          <button
            onClick={() => setIsHowToOpen(true)}
            className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors flex items-center space-x-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>How To</span>
          </button>

          <button
            onClick={handleReset}
            className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-red-400 transition-colors"
          >
            Reset Session
          </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-haspopup="true"
            aria-expanded={isMenuOpen}
            aria-label="Session menu"
            className="md:hidden text-sm leading-none font-bold text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors px-1"
          >
            ⋯
          </button>
          <Toggle
            label="Furigana"
            checked={showFurigana}
            onChange={() => setShowFurigana(!showFurigana)}
          />
        </div>

        {isMenuOpen && (
          <div className="flex w-full flex-col items-end space-y-3 md:hidden">
            <div className="flex items-center justify-end space-x-6">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsHowToOpen(true);
                }}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors"
              >
                How To
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  handleReset();
                }}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-red-400 transition-colors"
              >
                Reset Session
              </button>
            </div>
            <VoicePicker voice={voice} />
            <SpeechPicker
              value={speechScript}
              onChange={handleSpeechScriptChange}
            />
            <SetSizePicker value={setSize} onChange={handleSetSizeChange} />
            <button
              onClick={() => {
                setIsMenuOpen(false);
                handleNewSet();
              }}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-black dark:text-muted dark:hover:text-ink"
            >
              New set
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 md:flex-nowrap md:space-x-6 xl:contents">
          <Toggle
            label="Slow Audio"
            checked={isSlowAudio}
            onChange={() => setIsSlowAudio(!isSlowAudio)}
          />

          <Toggle
            label="Word Audio"
            checked={enableWordAudio}
            onChange={() => setEnableWordAudio(!enableWordAudio)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 md:flex-nowrap md:space-x-6 xl:contents">
          <Toggle
            label="Word Eigo"
            checked={showEigo}
            onChange={() => setShowEigo(!showEigo)}
          />

          <Toggle
            label="Allow reading peek"
            checked={showWordFurigana}
            onChange={() => setShowWordFurigana(!showWordFurigana)}
          />          <Toggle
            label="Comprehension check"
            checked={comprehensionOn}
            onChange={() => setComprehensionOn(!comprehensionOn)}
          />
        </div>

        {/* Voice choice: set once, so it stays out of the way on phones. */}
        <div className="hidden items-center justify-end md:flex">
          <VoicePicker voice={voice} />
        </div>

        <div className="hidden items-center justify-end md:flex">
          <SpeechPicker
            value={speechScript}
            onChange={handleSpeechScriptChange}
          />
        </div>

        <div className="hidden items-center justify-end space-x-4 md:flex">
          <SetSizePicker value={setSize} onChange={handleSetSizeChange} />
          <button
            onClick={handleNewSet}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-black dark:text-muted dark:hover:text-ink"
          >
            New set
          </button>
        </div>
      </div>

      <div className="max-w-2xl w-full flex-grow flex flex-col items-center justify-center space-y-8 pt-4 pb-12 xl:order-1 xl:pt-6">
        <header className="text-center opacity-40">
          <h1 className="text-sm font-medium tracking-[0.3em] uppercase">
            {isViewingHistory
              ? "Review Mode"
              : isReviewing
                ? "Review Session"
                : "🧘 Zen Listen 🧘"}
          </h1>
          {PATTERN_FILTER && (
            <button
              onClick={() => {
                window.location.search = "";
              }}
              title="Clear the pattern filter"
              className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-black dark:text-muted dark:hover:text-ink"
            >
              pattern {PATTERN_FILTER} · {bank?.sentences.length ?? 0} sentences · clear
            </button>
          )}
        </header>

        {counts.total > 0 && (
          <div className="w-full max-w-xs lg:hidden">
            <div className="flex items-baseline justify-between text-[10px] font-semibold uppercase tracking-[0.15em] text-gray-500 dark:text-muted">
              <span className="tabular-nums">
                {railSetMastered}/{railSetTotal} {railSetLabel}
              </span>
              <span className="tabular-nums">
                {isReviewing ? `${dueCount} due` : `${setCounts.solves} solves`}
              </span>
            </div>
            <div className="mt-1 h-0.5 w-full overflow-hidden rounded-full bg-line-2 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-green-500/80 transition-[width] duration-700 dark:bg-green-400/70"
                style={{
                  width: `${railSetTotal ? Math.round((railSetMastered / railSetTotal) * 100) : 0}%`,
                }}
              />
            </div>
            <p className="mt-1 text-center text-[10px] tabular-nums text-gray-500 dark:text-muted">
              {counts.mastered}/{counts.total} mastered · {level}
              {counts.assisted > 0 && (
                <span className="text-amber-600 dark:text-amber-400">
                  {" "}· {counts.assisted} assisted
                </span>
              )}
              {sessionAssisted > 0 && (
                <span className="text-amber-600 dark:text-amber-400">
                  {" "}· {sessionAssisted} this set
                </span>
              )}
            </p>
            {!isReviewing && dueCount > 0 && (
              <button
                onClick={startReview}
                className="mt-1 w-full text-center text-[10px] font-bold uppercase tracking-[0.15em] text-green-600 dark:text-green-400 transition-colors hover:text-green-700 dark:hover:text-green-300"
              >
                {dueCount} due · Review
              </button>
            )}
            <div className="mt-2 flex items-center justify-center gap-5">
              <button
                onClick={handleSave}
                title="Export progress to a file"
                aria-label="Export progress to a file"
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-black dark:text-muted dark:hover:text-ink"
              >
                Save
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                title="Import progress from a file"
                aria-label="Import progress from a file"
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-black dark:text-muted dark:hover:text-ink"
              >
                Load
              </button>
            </div>
          </div>
        )}

        {levelComplete && (
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-green-600 dark:text-green-400">
            Level mastered — reviewing again
          </p>
        )}

        {transferNote && (
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.15em] text-gray-500 dark:text-muted">
            {transferNote}
          </p>
        )}

        {setComplete && (
          <div className="flex flex-col items-center space-y-4 text-center">
            <p className="text-2xl font-light tracking-[0.1em] text-black dark:text-ink">
              Set complete
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] tabular-nums text-gray-500 dark:text-muted">
              {setCounts.mastered}/{setCounts.total} mastered ·{" "}
              {setCounts.solves} solves
            </p>
            <button
              onClick={handleNewSet}
              className="px-10 py-4 bg-black text-white rounded-full text-xs font-semibold hover:bg-gray-800 transition-all hover:px-12 active:scale-95 tracking-[0.4em] uppercase shadow-lg shadow-black/5 dark:bg-ink dark:text-page"
            >
              New set
            </button>
          </div>
        )}

        <div
          className={`flex-col items-center space-y-6 ${setComplete ? "hidden" : "flex"}`}
        >
          <button
            onClick={playAudio}
            disabled={
              (!isViewingHistory &&
                (appState === AppState.LOADING || !sentence)) ||
              (isViewingHistory && !history[historyIndex])
            }
            className={`group relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/30 shadow-sm hover:shadow-lg hover:bg-blue-100 dark:hover:bg-blue-500/20 hover:border-blue-200 dark:hover:border-blue-500/40 active:scale-95 disabled:opacity-30 ${appState === AppState.LOADING ? "animate-pulse" : ""}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`w-8 h-8 transition-colors ${!isViewingHistory && !sentence ? "text-blue-200 dark:text-blue-500/40" : "text-blue-500 dark:text-blue-300 group-hover:text-blue-700"}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
              />
            </svg>
            {appState === AppState.LOADING && (
              <div className="absolute inset-0 rounded-full border-2 border-blue-500 border-t-transparent animate-spin opacity-10" />
            )}
          </button>

          {recorder.isSupported && !isViewingHistory && (
            <div className="flex flex-wrap justify-center items-center gap-3">
              {recording.before && !recorder.isRecording ? (
                <>
                  <audio controls src={recording.before} className="h-9" />
                  <button
                    onClick={handleRecordBefore}
                    className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors"
                  >
                    Re-record
                  </button>
                  <button
                    onClick={handleDeleteBefore}
                    className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-red-500 dark:hover:text-red-400 transition-colors"
                    aria-label="Delete recording"
                  >
                    ✕
                  </button>
                </>
              ) : (
                <button
                  onClick={handleRecordBefore}
                  disabled={appState === AppState.LOADING || !sentence}
                  className={`flex items-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase transition-colors disabled:opacity-40 ${recorder.isRecording ? "text-red-500 dark:text-red-400" : "text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink"}`}
                >
                  {recorder.isRecording ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 animate-pulse"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <circle cx="12" cy="12" r="8" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
                      />
                    </svg>
                  )}
                  <span>
                    {recorder.isRecording ? "Stop" : "Capture first impression"}
                  </span>
                </button>
              )}
              {recorder.error && (
                <span className="text-[10px] text-red-400">
                  {recorder.error}
                </span>
              )}
            </div>
          )}
        </div>

        {!isViewingHistory && !setComplete && (
          <div className="w-full space-y-8">
            <div className="relative flex flex-col items-center min-h-[100px] justify-center border-b border-line pb-4 pt-4">
              <div className="flex flex-wrap justify-center gap-3 items-center">
                {selectedWords.length === 0 && (
                  <span className="text-gray-500 dark:text-muted text-xl font-light tracking-wide mt-2">
                    Tap words below to build the sentence
                  </span>
                )}

                {selectedWords.map((chunk, idx) => (
                  <WordBlock
                    key={`selected-${idx}`}
                    chunk={chunk}
                    showEigo={showEigo && !comprehensionPending}
                    showWordFurigana={showWordFurigana && peeked}
                    onClick={() => handleWordClick(chunk, idx, false)}
                    variant={isCorrect ? "correct" : "selected"}
                  />
                ))}

                {isCorrect && (
                  <div className="ml-2 animate-in zoom-in fade-in duration-500 fill-mode-forwards flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8 text-green-500 dark:text-green-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}

                {/* History sits on the same line as the tick, so it never
                    collides with the control panel above it. */}
                {history.length > 0 && (
                  <div className="ml-1 flex items-center">
                    <HistoryNav
                      canGoBack={canGoBack}
                      isViewingHistory={isViewingHistory}
                      onPrev={() => navigateHistory("prev")}
                      onNext={() => navigateHistory("next")}
                    />
                  </div>
                )}
              </div>
            </div>

            {!isCorrect && !isRevealed && (
              <div className="flex flex-col items-center space-y-4 pt-2">
                {selectedWords.length > 0 && (
                  <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 md:flex-nowrap md:space-x-6">
                    <button
                      onClick={playMySentence}
                      className="flex items-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>Play My Sentence</span>
                    </button>
                    <button
                      onClick={handleClearAll}
                      className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-red-400 transition-colors"
                    >
                      Clear All
                    </button>
                  </div>
                )}

                <button
                  onClick={handleReveal}
                  className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  Show answer
                </button>

                {showWordFurigana && hasReadings && !isCorrect && !isRevealed && (
                  <button
                    onClick={() => setPeeked((on) => !on)}
                    className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-colors ${
                      peeked
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-gray-500 dark:text-muted hover:text-amber-600 dark:hover:text-amber-400"
                    }`}
                    title="Show the readings for this sentence — the answer will then be recorded as assisted"
                  >
                    {peeked ? "Readings on · assisted" : "Peek at readings"}
                  </button>
                )}

                <div className="flex flex-wrap justify-center gap-3">
                  {availableWords.map((chunk, idx) => (
                    <WordBlock
                      key={`bank-${idx}`}
                      chunk={chunk}
                      showEigo={showEigo && !comprehensionPending}
                      showWordFurigana={showWordFurigana && peeked}
                      onClick={() => handleWordClick(chunk, idx, true)}
                      variant="available"
                    />
                  ))}
                </div>

                {!isCorrect && !isRevealed && availableWords.length === 0 && (
                  <p className="text-xs text-amber-600 dark:text-amber-400 text-center animate-in fade-in duration-300">
                    That isn&apos;t it — tap a word in your answer to send it back
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {(isCorrect || isRevealed || isViewingHistory) && displayedSentence && (
          <div
            className={`flex flex-col items-center space-y-8 w-full ${fadeUp}`}
          >
            <div className="text-center space-y-4">
              <div className="space-y-2">
                <p className="text-4xl font-normal text-black dark:text-ink text-center leading-[2]">
                  <FuriganaText
                    text={displayedSentence.furigana || displayedSentence.kanji}
                    showFurigana={showFurigana}
                  />
                </p>
                {isCorrect && peeked && (
                  <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                    Readings were on — recorded as assisted, so it will come back
                    for a clean recall.
                  </p>
                )}
              </div>

              {/* --- NEW REVIEW WORD CHUNKS SECTION --- */}
              {isViewingHistory && (
                <div className="flex flex-col items-center w-full max-w-2xl mx-auto mt-6 space-y-4">
                  {/* The correct chunks (Green) */}
                  <div className="flex flex-wrap justify-center gap-2">
                    {displayedSentence.wordBank
                      .filter((chunk) =>
                        displayedSentence.kanji.includes(chunk.ja),
                      )
                      .map((chunk, idx) => (
                        <div
                          key={`correct-${idx}`}
                          className="relative hover:z-50 group"
                          title={chunk.en}
                        >
                          {/* Tooltip */}
                          {showEigo && chunk.en !== "?" && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-surface border border-line-2 shadow-xl rounded-lg p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 flex flex-col items-center gap-1">
                              <div className="text-xs text-gray-600 dark:text-body font-medium">
                                {chunk.en}
                              </div>
                              <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-surface" />
                            </div>
                          )}

                          <button
                            onClick={() =>
                              enableWordAudio && speak(wordSpeech(chunk, speechScript), 0.75)
                            }
                            className="px-3 py-1.5 rounded-lg bg-green-50/50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30 text-base font-medium text-green-700 dark:text-green-300 flex items-center transition-colors hover:bg-green-100/50 dark:hover:bg-green-500/20 cursor-pointer"
                          >
                            <FuriganaText
                              text={chunk.furigana}
                              showFurigana={showWordFurigana}
                            />
                          </button>
                        </div>
                      ))}

                    {/* History steps while reviewing, on the same line as the
                        correct chunks. */}
                    {history.length > 0 && (
                      <div className="ml-2 flex items-center">
                        <HistoryNav
                          canGoBack={canGoBack}
                          isViewingHistory={isViewingHistory}
                          onPrev={() => navigateHistory("prev")}
                          onNext={() => navigateHistory("next")}
                        />
                      </div>
                    )}
                  </div>

                  {/* The distractors (Purple, dashed) */}
                  <div className="flex flex-wrap justify-center gap-2 mt-2 w-full">
                    {displayedSentence.wordBank
                      .filter(
                        (chunk) => !displayedSentence.kanji.includes(chunk.ja),
                      )
                      .map((chunk, idx) => (
                        <div
                          key={`distractor-${idx}`}
                          className="relative hover:z-50 group"
                          title={chunk.en}
                        >
                          {/* Tooltip */}
                          {showEigo && chunk.en !== "?" && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-surface border border-line-2 shadow-xl rounded-lg p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 flex flex-col items-center gap-1">
                              <div className="text-xs text-gray-600 dark:text-body font-medium">
                                {chunk.en}
                              </div>
                              <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-surface" />
                            </div>
                          )}

                          <button
                            onClick={() =>
                              enableWordAudio && speak(wordSpeech(chunk, speechScript), 0.75)
                            }
                            className="px-3 py-1.5 rounded-lg bg-violet-50/50 dark:bg-violet-500/10 border border-dashed border-violet-300 dark:border-violet-500/40 text-base font-medium text-violet-500 dark:text-violet-300 opacity-80 flex items-center transition-colors hover:bg-violet-100/50 dark:hover:bg-violet-500/20 hover:opacity-100 cursor-pointer"
                          >
                            <FuriganaText
                              text={chunk.furigana}
                              showFurigana={showWordFurigana}
                            />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}
              {/* -------------------------------------- */}

              <div className="pt-4 max-w-lg mx-auto flex flex-col items-center min-h-[3rem]">
                {!isViewingHistory &&
                !showTranslation &&
                comprehensionOn &&
                compOptions ? (
                  <div className="w-full">
                    <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-muted">
                      What did you hear?
                    </p>
                    <div className="flex w-full flex-col gap-2">
                      {compOptions.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setCompPick(index);
                            setShowTranslation(true);
                          }}
                          className="w-full rounded-xl border border-line px-4 py-2.5 text-left text-sm text-gray-700 dark:text-body transition-colors hover:border-line-2 hover:text-black dark:hover:text-ink"
                        >
                          {option.text}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : !isViewingHistory && !showTranslation ? (
                  <>
                    {comprehensionOn && !compOptions && (
                      <p className="mb-2 text-[10px] uppercase tracking-[0.15em] text-gray-400 dark:text-faint">
                        No check for this sentence yet
                      </p>
                    )}
                    <button
                      onClick={() => setShowTranslation(true)}
                      className="text-xs font-semibold tracking-[0.1em] text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors border-b border-line-2 hover:border-black dark:hover:border-ink pb-0.5"
                    >
                      Reveal English
                    </button>
                  </>
                ) : (
                  <>
                    {compPick !== null && compOptions && !isViewingHistory && (
                      <p
                        className={`mb-2 text-xs font-semibold ${
                          compOptions[compPick]?.correct
                            ? "text-green-600 dark:text-green-400"
                            : "text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {compOptions[compPick]?.correct
                          ? "Understood"
                          : "Not quite — the answer is below"}
                      </p>
                    )}
                    <p className="text-xl text-gray-700 dark:text-body font-light tracking-wide animate-in fade-in duration-300">
                      {displayedSentence.translation}
                    </p>
                    {displayedSentence.nuance && (
                      <p className="mt-2 max-w-lg text-center text-xs italic text-gray-500 dark:text-muted animate-in fade-in duration-300">
                        {displayedSentence.nuance}
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
            <button
              onClick={() =>
                isViewingHistory
                  ? setHistoryIndex(null)
                  : isReviewing
                    ? nextReview()
                    : initSession()
              }
              className="px-10 py-4 bg-black dark:bg-ink text-white dark:text-page rounded-full text-xs font-semibold hover:bg-gray-800 dark:hover:bg-ink/80 transition-all hover:px-12 active:scale-95 tracking-[0.4em] uppercase shadow-lg shadow-black/5"
            >
              {isViewingHistory
                ? "Back to Current"
                : isReviewing
                  ? "Next Review"
                  : "Next Sentence"}
            </button>

            {!isViewingHistory && (
              <div className="w-full max-w-lg mx-auto">
                <button
                  onClick={() => setShadowOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-4 py-3 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors"
                  aria-expanded={shadowOpen}
                >
                  <span>Shadow &amp; Compare</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-4 w-4 transition-transform ${shadowOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {shadowOpen && (
                  <div className={`mt-2 space-y-4 ${fadeUp}`}>
                    {/* 1. Model */}
                    <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-blue-50/50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/30">
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-500 dark:text-blue-300">
                        Model
                      </span>
                      <button
                        onClick={() =>
                          speak(
                            sentenceSpeech(displayedSentence, speechScript),
                            isSlowAudio ? SLOW_AUDIO_RATE : NORMAL_AUDIO_RATE,
                          )
                        }
                        className="p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors"
                        aria-label="Play model"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-blue-500 dark:text-blue-300"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* 2. First Impression */}
                    <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-raised border border-line">
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted">
                        My first impression
                      </span>
                      {recording.before ? (
                        <div className="flex items-center space-x-3">
                          <audio
                            controls
                            src={recording.before}
                            className="h-9"
                          />
                          <button
                            onClick={handleDeleteBefore}
                            className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-red-500 dark:hover:text-red-400 transition-colors"
                            aria-label="Delete first impression"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-300 dark:text-faint italic">
                          not recorded
                        </span>
                      )}
                    </div>

                    {/* 3. Post-Solve Attempt */}
                    {recorder.isSupported && (
                      <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-raised border border-line">
                        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted">
                          {recorder.isRecording
                            ? "Recording…"
                            : recording.after
                              ? "My Shadow"
                              : "Record Shadow"}
                        </span>
                        {recording.after && !recorder.isRecording ? (
                          <div className="flex items-center space-x-3">
                            <audio
                              controls
                              src={recording.after}
                              className="h-9"
                            />
                            <button
                              onClick={handleRecordAfter}
                              className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink transition-colors"
                            >
                              Re-record
                            </button>
                            <button
                              onClick={handleDeleteAfter}
                              className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-muted hover:text-red-500 dark:hover:text-red-400 transition-colors"
                              aria-label="Delete second attempt"
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={handleRecordAfter}
                            className={`flex items-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${recorder.isRecording ? "text-red-500 dark:text-red-400" : "text-gray-500 dark:text-muted hover:text-black dark:hover:text-ink"}`}
                          >
                            {recorder.isRecording ? (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 animate-pulse"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                              >
                                <circle cx="12" cy="12" r="8" />
                              </svg>
                            ) : (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
                                />
                              </svg>
                            )}
                            <span>Record</span>
                          </button>
                        )}
                      </div>
                    )}

                    {/* 4. Play Sequence Button */}
                    {(recording.before || recording.after) &&
                      !recorder.isRecording && (
                        <button
                          onClick={playSequence}
                          disabled={isSequencePlaying}
                          className={`w-full mt-4 py-3 rounded-xl border flex items-center justify-center space-x-2 text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${
                            isSequencePlaying
                              ? "bg-raised text-gray-500 dark:text-muted border-line-2 cursor-wait"
                              : "bg-surface text-black dark:text-ink border-line-2 hover:bg-raised hover:border-line-2 active:scale-[0.98]"
                          }`}
                        >
                          {isSequencePlaying ? (
                            <>
                              <svg
                                className="animate-spin h-4 w-4 text-gray-500 dark:text-muted"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                ></circle>
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                              </svg>
                              <span>Playing...</span>
                            </>
                          ) : (
                            <>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                                />
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span>Play Sequence</span>
                            </>
                          )}
                        </button>
                      )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      </div>

      <footer className="mt-auto pt-8 text-[10px] text-gray-500 dark:text-muted opacity-60 hover:opacity-100 transition-opacity duration-300 text-center px-4 w-full xl:pr-[23rem]">
        Base code by{" "}
        <a
          href="https://github.com/chrisloveliverpool-debug/Zen-Listen"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline decoration-gray-300 dark:decoration-line-2 hover:text-black dark:hover:text-ink transition-colors"
        >
          chrisloveliverpool-debug
        </a>{" "}
        • Perfected with the help of{" "}
        <a
          href="https://github.com/ACG-Applications"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline decoration-gray-300 dark:decoration-line-2 hover:text-black dark:hover:text-ink transition-colors"
        >
          ACG-Applications
        </a>{" "}
        and{" "}
        <a
          href="https://github.com/deepseek-ai"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline decoration-gray-300 dark:decoration-line-2 hover:text-black dark:hover:text-ink transition-colors"
        >
          DeepSeek
        </a>
      </footer>
    </div>
  );
};

export default App;