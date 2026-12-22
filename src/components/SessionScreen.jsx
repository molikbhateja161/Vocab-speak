import { useEffect, useRef, useState } from "react";
import TimerRing from "./TimerRing.jsx";
import { KeywordHelperPill, MAX_SPLIT_WORDS, REVEAL_BATCH } from "./KeywordHelper.jsx";
import SpeechWaves from "./SpeechWaves.jsx";
import JellyScene from "./JellyScene.jsx";
import WhisperModelStatus from "./WhisperModelStatus.jsx";
import { useTranscription } from "../hooks/useTranscription.js";
import { transcriptionErrorMessage, transcriptionProviders } from "../lib/transcription.js";
import { useAudioAnalysis, checkMic } from "../hooks/useAudioAnalysis.js";
import { preparePlaybackAudio } from "../lib/playbackAudio.js";
import "./SessionScreen.css";

// Verdict from the pre-session mic check numbers.
function micVerdict({ floorDb, peakDb, voicedPct }) {
  if (voicedPct < 0.05 && floorDb < -70) {
    return "No voice detected — check that the right input device is selected and unmuted.";
  }
  if (peakDb > -1) {
    return "Signal is clipping — move a little further from the mic or lower the input gain.";
  }
  if (floorDb > -35) {
    return `Noisy room (floor ${floorDb} dB) — analysis will use your measured noise floor, but quieter is better.`;
  }
  return `Mic sounds good (noise floor ${floorDb} dB).`;
}

// Human-readable copy for browser speech recognition errors.
function friendlySpeechError(code) {
  switch (code) {
    case "not-allowed":
    case "service-not-allowed":
      return "Browser transcription needs microphone permission. Allow it in your browser settings.";
    case "audio-capture":
      return "The browser could not capture your microphone. Check the selected input device.";
    case "network":
      return "The browser's speech service lost its connection. Your captured words are preserved.";
    case "no-speech":
    case "recognition-ended":
      return "Browser transcription stopped. Retry to continue; your captured words are preserved.";
    case "recognition-start-failed":
      return "Browser transcription could not start. You can retry or continue with the timer.";
    default:
      return `Transcription error: ${code}.`;
  }
}

function transcriptionStatus(state) {
  switch (state) {
    case "receiving-audio": return "Transcription is listening.";
    case "transcribing": return "Transcribing your recording…";
    default: return "listening…";
  }
}

function providerHint(provider) {
  switch (provider) {
    case "whisper.cpp":
      return "Whisper Base downloads and initializes in the background before you speak, then stays cached in this browser.";
    case "gemini-transcribe":
      return "Audio is sent to Gemini Transcribe 1 after you finish. The app's server key is used by default; add a personal key in Settings to override it.";
    case "groq-whisper":
      return "Audio is sent to Groq after you finish. The app's server key is used by default; add a personal key in Settings to override it.";
    default:
      return "Uses your browser’s speech service for live captions; that service may process audio outside this device.";
  }
}

