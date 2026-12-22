import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import CategoryPicker from "./components/CategoryPicker.jsx";
import TopicCard from "./components/TopicCard.jsx";
import GooPill from "./components/GooPill.jsx";
import JellyScene from "./components/JellyScene.jsx";
import JigglyText from "./components/JigglyText.jsx";
import PracticeStory from "./components/PracticeStory.jsx";
import StudioFaq from "./components/StudioFaq.jsx";
import TechPracticePage from "./components/TechPracticePage.jsx";
import CustomTopicModal from "./components/CustomTopicModal.jsx";
import AuthModal from "./components/AuthModal.jsx";
import SettingsModal from "./components/SettingsModal.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useAuth } from "./hooks/useAuth.js";
import { useTheme } from "./hooks/useTheme.js";
import { useAnimatedFavicon } from "./hooks/useAnimatedFavicon.js";
import { useScrollReveal } from "./hooks/useScrollReveal.js";
import { savePracticeSession, saveSessionEvaluation } from "./lib/sessionHistory.js";
import { saveSessionAudio } from "./lib/audioStorage.js";
import { evaluateTranscript } from "./lib/coach.js";
import { getRandomTopic, getTopicsByFilter, TOPICS, DIFFICULTIES, CATEGORIES } from "./data/topics.js";
import { analyzeSpeech } from "./lib/analyzeSpeech.js";
import { analyzeVocabulary } from "./lib/analyzeVocabulary.js";
import { analyzeAudio } from "./lib/analyzeAudio.js";
import { alignTranscript, buildFallbackTimeline } from "./lib/alignTranscript.js";
import {
  prepareWhisper,
  transcribeWithWhisper,
  transcriptionErrorMessage,
  transcriptionProviders,
} from "./lib/transcription.js";
import WhisperModelStatus from "./components/WhisperModelStatus.jsx";
import "./App.css";

const SessionScreen = lazy(() => import("./components/SessionScreen.jsx"));
const StatsPanel = lazy(() => import("./components/StatsPanel.jsx"));
const HistoryModal = lazy(() => import("./components/HistoryModal.jsx"));

// Local-calendar date as YYYY-MM-DD. (The old version used toISOString(),
// which is UTC — the "day" flipped at UTC midnight instead of local midnight,
// and yesterday was computed as now-minus-86400000ms, which lands on the
// wrong date across DST changes.)
function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1); // calendar-day subtraction, DST-safe
  return dateKey(d);
}

// Slot-machine timing: fast constant spin while we have no result yet,
// then a short decelerating run that lands exactly on the final topic.
const FAST_TICK_MS = 70;
const LAND_TICKS = 8;

// Must match the .stage-fade transition duration in App.css.
const STAGE_FADE_MS = 250;
const HERO_WORDS = {
  all: "Speak",
  personal: "Personal",
  history: "History",
  society: "Society",
  tech: "Tech",
  world: "World",
  business: "Business",
};

