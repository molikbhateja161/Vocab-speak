import { useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import CategoryPicker from "./components/CategoryPicker.jsx";
import TopicCard from "./components/TopicCard.jsx";
import SnowField from "./components/SnowField.jsx";
import SessionScreen from "./components/SessionScreen.jsx";
import StatsPanel from "./components/StatsPanel.jsx";
import CustomTopicModal from "./components/CustomTopicModal.jsx";
import AuthModal from "./components/AuthModal.jsx";
import HistoryModal from "./components/HistoryModal.jsx";
import SettingsModal from "./components/SettingsModal.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useAuth } from "./hooks/useAuth.js";
import { useTheme } from "./hooks/useTheme.js";
import { savePracticeSession, saveSessionEvaluation } from "./lib/sessionHistory.js";
import { evaluateTranscript } from "./lib/coach.js";
import { getRandomTopic, getTopicsByFilter, TOPICS, DIFFICULTIES } from "./data/topics.js";
import { analyzeSpeech } from "./lib/analyzeSpeech.js";
import { analyzeVocabulary } from "./lib/analyzeVocabulary.js";
import { analyzeAudio } from "./lib/analyzeAudio.js";
import { alignTranscript } from "./lib/alignTranscript.js";
import { prepareWhisper, transcriptionErrorMessage, transcriptionProviders } from "./lib/transcription.js";
import WhisperModelStatus from "./components/WhisperModelStatus.jsx";
import "./App.css";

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

export default function App() {
  const [stage, setStage] = useState("select"); // select | session | results
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [topic, setTopic] = useState(() => getRandomTopic(TOPICS, {}));
  const [sessionResult, setSessionResult] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historySaveState, setHistorySaveState] = useState({ status: "" });
  const [coachingState, setCoachingState] = useState({ status: "idle" });
  const stageRef = useRef(null);
  const saveRunRef = useRef(0);
  const coachRunRef = useRef(0);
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
    (value) => ["browser", "whisper.cpp", "gemini-live", "groq-whisper"].includes(value)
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
  const selectedProvider = transcriptionProviders.find((provider) => provider.id === transcriptionProvider)
    || transcriptionProviders[0];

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

  const finishSession = (rawResult) => {
    const result = { ...rawResult, requestId: crypto.randomUUID() };
    const stats = analyzeSpeech(result.transcript, {
      durationSeconds: result.durationSeconds,
      keywords: topic.keywords,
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
      keywords: topic.keywords,
      durationSeconds: result.durationSeconds,
    });
    // Transcript words aligned onto the waveform (per-word volume, pause
    // markers, untranscribed-sound count) — null when either side is missing.
    stats.annotated = stats.audio
      ? alignTranscript(result.speechSegments, result.audioSamples, result.micFloorDb)
      : null;
    setSessionResult({ result, stats });

    const saveRun = ++saveRunRef.current;
    if (user && supabase) {
      setHistorySaveState({ status: "saving" });
      const promise = savePracticeSession(supabase, user.id, topic, result, stats);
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
    runCoaching(result, topic);

    const today = dateKey();
    const meaningfulPractice = result.durationSeconds >= 30 &&
      (stats.wordCount >= 20 || (stats.audio?.voicedSeconds ?? 0) >= 15);
    if (meaningfulPractice && lastPracticeDate !== today) {
      setStreak(lastPracticeDate === yesterdayKey() ? streak + 1 : 1);
      setLastPracticeDate(today);
    }

    setStage("results");
  };

  return (
    <div className="app-shell">
      <Header
        onHome={() => setStage("select")}
        onOpenCustomTopics={() => setCustomModalOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenHistory={() => setHistoryOpen(true)}
        user={user}
        theme={theme}
        onToggleTheme={toggleTheme}
        streak={lastPracticeDate === dateKey() || lastPracticeDate === yesterdayKey() ? streak : 0}
      />

      {renderedStage !== "session" && <SnowField targetRef={stageRef} />}
      <div
        ref={stageRef}
        className={`stage-fade ${leaving ? "is-leaving" : "is-entering"} ${renderedStage !== "session" ? "snow-stage" : ""}`}
      >
        {renderedStage === "select" && (
          <main className="select-stage home-stage">
            <section className="home-hero">
              <div className="home-hero-copy">
                <p className="home-eyebrow"><span /> YOUR DAILY SPEAKING STUDIO</p>
                <h1 className="select-title">
                  Find your words.<br />
                  <em>Make them yours.</em>
                </h1>
                <p className="select-sub">
                  A good conversation starts with one clear thought. Pick a prompt, speak without a script, and see what you can say.
                </p>
                <div className="hero-facts" aria-label="Practice overview">
                  <span><b>01</b> choose a prompt</span>
                  <span><b>02</b> speak it out</span>
                  <span><b>03</b> learn from the replay</span>
                </div>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="hero-orbit hero-orbit-one" />
                <div className="hero-orbit hero-orbit-two" />
                <div className="hero-disc">
                  <span className="hero-disc-mark">V</span>
                  <span className="hero-disc-caption">VOICE<br />IN MOTION</span>
                  <span className="hero-disc-number">01</span>
                </div>
                <span className="hero-spark hero-spark-one">✳</span>
                <span className="hero-spark hero-spark-two">✳</span>
              </div>
            </section>

            <div className="home-layout">
              <section className="practice-main" aria-labelledby="prompt-section-title">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">THE PROMPT DECK</p>
                    <h2 id="prompt-section-title">What’s on your mind?</h2>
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
                  onStart={() => topic && setStage("session")}
                />
                <div className="custom-hint">
                  <span>Make the deck yours.</span>
                  <button onClick={() => setCustomModalOpen(true)} className="custom-hint-btn">
                    Add a personal prompt <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </section>

              <aside className="practice-aside">
                <section className="aside-card rhythm-card">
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
                <section className="aside-card provider-card">
                  <div className="provider-icon" aria-hidden="true">◉</div>
                  <p className="eyebrow">TRANSCRIPTION</p>
                  <h3>{selectedProvider.label}</h3>
                  <p className="aside-copy">
                    {selectedProvider.id === "whisper.cpp"
                      ? "On-device Whisper Base, prepared in the background."
                      : selectedProvider.id === "gemini-live"
                        ? "Live captions through Gemini."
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
                <div className="aside-note">
                  <span className="aside-note-number">A NOTE</span>
                  <p>There’s no perfect answer here. The point is finding your own.</p>
                </div>
              </aside>
            </div>
          </main>
        )}

        {renderedStage === "session" && (
          <SessionScreen
            topic={topic}
            targetSeconds={targetSeconds}
            onFinish={finishSession}
            onExit={() => setStage("select")}
            transcriptionProvider={transcriptionProvider}
            onTranscriptionProvider={setTranscriptionProvider}
            whisperModel={whisperModel}
            onRetryWhisper={() => setWhisperRetry((attempt) => attempt + 1)}
            geminiApiKey={geminiApiKey}
            groqApiKey={groqApiKey}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {renderedStage === "results" && sessionResult && (
          <StatsPanel
            topic={topic}
            result={sessionResult.result}
            stats={sessionResult.stats}
            historySaveState={historySaveState}
            coachingState={coachingState}
            onRetryCoaching={() => runCoaching(sessionResult.result, topic)}
            onRetry={() => setStage("session")}
            onNewTopic={() => {
              pickTopic();
              setStage("select");
            }}
          />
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
      <HistoryModal open={historyOpen} onClose={() => setHistoryOpen(false)} supabase={supabase} user={user} />

    </div>
  );
}