export default function SessionScreen({
  topic,
  targetSeconds,
  onFinish,
  onExit,
  backLabel = "Back to prompts",
  transcriptionProvider = "browser",
  onTranscriptionProvider = () => {},
  whisperModel,
  onRetryWhisper,
  geminiApiKey,
  groqApiKey,
  supabase = null,
  onOpenSettings,
  countdownStepMs = 1000,
}) {
  const [elapsed, setElapsed] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);
  const [maxRevealedCount, setMaxRevealedCount] = useState(0);
  const [running, setRunning] = useState(false);
  const [starting, setStarting] = useState(false);
  const [countdown, setCountdown] = useState(null); // null | 3 | 2 | 1
  const countdownTimerRef = useRef(null);
  const [finishing, setFinishing] = useState(false);
  const [micNotice, setMicNotice] = useState("");
  // Mic check: null | {phase: "quiet"|"speak"} | {done, floorDb, peakDb, voicedPct} | {done, error}
  const [micCheck, setMicCheck] = useState(null);
  const [micLevel, setMicLevel] = useState(-60);
  const intervalRef = useRef(null);
  const startedAtRef = useRef(null);
  const calibStreamRef = useRef(null);
  const micFloorRef = useRef(null);
  const micCheckRunRef = useRef(0);
  const finishingRef = useRef(false);
  const sessionRunRef = useRef(0);
  const micCheckAbortRef = useRef(null);

  const speech = useTranscription();
  const audio = useAudioAnalysis();
  const t0Ref = useRef(0);
  const streamRef = useRef(null);

  useEffect(() => {
    if (running) {
      startedAtRef.current = Date.now() - elapsed * 1000;
      intervalRef.current = setInterval(() => {
        setElapsed((Date.now() - startedAtRef.current) / 1000);
      }, 200);
    }
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  // If the user exits mid-session, stop any mic-check stream left open.
  useEffect(
    () => () => {
      sessionRunRef.current += 1;
      micCheckRunRef.current += 1;
      clearTimeout(countdownTimerRef.current);
      micCheckAbortRef.current?.abort();
      speech.cancel();
      calibStreamRef.current?.getTracks().forEach((t) => t.stop());
      calibStreamRef.current = null;
    },
    []
  );

  const runMicCheck = async () => {
    if (starting || running || finishing || (micCheck && !micCheck.done)) return;
    const runId = ++micCheckRunRef.current;
    micCheckAbortRef.current?.abort();
    const controller = new AbortController();
    micCheckAbortRef.current = controller;
    // A re-check replaces the old stream.
    calibStreamRef.current?.getTracks().forEach((t) => t.stop());
    calibStreamRef.current = null;
    micFloorRef.current = null;
    try {
      setMicCheck({ phase: "quiet" });
      const res = await checkMic(
        (db) => setMicLevel(db),
        (phase) => setMicCheck({ phase }),
        controller.signal
      );
      if (runId !== micCheckRunRef.current) {
        res.stream.getTracks().forEach((t) => t.stop());
        return;
      }
      calibStreamRef.current = res.stream;
      micFloorRef.current = res.floorDb;
      setMicCheck({ done: true, ...res });
    } catch {
      if (runId === micCheckRunRef.current) setMicCheck({ done: true, error: true });
    }
  };

  const clearCountdown = () => {
    clearTimeout(countdownTimerRef.current);
    countdownTimerRef.current = null;
    setCountdown(null);
  };

  // "Start speaking" runs a 3-2-1 countdown first, then begins the session.
  const startCountdown = () => {
    if (countdown !== null || starting || running || finishing || (micCheck && !micCheck.done)) return;
    let n = 3;
    setCountdown(n);
    const tick = () => {
      n -= 1;
      if (n > 0) {
        setCountdown(n);
        countdownTimerRef.current = setTimeout(tick, countdownStepMs);
      } else {
        countdownTimerRef.current = null;
        setCountdown(null);
        beginSession();
      }
    };
    countdownTimerRef.current = setTimeout(tick, countdownStepMs);
  };

  const beginSession = async () => {
    if (starting || running || finishing || (micCheck && !micCheck.done)) return;
    setStarting(true);
    setMicNotice("");
    finishingRef.current = false;
    const runId = ++sessionRunRef.current;
    try {
      // Wait for permission before starting the practice clock. If capture is
      // unavailable, the timer and browser recognition can still be attempted.
      const capture = await audio.start(undefined, {
        stream: calibStreamRef.current ?? undefined,
      });
      if (runId !== sessionRunRef.current) {
        capture?.stream.getTracks().forEach((track) => track.stop());
        return;
      }
      calibStreamRef.current = null;
      const stream = capture?.stream ?? null;
      const t0 = capture?.startTime ?? performance.now();
      t0Ref.current = t0;
      streamRef.current = stream;
      await speech.start(transcriptionProvider, {
        stream,
        startTime: t0,
      });
      if (runId !== sessionRunRef.current) {
        speech.cancel();
        audio.stop();
        return;
      }
      startedAtRef.current = Date.now();
      setElapsed(0);
      if (!stream) {
        setMicNotice("Microphone audio analysis is unavailable. The timer and browser transcription may still work.");
      }
      setRunning(true);
    } catch (error) {
      audio.stop();
      streamRef.current = null;
      if (runId !== sessionRunRef.current) return;
      setMicNotice(transcriptionErrorMessage(error));
    } finally {
      if (runId === sessionRunRef.current) setStarting(false);
    }
  };

  const endSession = async () => {
    if (finishingRef.current || !running) return;
    finishingRef.current = true;
    setFinishing(true);
    setRunning(false);
    clearInterval(intervalRef.current);
    const durationSeconds = startedAtRef.current
      ? Math.max(elapsed, (Date.now() - startedAtRef.current) / 1000)
      : elapsed;
    const runId = sessionRunRef.current;
    speech.finishInput();
    const rawAudioBlob = await speech.finishAudio();
    const audioSamples = audio.stop();
    const [finalSpeech, playbackAudio] = await Promise.all([
      speech.stop({ geminiApiKey, groqApiKey, supabase }),
      rawAudioBlob ? preparePlaybackAudio(rawAudioBlob, 0) : Promise.resolve({ playbackBlob: null, duration: null, samples: null }),
    ]);
    if (runId !== sessionRunRef.current) return;
    streamRef.current = null;

    // Timestamped final segments for waveform alignment. If the user finishes
    // mid-thought, the trailing interim text isn't in any segment yet — append
    // only a verified trailing word suffix so punctuation differences don't slice mid-word.
    const speechSegments = finalSpeech.segments.slice();
    const joined = speechSegments.map((s) => s.text).join(" ").trim();
    const full = (finalSpeech.transcript || "").trim();
    if (full && full !== joined) {
      if (!joined) {
        speechSegments.push({
          text: full,
          endedAt: durationSeconds,
          ...(finalSpeech.trailingHints?.length ? { wordHints: finalSpeech.trailingHints } : {}),
        });
      } else {
        const joinedWords = joined.split(/\s+/).filter(Boolean);
        const fullWords = full.split(/\s+/).filter(Boolean);
        if (fullWords.length > joinedWords.length) {
          const leftover = fullWords.slice(joinedWords.length).join(" ").trim();
          if (leftover) {
            speechSegments.push({
              text: leftover,
              endedAt: durationSeconds,
              ...(finalSpeech.trailingHints?.length ? { wordHints: finalSpeech.trailingHints } : {}),
            });
          }
        }
      }
    }

    const audioOffsetSeconds = finalSpeech.audioOffsetSeconds ?? 0;
    const playbackSamples = playbackAudio.samples?.length && audioOffsetSeconds > 0
      ? playbackAudio.samples.map((s) => ({ ...s, t: +(s.t + audioOffsetSeconds).toFixed(4) }))
      : playbackAudio.samples;

    onFinish({
        transcript: full,
        durationSeconds,
        keywordsRevealed: maxRevealedCount,
        audioSamples,
        playbackSamples,
        audioBlob: playbackAudio.playbackBlob ?? finalSpeech.audioBlob ?? null,
        rawAudioBlob: rawAudioBlob ?? null,
        audioOffsetSeconds,
        speechSegments,
        strippedFillers: finalSpeech.strippedFillers,
        transcriptionProvider,
        transcriptionError: finalSpeech.error
          ? transcriptionErrorMessage({ message: finalSpeech.error, detail: finalSpeech.errorDetail })
          : "",
        // Measured noise floor from the mic check (null = adaptive fallback).
        micFloorDb: micFloorRef.current,
      });
  };

  const maxRevealable = Math.min(topic.keywords?.length ?? 0, MAX_SPLIT_WORDS);
  const revealKeywords = () => {
    setRevealedCount((c) => {
      const next = Math.min(c + REVEAL_BATCH, maxRevealable);
      setMaxRevealedCount((max) => Math.max(max, next));
      return next;
    });
  };
  const hideKeywords = () => setRevealedCount(0);
  const visibleKeywords = topic.keywords?.length
    ? topic.keywords.slice(0, Math.min(revealedCount, MAX_SPLIT_WORDS))
    : [];

  const currentProvider = transcriptionProviders.find((provider) => provider.id === transcriptionProvider);
  const isActive = running || finishing;
  const micCheckContent = audio.supported && (
    <section className="mic-check-card">
      <div className="mic-check-card-heading">
        <span className="mic-check-symbol" aria-hidden="true">⌁</span>
        <div>
          <p className="eyebrow">A QUICK CHECK</p>
          <h3>Is your mic ready?</h3>
        </div>
      </div>
      {!micCheck && (
        <button onClick={runMicCheck} className="mic-check-action">Check microphone <span aria-hidden="true">→</span></button>
      )}
      {micCheck && !micCheck.done && (
        <div className="mic-check-progress">
          <div className="mic-meter-track">
            <div className="mic-meter-fill" style={{ width: `${Math.max(0, Math.min(100, ((micLevel + 60) / 55) * 100))}%` }} />
          </div>
          <p>{micCheck.phase === "quiet" ? "Listening to the room…" : "Say a few words…"} </p>
        </div>
      )}
      {micCheck?.done && !micCheck.error && (
        <div className="mic-check-result">
          <p>{micVerdict(micCheck)}</p>
          <button onClick={runMicCheck}>Check again</button>
        </div>
      )}
      {micCheck?.error && (
        <div className="mic-check-result">
          <p>Microphone access is blocked. Allow it in your browser, or start and approve the prompt.</p>
          <button onClick={runMicCheck}>Try again</button>
        </div>
      )}
    </section>
  );

  return (
    <main className={`session-screen ${isActive ? "is-active" : ""}`}>
      <SpeechWaves
        active={isActive || starting || countdown !== null}
        levelRef={audio.levelRef}
        bandsRef={audio.bandsRef}
      />
      {countdown !== null && (
        <div className="countdown-overlay" role="dialog" aria-modal="true" aria-label="Get ready">
          <div className="countdown-stage">
            <p className="countdown-label">Get ready</p>
            <div className="countdown-dial">
              <span className="countdown-ring" key={`ring-${countdown}`} aria-hidden="true" />
              <span className="countdown-ring countdown-ring-late" key={`ring2-${countdown}`} aria-hidden="true" />
              <span className="countdown-number" key={countdown} role="status" aria-live="assertive">{countdown}</span>
            </div>
            <button type="button" className="countdown-cancel" onClick={clearCountdown}>Cancel</button>
          </div>
        </div>
      )}
      <div className="session-toolbar">
        <button onClick={onExit} className="back-link"><span aria-hidden="true">←</span> {backLabel}</button>
        <p className="session-step"><span /> SPEAKING SESSION <b>01</b></p>
      </div>

      <div className="session-layout">
        <section className="session-main">
          <div className="session-jelly-stage">
            {topic.keywords?.length > 0 && (
              <div className="session-jelly-top">
                <KeywordHelperPill
                  keywords={topic.keywords}
                  revealedCount={revealedCount}
                  onReveal={revealKeywords}
                  onHide={hideKeywords}
                />
              </div>
            )}
            <div className="session-jelly">
              <JellyScene
                category={topic.category}
                active={isActive || starting}
                split={visibleKeywords.length > 0}
                splitLabels={visibleKeywords}
                levelRef={audio.levelRef}
              />
            </div>
          </div>
          <div className="session-head">
            <p className="eyebrow">TODAY’S PROMPT</p>
            <h1 className="session-title">{topic.title}</h1>
            <p className="session-prompt">{topic.prompt}</p>
          </div>

          <div className="session-brief">
            <span className="brief-mark" aria-hidden="true">“</span>
            <div>
              <p className="eyebrow">A THOUGHT TO START WITH</p>
              <p>Take a position. Use the hint words as a starting point. Pauses are part of thinking.</p>
            </div>
          </div>

          {!isActive ? (
            <section className="transcription-choice">
              <div className="transcription-choice-heading">
                <div>
                  <p className="eyebrow">CAPTIONS & TRANSCRIPTION</p>
                  <h2>Choose your listening mode</h2>
                </div>
                <span className="provider-number">{String(transcriptionProviders.length).padStart(2, "0")}</span>
              </div>
              <label className="sr-only" htmlFor="transcription-provider">Transcription provider</label>
              <select
                id="transcription-provider"
                className="input transcription-select"
                value={transcriptionProvider}
                onChange={(event) => onTranscriptionProvider(event.target.value)}
                disabled={starting}
              >
                {transcriptionProviders.map((provider) => (
                  <option key={provider.id} value={provider.id}>{provider.label}</option>
                ))}
              </select>
              <p className="transcription-hint">{providerHint(transcriptionProvider)}</p>
              {transcriptionProvider === "whisper.cpp" && (
                <WhisperModelStatus status={whisperModel} onRetry={onRetryWhisper} />
              )}
            </section>
          ) : (
            <section className="transcript-live" aria-live="polite" aria-label="Live transcript">
              <div className="transcript-live-heading">
                <span className={`transcript-pulse ${speech.error ? "has-error" : ""}`} />
                <span>
                  {speech.error
                    ? "TRANSCRIPTION PAUSED"
                    : speech.transcribing
                      ? "TRANSCRIBING"
                      : speech.usingLivePreview
                        ? "LIVE PREVIEW"
                        : "LIVE TRANSCRIPT"}
                </span>
                {running && speech.recordingAudio && (
                  <span className="recording-badge" title="Recording audio for synced playback">
                    <i aria-hidden="true" /> REC
                  </span>
                )}
                <span className="engine-badge">
                  {speech.usingLivePreview && !speech.transcribing
                    ? `Browser speech → ${currentProvider?.label}`
                    : currentProvider?.label}
                </span>
              </div>
              <p className="transcript-copy">
                {speech.finalTranscript && <span className="transcript-final">{speech.finalTranscript} </span>}
                {speech.interimTranscript && <span className="transcript-interim">{speech.interimTranscript}</span>}
                {!speech.error && !speech.finalTranscript && !speech.interimTranscript && (
                  <span className="transcript-waiting">{speech.status || transcriptionStatus(speech.connectionState)}</span>
                )}
                {speech.error && <span className="transcript-waiting">Your audio and session timer are safe. You can still finish the session.</span>}
              </p>
              {speech.status && speech.transcribing && (
                <div className="transcript-progress" role="status">
                  <span className="transcript-progress-bar" />
                  {speech.status}
                </div>
              )}
            </section>
          )}

          {speech.error && isActive && (
            <div className="session-error-card" role="status">
              <p>{transcriptionProvider === "browser"
                ? friendlySpeechError(speech.error)
                : transcriptionErrorMessage({ message: speech.error })}</p>
              {transcriptionProvider === "browser" ? (
                <button className="session-error-retry" onClick={() => {
                  speech.prepare();
                  speech.start(transcriptionProvider, { stream: streamRef.current, startTime: t0Ref.current, preserve: true });
                }}>Retry browser transcription</button>
              ) : (
                <button className="session-error-retry" onClick={onOpenSettings}>Review provider settings</button>
              )}
            </div>
          )}

          {micNotice && (
            <div className="session-provider-warning" role="status">
              <p>{micNotice}</p>
              {onOpenSettings && <button className="session-error-retry" onClick={onOpenSettings}>Open settings</button>}
            </div>
          )}
        </section>

        <aside className="session-sidebar">
          <section className="session-clock-card">
            <div className="session-clock-heading">
              <p className="eyebrow">{isActive ? "YOUR TIME" : "YOUR SESSION"}</p>
              <span className={`clock-state ${running ? "clock-state-live" : ""}`}>
                <i /> {running
                  ? "IN PROGRESS"
                  : finishing
                    ? "WRAPPING UP"
                    : targetSeconds % 60 === 0
                      ? `${targetSeconds / 60} MIN`
                      : `${Math.floor(targetSeconds / 60)}:${String(targetSeconds % 60).padStart(2, "0")}`}
              </span>
            </div>
            <TimerRing elapsedSeconds={elapsed} targetSeconds={targetSeconds} listening={running} />
            <p className="clock-caption">{running ? "Stay with the thought. You have time." : "A short practice. Your own pace."}</p>
          </section>

          {!isActive && micCheckContent}

          <section className="session-control-card">
            {!isActive ? (
              <>
                <p className="eyebrow">READY WHEN YOU ARE</p>
                <button onClick={startCountdown} className="btn-primary session-start" disabled={starting || countdown !== null || !!(micCheck && !micCheck.done)}>
                  {countdown !== null ? "Get ready…" : starting ? "Preparing microphone…" : <>Start speaking <span aria-hidden="true">→</span></>}
                </button>
                {transcriptionProvider === "browser" && !speech.supported && (
                  <p className="session-note">Browser speech is unavailable here. Choose Whisper.cpp or a configured provider.</p>
                )}
              </>
            ) : (
              <>
                <p className="eyebrow">{finishing ? "ONE MOMENT" : "WHEN YOU’RE READY"}</p>
                <button onClick={endSession} className="btn-primary session-finish" disabled={finishing}>
                  {finishing
                    ? speech.transcribing ? speech.status || "Transcribing…" : "Finishing transcript…"
                    : <>Finish session <span aria-hidden="true">→</span></>}
                </button>
              </>
            )}
            <p className="session-privacy">Your voice metrics stay on this device. {providerHint(transcriptionProvider)}</p>
          </section>
        </aside>
      </div>
    </main>
  );
}