export default function App() {
  const [stage, setStage] = useState("select"); // select | tech | session | results
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [topic, setTopic] = useState(() => getRandomTopic(TOPICS, {}));
  const [practice, setPractice] = useState(null);
  const [sessionResult, setSessionResult] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historySaveState, setHistorySaveState] = useState({ status: "" });
  const [coachingState, setCoachingState] = useState({ status: "idle" });
  const [refineState, setRefineState] = useState({ status: "idle", message: "" });
  const stageRef = useRef(null);
  const navigationTarget = useRef("top");
  const previousStage = useRef("select");
  const saveRunRef = useRef(0);
  const coachRunRef = useRef(0);
  const refineRunRef = useRef(0);
  const savedSessionRef = useRef(null);
  const { supabase, user } = useAuth();
  const [theme, toggleTheme] = useTheme();

  const [customTopics, setCustomTopics] = useLocalStorage("speakstage.customTopics", [], Array.isArray);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  // Optional user-supplied credentials live only in memory, never persistent storage.
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [groqApiKey, setGroqApiKey] = useState("");
  const [whisperModel, setWhisperModel] = useState({ phase: "idle", progress: null, message: "" });
  const [whisperRetry, setWhisperRetry] = useState(0);
  const [transcriptionProvider, setTranscriptionProvider] = useLocalStorage(
    "speakstage.transcriptionProvider",
    "browser",
    (value) => ["browser", "whisper.cpp", "gemini-transcribe", "groq-whisper"].includes(value)
  );
  useEffect(() => {
    try { window.localStorage.removeItem("vocabSpeak.geminiApiKey"); } catch { /* unavailable */ }
  }, []);
  useEffect(() => {
    if (transcriptionProvider !== "whisper.cpp") {
      setWhisperModel({ phase: "idle", progress: null, message: "" });
      return undefined;
    }
    let active = true;
    setWhisperModel({
      phase: "preparing",
      progress: null,
      message: "Preparing Whisper Base in the background…",
    });
    prepareWhisper((message, progress, phase) => {
      if (active) setWhisperModel({ message, progress, phase });
    }).then(() => {
      if (active) {
        setWhisperModel({ phase: "ready", progress: 100, message: "Whisper Base is ready." });
      }
    }).catch((error) => {
      if (active) {
        setWhisperModel({
          phase: "error",
          progress: null,
          message: transcriptionErrorMessage(error),
        });
      }
    });
    return () => { active = false; };
  }, [transcriptionProvider, whisperRetry]);
  const [lastPracticeDate, setLastPracticeDate] = useLocalStorage(
    "speakstage.lastDate",
    null,
    (v) => v === null || typeof v === "string"
  );
  const [streak, setStreak] = useLocalStorage("speakstage.streak", 0, (v) => typeof v === "number" && v >= 0);

  const [spinning, setSpinning] = useState(false);
  const [spinDisplay, setSpinDisplay] = useState(topic);
  const [justLanded, setJustLanded] = useState(false);

  const spinTimeoutRef = useRef(null);
  const spinRunIdRef = useRef(0);

  useEffect(() => () => clearTimeout(spinTimeoutRef.current), []);

  // Delayed stage swap (replaces framer-motion's <AnimatePresence mode="wait">):
  // fade the old stage out, swap content after the fade, new stage fades in.
  const [renderedStage, setRenderedStage] = useState(stage);
  const [leaving, setLeaving] = useState(false);
  useAnimatedFavicon({ category, active: renderedStage === "session" });
  useScrollReveal(stageRef, renderedStage);
  const [booted, setBooted] = useState(() =>
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const wantIntroRef = useRef(!booted);

  useEffect(() => {
    if (booted) return undefined;
    const t = setTimeout(() => setBooted(true), 2400);
    const onKey = (e) => { if (e.key === "Escape") setBooted(true); };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [booted]);

  const navigateViewport = (target) => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const behavior = reduced ? "instant" : "smooth";
    if (target === "deck") {
      document.getElementById("prompt-section-title")?.scrollIntoView({ behavior, block: "start" });
    } else if (target === "loop") {
      document.getElementById("practice-loop")?.scrollIntoView({ behavior, block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: target === "smooth-top" ? behavior : "instant" });
    }
  };

  useEffect(() => {
    if (previousStage.current === renderedStage) return;
    previousStage.current = renderedStage;
    navigateViewport(navigationTarget.current);
    navigationTarget.current = "top";
  }, [renderedStage]);

  const goHome = (target = "top") => {
    if (renderedStage === "select" && stage === "select") navigateViewport(target);
    else { navigationTarget.current = target; setStage("select"); }
  };

  useEffect(() => {
    if (stage === renderedStage) return;
    setLeaving(true);
    const t = setTimeout(() => {
      setRenderedStage(stage);
      setLeaving(false);
    }, STAGE_FADE_MS);
    return () => clearTimeout(t);
  }, [stage, renderedStage]);

  const combinedPool = useMemo(() => [...TOPICS, ...customTopics], [customTopics]);
  useEffect(() => {
    if (!topic) {
      const match = getRandomTopic(combinedPool, { category, difficulty });
      if (match) setTopic(match);
    }
  }, [combinedPool, category, difficulty, topic]);
  const targetSeconds = (DIFFICULTIES.find((d) => d.id === topic?.difficulty)?.minutes ?? 3) * 60;
  const activeTopic = practice?.topic ?? topic;
  const activeTargetSeconds = practice?.targetSeconds ?? targetSeconds;
  const selectedProvider = transcriptionProviders.find((provider) => provider.id === transcriptionProvider)
    || transcriptionProviders[0];

  const startGeneralSession = () => {
    if (!topic) return;
    setPractice({ topic, targetSeconds, mode: "general", techContext: null });
    setStage("session");
  };

  const startTechSession = ({ topic: techTopic, targetSeconds: techTargetSeconds, techContext }) => {
    setPractice({ topic: techTopic, targetSeconds: techTargetSeconds, mode: "tech", techContext });
    setStage("session");
  };

  const pickTopic = async (opts = {}) => {
    const nextCategory = opts.category ?? category;
    const nextDifficulty = opts.difficulty ?? difficulty;
    const pool = combinedPool;
    const runId = ++spinRunIdRef.current;

    setSpinning(true);
    setJustLanded(false);

    // Phase 1: fast continuous spin while we resolve the final topic.
    let stillFast = true;
    const fastTick = () => {
      if (!stillFast || spinRunIdRef.current !== runId) return;
      setSpinDisplay(pool[Math.floor(Math.random() * pool.length)]);
      spinTimeoutRef.current = setTimeout(fastTick, FAST_TICK_MS);
    };
    fastTick();

    const finalTopic = getRandomTopic(pool, {
      category: nextCategory,
      difficulty: nextDifficulty,
      excludeId: topic?.id,
    });
    if (!finalTopic) {
      stillFast = false;
      clearTimeout(spinTimeoutRef.current);
      setTopic(null);
      setSpinDisplay(null);
      setSpinning(false);
      return;
    }

    if (spinRunIdRef.current !== runId) return; // a newer spin superseded this one

    stillFast = false;
    clearTimeout(spinTimeoutRef.current);

    // Phase 2: decelerating landing sequence ending exactly on finalTopic.
    await new Promise((resolve) => {
      let tick = 0;
      const step = () => {
        if (spinRunIdRef.current !== runId) return resolve();
        if (tick < LAND_TICKS - 1) {
          setSpinDisplay(pool[Math.floor(Math.random() * pool.length)]);
          tick += 1;
          const progress = tick / LAND_TICKS;
          const delay = 60 + progress * progress * 240;
          spinTimeoutRef.current = setTimeout(step, delay);
        } else {
          setSpinDisplay(finalTopic);
          spinTimeoutRef.current = setTimeout(resolve, 340);
        }
      };
      step();
    });

    if (spinRunIdRef.current !== runId) return;

    setTopic(finalTopic);
    setSpinning(false);
    setJustLanded(true);
    setTimeout(() => setJustLanded(false), 700);
  };

  const handleCategory = (id) => {
    setCategory(id);
    pickTopic({ category: id });
  };

  const handleDifficulty = (id) => {
    setDifficulty(id);
    pickTopic({ difficulty: id });
  };

  const addCustomTopic = (t) => setCustomTopics((prev) => [...prev, t]);
  const deleteCustomTopic = (id) => setCustomTopics((prev) => prev.filter((t) => t.id !== id));

  const runCoaching = (result, sessionTopic) => {
    const coachRun = ++coachRunRef.current;
    if (!result.transcript?.trim()) {
      setCoachingState({ status: "empty" });
      return;
    }
    const saved = savedSessionRef.current;
    setCoachingState({ status: "loading" });
    evaluateTranscript({
      supabase,
      transcript: result.transcript,
      topic: sessionTopic.title,
      topicPrompt: sessionTopic.prompt,
      difficulty: sessionTopic.difficulty,
      geminiApiKey,
      requestId: result.requestId,
      mode: practice?.mode ?? "general",
      techContext: practice?.techContext ?? null,
    }).then(async (evaluation) => {
      if (coachRunRef.current === coachRun) setCoachingState({ status: "ready", evaluation });
      if (saved?.requestId === result.requestId && saved.userId === user?.id) {
        try {
          const id = await saved.promise;
          await saveSessionEvaluation(supabase, id, evaluation);
        } catch {
          if (coachRunRef.current === coachRun) {
            setHistorySaveState({ status: "error", message: "The transcript or feedback could not be saved. Your feedback is still visible here." });
          }
        }
      }
    }).catch((error) => {
      if (coachRunRef.current === coachRun) setCoachingState({ status: "error", message: error.message });
    });
  };

  const computeSessionStats = (result, sessionTopic) => {
    const stats = analyzeSpeech(result.transcript, {
      durationSeconds: result.durationSeconds,
      keywords: sessionTopic.keywords,
      // "um"/"uh" recovered from interim diffs — Chrome drops them from finals.
      strippedFillers: result.strippedFillers,
    });
    // Waveform metrics (pauses/volume/pitch) — null when the mic was denied
    // or too little speech was captured. result.micFloorDb is the measured
    // noise floor when the mic check ran, null otherwise (adaptive fallback).
    stats.audio = analyzeAudio(result.audioSamples, result.micFloorDb);
    // Word-choice stats: diversity, overuse, keyword timing — null on empty
    // transcript.
    stats.vocab = analyzeVocabulary(result.transcript, {
      segments: result.speechSegments,
      keywords: sessionTopic.keywords,
      durationSeconds: result.durationSeconds,
    });
    // Transcript words aligned onto the waveform (per-word volume, pause
    // markers, untranscribed-sound count). Prefer the sample-exact decoded
    // playback waveform when available so word highlights match playback.
    const waveformForAlign = result.playbackSamples?.length
      ? result.playbackSamples
      : result.audioSamples;
    stats.annotated = waveformForAlign?.length
      ? alignTranscript(result.speechSegments, waveformForAlign, result.micFloorDb)
      : null;
    return stats;
  };

  const cacheRecording = (result, stats) => {
    if (!result.audioBlob?.size) return;
    const tokens = stats.annotated?.tokens
      ?? buildFallbackTimeline(result.transcript, result.speechSegments, result.durationSeconds)?.tokens
      ?? null;
    saveSessionAudio({
      id: result.requestId,
      blob: result.audioBlob,
      durationSeconds: result.durationSeconds,
      offsetSeconds: result.audioOffsetSeconds ?? 0,
      tokens,
      transcript: result.transcript ?? "",
    });
  };

  const finishSession = (rawResult) => {
    const result = { ...rawResult, requestId: crypto.randomUUID() };
    const sessionTopic = practice?.topic ?? topic;
    const stats = computeSessionStats(result, sessionTopic);
    refineRunRef.current += 1;
    setRefineState({ status: "idle", message: "" });
    setSessionResult({ result, stats });
    cacheRecording(result, stats);

    const saveRun = ++saveRunRef.current;
    if (user && supabase) {
      setHistorySaveState({ status: "saving" });
      const promise = savePracticeSession(supabase, user.id, sessionTopic, result, stats);
      savedSessionRef.current = { requestId: result.requestId, userId: user.id, promise };
      promise
        .then(() => {
          if (saveRunRef.current === saveRun) setHistorySaveState({ status: "saved" });
        })
        .catch((error) => {
          if (saveRunRef.current === saveRun) {
            setHistorySaveState({ status: "error", message: error.message || "please try again" });
          }
        });
    } else {
      savedSessionRef.current = null;
      setHistorySaveState({ status: "signed-out" });
    }
    runCoaching(result, sessionTopic);

    const today = dateKey();
    const meaningfulPractice = result.durationSeconds >= 30 &&
      (stats.wordCount >= 20 || (stats.audio?.voicedSeconds ?? 0) >= 15);
    if (meaningfulPractice && lastPracticeDate !== today) {
      setStreak(lastPracticeDate === yesterdayKey() ? streak + 1 : 1);
      setLastPracticeDate(today);
    }

    setStage("results");
  };

  const refineWithWhisper = async () => {
    if (!sessionResult || refineState.status === "loading") return;
    const { result } = sessionResult;
    const sessionTopic = practice?.topic ?? topic;
    const sourceBlob = result.rawAudioBlob ?? result.audioBlob;
    if (!sourceBlob?.size) return;
    const run = ++refineRunRef.current;
    setRefineState({ status: "loading", message: "Loading Whisper Base…" });
    try {
      const whisper = await transcribeWithWhisper(sourceBlob, (message) => {
        if (refineRunRef.current === run) setRefineState({ status: "loading", message });
      });
      if (refineRunRef.current !== run) return;
      const offset = result.audioOffsetSeconds ?? 0;
      const shiftedSegments = offset > 0
        ? whisper.segments.map((seg) => ({
          ...seg,
          ...(Number.isFinite(seg.startedAt) ? { startedAt: seg.startedAt + offset } : {}),
          endedAt: seg.endedAt + offset,
        }))
        : whisper.segments;
      const updatedResult = {
        ...result,
        transcript: whisper.transcript,
        speechSegments: shiftedSegments,
        strippedFillers: {},
        transcriptionProvider: "whisper.cpp",
        transcriptionError: "",
      };
      const updatedStats = computeSessionStats(updatedResult, sessionTopic);
      setRefineState({ status: "idle", message: "" });
      setSessionResult({ result: updatedResult, stats: updatedStats });
      cacheRecording(updatedResult, updatedStats);
      runCoaching(updatedResult, sessionTopic);
    } catch (error) {
      if (refineRunRef.current === run) {
        setRefineState({ status: "error", message: transcriptionErrorMessage(error) });
      }
    }
  };

  const heroPrompt = spinning && spinDisplay ? spinDisplay : topic;
  const heroCategoryLabel = CATEGORIES.find((c) => c.id === heroPrompt?.category)?.label;

  return (
    <div className={`app-shell ${booted ? "is-booted" : "is-booting"}`}>
      <Header
        onHome={() => goHome()}
        onOpenDeck={() => goHome("deck")}
        onOpenTech={() => setStage("tech")}
        onOpenLoop={() => goHome("loop")}
        onOpenCustomTopics={() => setCustomModalOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenHistory={() => setHistoryOpen(true)}
        user={user}
        theme={theme}
        onToggleTheme={toggleTheme}
        streak={lastPracticeDate === dateKey() || lastPracticeDate === yesterdayKey() ? streak : 0}
      />

      <div
        ref={stageRef}
        className={`stage-fade ${leaving ? "is-leaving" : "is-entering"} ${renderedStage !== "session" ? "snow-stage" : ""}`}
      >
        {renderedStage === "select" && (
          <main className="select-stage home-stage" data-category={category}>
            <section className="home-hero hero" data-category={category}>
              <div className="home-hero-copy say">
                <p className="home-eyebrow"><span /> YOUR DAILY SPEAKING STUDIO</p>
                <h1 className="select-title" aria-label="What will you speak about?">
                  <JigglyText text="What will you speak about?" accentStart={14} bootStagger />
                </h1>
                <p className="select-sub sub">
                  One prompt, no script, real momentum. Pick a topic, speak out loud, and see what you can say.
                </p>
              </div>
              <div className="studio-scene">
                <span
                  className={`scene-word ${(HERO_WORDS[category] || "Speak").length > 6 ? "scene-word-long" : ""}`}
                  key={category}
                  aria-hidden="true"
                >
                  {HERO_WORDS[category] || "Speak"}
                </span>
                <JellyScene
                  category={category}
                  picking={spinning}
                  landed={justLanded}
                  intro={wantIntroRef.current}
                  onIntroDone={() => setBooted(true)}
                />
              </div>
              <div className="hero-dock press">
                <p className="scene-hint hint">Drag the jelly to stretch it — pull hard to split a piece</p>
                <div className="scene-roles ask" aria-label="Change speaking scene">
                  <GooPill dark most={35} />
                  <div className="line">
                    <label htmlFor="scene-category">Make it about</label>
                    <div className="scene-select-chip">
                      <span className="scene-select-value" aria-hidden="true">
                        {category === "all"
                          ? "Anything"
                          : CATEGORIES.find((c) => c.id === category)?.label || "Anything"}
                      </span>
                      <svg
                        className="scene-select-chevron"
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 6.25L8 10.25L12 6.25"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <select id="scene-category" value={category} onChange={(event) => handleCategory(event.target.value)}>
                        <option value="all">Anything</option>
                        {CATEGORIES.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="scene-actions">
                    <button
                      type="button"
                      className={`fat quiet hero-swap-btn ${spinning ? "is-swapping" : ""}`}
                      onClick={() => pickTopic()}
                      disabled={spinning}
                      aria-label="Swap"
                    >
                      <span className="swap-icon" aria-hidden="true">↻</span>
                      <span>{spinning ? "Picking…" : "Swap"}</span>
                    </button>
                    <button
                      type="button"
                      className="fat hero-speak-btn"
                      onClick={startGeneralSession}
                      disabled={!topic || spinning}
                    >
                      <span>Speak</span>
                      <span className="speak-arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
                <div className="scene-prompt" aria-live="polite">
                  <div className={`scene-prompt-pill ${spinning ? "is-picking" : ""} ${justLanded ? "is-landed" : ""}`}>
                    <span className="scene-prompt-dot" aria-hidden="true" />
                    <div className="scene-prompt-reel">
                      <span
                        className={`scene-prompt-item ${spinning ? "is-cycling" : "is-settled"}`}
                        key={heroPrompt ? `${heroPrompt.id}-${spinning ? "spin" : "set"}` : "empty"}
                      >
                        {heroCategoryLabel && (
                          <span className="scene-prompt-badge">{heroCategoryLabel}</span>
                        )}
                        <span className="scene-prompt-title">
                          {heroPrompt?.title || "Finding a prompt…"}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="home-layout">
              <section className="practice-main scroll-reveal" aria-labelledby="prompt-section-title">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">THE PROMPT DECK</p>
                    <h2 id="prompt-section-title" aria-label="What’s on your mind?">
                      <JigglyText text="What’s on your mind?" />
                    </h2>
                  </div>
                  <span className="prompt-count">{getTopicsByFilter(combinedPool, { category, difficulty }).length} prompts</span>
                </div>
                <CategoryPicker
                  category={category}
                  difficulty={difficulty}
                  onCategory={handleCategory}
                  onDifficulty={handleDifficulty}
                />
                <TopicCard
                  topic={topic}
                  spinning={spinning}
                  spinDisplay={spinDisplay}
                  justLanded={justLanded}
                  onShuffle={() => pickTopic()}
                  onStart={startGeneralSession}
                />
                <div className="custom-hint">
                  <span>Make the deck yours.</span>
                  <button onClick={() => setCustomModalOpen(true)} className="custom-hint-btn">
                    Add a personal prompt <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </section>

              <aside className="practice-aside">
                <section className="aside-card rhythm-card scroll-reveal" style={{ "--reveal-delay": "70ms" }}>
                  <p className="eyebrow">YOUR RHYTHM</p>
                  <div className="rhythm-number">
                    <strong>{streak > 0 ? streak : "—"}</strong>
                    <span>{streak === 1 ? "day streak" : "days streak"}</span>
                  </div>
                  <p className="aside-copy">
                    {streak > 0
                      ? "A little practice, repeated, adds up."
                      : "Your first session is a good place to start."}
                  </p>
                  {!user && (
                    <button className="aside-link" onClick={() => setAccountOpen(true)}>
                      Save your progress <span aria-hidden="true">↗</span>
                    </button>
                  )}
                </section>
                <section className="aside-card provider-card scroll-reveal" style={{ "--reveal-delay": "140ms" }}>
                  <div className="provider-head">
                    <span className="jelly-bullet" aria-hidden="true" />
                    <p className="eyebrow">TRANSCRIPTION</p>
                  </div>
                  <h3>{selectedProvider.label}</h3>
                  <p className="aside-copy">
                    {selectedProvider.id === "whisper.cpp"
                      ? "On-device Whisper Base, prepared in the background."
                      : selectedProvider.id === "gemini-transcribe"
                        ? "Gemini Transcribe 1 with word timestamps after you finish."
                        : selectedProvider.id === "groq-whisper"
                          ? "Fast transcription after you finish."
                          : "Live captions from your browser’s speech service."}
                  </p>
                  {selectedProvider.id === "whisper.cpp" && (
                    <WhisperModelStatus
                      status={whisperModel}
                      onRetry={() => setWhisperRetry((attempt) => attempt + 1)}
                    />
                  )}
                  <button className="aside-link" onClick={() => setSettingsOpen(true)}>
                    Provider settings <span aria-hidden="true">↗</span>
                  </button>
                </section>
                <div className="aside-note scroll-reveal" style={{ "--reveal-delay": "210ms" }}>
                  <span className="aside-note-number">A NOTE</span>
                  <p>There’s no perfect answer here. The point is finding your own.</p>
                </div>
              </aside>
            </div>
            <PracticeStory />
            <StudioFaq
              onStart={startGeneralSession}
              onOpenDeck={() => goHome("deck")}
              onOpenCustomTopics={() => setCustomModalOpen(true)}
              onOpenSettings={() => setSettingsOpen(true)}
              onTop={() => navigateViewport("smooth-top")}
            />
          </main>
        )}

        {renderedStage === "tech" && (
          <TechPracticePage onBack={() => goHome("deck")} onStart={startTechSession} />
        )}

        {renderedStage === "session" && (
          <Suspense fallback={<div className="stage-loading" aria-live="polite" />}>
            <SessionScreen
              topic={activeTopic}
              targetSeconds={activeTargetSeconds}
              onFinish={finishSession}
              onExit={() => setStage(practice?.mode === "tech" ? "tech" : "select")}
              backLabel={practice?.mode === "tech" ? "Back to tech practice" : undefined}
              transcriptionProvider={transcriptionProvider}
              onTranscriptionProvider={setTranscriptionProvider}
              whisperModel={whisperModel}
              onRetryWhisper={() => setWhisperRetry((attempt) => attempt + 1)}
              geminiApiKey={geminiApiKey}
              groqApiKey={groqApiKey}
              supabase={supabase}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          </Suspense>
        )}

        {renderedStage === "results" && sessionResult && (
          <Suspense fallback={<div className="stage-loading" aria-live="polite" />}>
            <StatsPanel
              topic={activeTopic}
              result={sessionResult.result}
              stats={sessionResult.stats}
              historySaveState={historySaveState}
              coachingState={coachingState}
              techContext={practice?.techContext ?? null}
              onPracticeAnotherTech={practice?.mode === "tech" ? () => setStage("tech") : undefined}
              onRetryCoaching={() => runCoaching(sessionResult.result, activeTopic)}
              refineState={refineState}
              onRefineWithWhisper={refineWithWhisper}
              onRetry={() => setStage("session")}
              onNewTopic={() => {
                pickTopic();
                setStage("select");
              }}
            />
          </Suspense>
        )}
      </div>

      <CustomTopicModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        customTopics={customTopics}
        onAdd={addCustomTopic}
        onDelete={deleteCustomTopic}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        geminiApiKey={geminiApiKey}
        onSaveGeminiApiKey={setGeminiApiKey}
        groqApiKey={groqApiKey}
        onSaveGroqApiKey={setGroqApiKey}
      />

      <AuthModal open={accountOpen} onClose={() => setAccountOpen(false)} supabase={supabase} user={user} />
      {historyOpen && (
        <Suspense fallback={null}>
          <HistoryModal open={historyOpen} onClose={() => setHistoryOpen(false)} supabase={supabase} user={user} />
        </Suspense>
      )}

    </div>
  );
}
