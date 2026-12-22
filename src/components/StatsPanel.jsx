import { useCallback, useMemo, useRef, useState } from "react";
import { formatDuration } from "../lib/analyzeSpeech.js";
import { buildFallbackTimeline } from "../lib/alignTranscript.js";
import SyncedTranscriptPlayer from "./SyncedTranscriptPlayer.jsx";
import JellyScene from "./JellyScene.jsx";
import { transcriptionProviders } from "../lib/transcription.js";
import "./StatsPanel.css";

function StatBlock({ label, value, sub, delay }) {
  return (
    <div className="card stat-block" style={{ animationDelay: `${delay}s` }}>
      <p className="stat-value">{value}</p>
      <p className="label-xs stat-label">{label}</p>
      {sub && <p className="stat-sub">{sub}</p>}
    </div>
  );
}

// Tiny inline-SVG loudness curve with pause ticks — no chart lib needed.
function VolumeSpark({ spark, sparkPauses }) {
  const W = 300;
  const H = 56;
  const PAD = 4;
  const n = spark.length;
  const MIN_DB = -60;
  const x = (i) => PAD + (i / Math.max(n - 1, 1)) * (W - 2 * PAD);
  const y = (db) => H - PAD - (Math.max(db, MIN_DB) - MIN_DB) / -MIN_DB * (H - 2 * PAD);
  const points = spark.map((db, i) => `${x(i).toFixed(1)},${y(db).toFixed(1)}`).join(" ");

  return (
    <svg className="spark-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Volume over time">
      <polyline points={points} fill="none" className="spark-line" />
      {sparkPauses.map((p, i) => (
        <line
          key={i}
          x1={PAD + p * (W - 2 * PAD)}
          x2={PAD + p * (W - 2 * PAD)}
          y1={H - 8}
          y2={H - 2}
          className="spark-pause"
        />
      ))}
    </svg>
  );
}

export default function StatsPanel({
  topic,
  result,
  stats,
  onRetry,
  onNewTopic,
  techContext = null,
  onPracticeAnotherTech,
  historySaveState,
  coachingState,
  onRetryCoaching,
  refineState,
  onRefineWithWhisper,
}) {
  const hasTranscript = result.transcript?.trim().length > 0;
  const a = stats.audio;
  const [playbackActive, setPlaybackActive] = useState(false);
  const playbackLevelRef = useRef(-60);
  // Short voiced regions in the waveform that no transcript words landed on.
  const leftoverCount = stats.annotated?.leftoverCount ?? 0;
  const providerLabel = transcriptionProviders.find((provider) => provider.id === result.transcriptionProvider)?.label;

  const syncedTokens = useMemo(() => {
    if (stats.annotated?.tokens?.length) return stats.annotated.tokens;
    if (!hasTranscript) return null;
    return buildFallbackTimeline(result.transcript, result.speechSegments, result.durationSeconds)?.tokens ?? null;
  }, [stats.annotated, hasTranscript, result.transcript, result.speechSegments, result.durationSeconds]);

  const highlights = useMemo(() => {
    if (!hasTranscript) return null;
    const fillerWords = [
      ...Object.keys(stats.fillerCounts ?? {}),
      ...Object.keys(stats.possibleFillerCounts ?? {}),
    ];
    const overusedWords = (stats.vocab?.overused ?? []).map((o) => o.word);
    const keywordWords = stats.keywordsUsed ?? [];
    if (!fillerWords.length && !overusedWords.length && !keywordWords.length) return null;
    return { fillerWords, overusedWords, keywordWords };
  }, [hasTranscript, stats.fillerCounts, stats.possibleFillerCounts, stats.vocab, stats.keywordsUsed]);

  const refineAction = useMemo(() => {
    if (!onRefineWithWhisper || result.transcriptionProvider === "whisper.cpp") return null;
    if (!result.rawAudioBlob && !result.audioBlob) return null;
    return {
      show: true,
      loading: refineState?.status === "loading",
      status: refineState?.message || "",
      error: refineState?.status === "error" ? refineState.message : "",
      onRefine: onRefineWithWhisper,
    };
  }, [onRefineWithWhisper, result.transcriptionProvider, result.rawAudioBlob, result.audioBlob, refineState]);

  const handlePlaybackChange = useCallback(({ sessionTime, playing }) => {
    setPlaybackActive((prev) => (prev === playing ? prev : playing));
    if (!playing) {
      playbackLevelRef.current = -60;
      return;
    }
    const spark = a?.spark;
    if (spark?.length && result.durationSeconds > 0) {
      const ratio = Math.min(Math.max(sessionTime / result.durationSeconds, 0), 1);
      const idx = Math.min(spark.length - 1, Math.floor(ratio * spark.length));
      playbackLevelRef.current = spark[idx];
    } else {
      playbackLevelRef.current = -26;
    }
  }, [a, result.durationSeconds]);

  const blocks = [];
  if (hasTranscript) {
    blocks.push(
      { label: "Words spoken", value: stats.wordCount },
      { label: "Pace", value: `${stats.wpm} wpm`, sub: stats.pace },
      {
        label: "Filler words",
        value: stats.fillerTotal,
        sub: `${stats.fillerRatio}% of transcript${leftoverCount ? ` · +${leftoverCount} possible from audio` : " · transcript estimate"}`,
      },
      { label: "Keywords used", value: `${stats.keywordsUsed.length}/${stats.keywordsTotal}` }
    );
  }
  if (a) {
    blocks.push(
      {
        label: "Pauses",
        value: a.pauseCount,
        sub: a.pauseCount ? `longest ${a.longestPause}s · ${a.silencePct}% pause time` : "no long pauses detected",
      },
      { label: "Volume", value: a.volumeLabel, sub: `${a.meanDb} dB average` },
      a.pitch
        ? {
            label: "Pitch variety",
            value: a.pitch.label,
            sub: `${a.pitch.rangeSt} semitone range`,
          }
        : { label: "Pitch variety", value: "—", sub: "not enough voiced audio" }
    );
  }

  return (
    <div className="stats-panel">
      <div className="results-topline">
        <p className="eyebrow">SESSION COMPLETE <span>·</span> A MOMENT TO REFLECT</p>
        <span className="results-duration">{formatDuration(result.durationSeconds)} spoken</span>
      </div>
      {techContext && (
        <div className="tech-evaluation-context">
          <p className="tech-evaluation-badge">TECHNICAL PRACTICE · {techContext.track} · {techContext.levelLabel}</p>
          <p>{techContext.topicTitle} · {techContext.subtopicTitle}</p>
        </div>
      )}
      <div className="stats-head">
        <div className="stats-head-copy">
          <span className="stats-emoji" aria-hidden="true">01 / DONE</span>
          <h2 className="stats-title">Well said.</h2>
          <p className="stats-sub">
            You spoke about <span className="stats-topic">{topic.title}</span>. The next thought is always easier.
          </p>
          {providerLabel && <p className="stats-provider">TRANSCRIBED WITH <b>{providerLabel}</b></p>}
        </div>
        <div className="results-jelly">
          <JellyScene category={topic.category} split active={playbackActive} levelRef={playbackLevelRef} />
        </div>
      </div>

      {result.transcriptionError && (
        <p className="session-error" role="status">{result.transcriptionError}</p>
      )}

      {blocks.length > 0 ? (
        <div className="stats-grid">
          {blocks.map((b, i) => (
            <StatBlock key={b.label} {...b} delay={0.05 * (i + 1)} />
          ))}
        </div>
      ) : (
        <div className="card stats-empty">
          No transcript captured this time — that's fine, the timer still counted{" "}
          {formatDuration(result.durationSeconds)} of practice. Check the microphone or selected provider
          and try again.
        </div>
      )}

      <SyncedTranscriptPlayer
        audioBlob={result.audioBlob ?? null}
        audioOffsetSeconds={result.audioOffsetSeconds ?? 0}
        durationSeconds={result.durationSeconds}
        tokens={syncedTokens}
        fallbackTranscript={result.transcript ?? ""}
        spark={a?.spark ?? null}
        topicTitle={topic.title}
        hasHeatmapVolumes={Boolean(stats.annotated?.tokens?.some((t) => t.db != null))}
        highlights={highlights}
        refineAction={refineAction}
        onPlaybackChange={handlePlaybackChange}
      />

      {a && (
        <div className="card card-dim audio-panel">
          <p className="label-xs filler-label">volume over time</p>
          <p className="filler-maybe">Mic level is device-dependent. Pause detection uses smoothed audio levels and is an estimate; silence before the first and after the last detected voice is excluded.</p>
          <VolumeSpark spark={a.spark} sparkPauses={a.sparkPauses} />
          <p className="spark-legend">
            line = loudness · <span className="spark-legend-tick">ticks</span> = pauses
          </p>
          {a.tips.length > 0 && (
            <ul className="audio-tips">
              {a.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {hasTranscript && (
        <div className="card card-dim filler-panel">
          <p className="label-xs filler-label">filler word breakdown</p>
          <p className="filler-maybe">Counts are estimates. Listed words came from the transcript; short untranscribed sounds are possible fillers and may be missed words or noise.</p>
          {stats.fillerTotal > 0 && (
            <div className="filler-chips">
              {Object.entries(stats.fillerCounts).map(([word, count]) => (
                <span key={word} className="chip">
                  "{word}" ×{count}
                </span>
              ))}
            </div>
          )}
          {stats.strippedFillerTotal > 0 && (
            <p className="filler-maybe">
              {stats.strippedFillerTotal} of these were caught live — Chrome's transcript
              silently drops "um"/"uh"
            </p>
          )}
          {leftoverCount > 0 && (
            <p className="filler-maybe">
              plus {leftoverCount} short untranscribed sound{leftoverCount === 1 ? "" : "s"} in
              the waveform — these may be fillers, missed words, or noise
            </p>
          )}
          {stats.possibleFillerTotal > 0 && (
            <p className="filler-maybe">
              also heard{" "}
              {Object.entries(stats.possibleFillerCounts)
                .map(([word, count]) => `"${word}" ×${count}`)
                .join(", ")}{" "}
              — these can be normal words, so they're not counted as fillers
            </p>
          )}
        </div>
      )}

      {hasTranscript && stats.vocab && (
        <div className="card card-dim vocab-panel">
          <p className="label-xs filler-label">vocabulary</p>
          <p className="vocab-line">
            {stats.vocab.uniqueCount} unique of {stats.vocab.wordCount} words ·{" "}
            {stats.vocab.diversityLabel} ({stats.vocab.matr ?? stats.vocab.ttr}
            {stats.vocab.matr == null ? ", estimate" : ""})
          </p>
          {stats.vocab.overused.length > 0 && (
            <>
              <div className="filler-chips">
                {stats.vocab.overused.map((o) => (
                  <span key={o.word} className="chip">
                    "{o.word}" ×{o.count}
                  </span>
                ))}
              </div>
              <p className="filler-maybe">
                you said "{stats.vocab.overused[0].word}" {stats.vocab.overused[0].count} times —
                try a synonym next round
              </p>
            </>
          )}
          {stats.vocab.plannerLabel && (
            <p className="filler-maybe">
              keyword timing: {stats.vocab.plannerLabel} (
              {stats.vocab.kwTiming.map((k) => `${k.keyword} ${Math.round(k.at * 100)}%`).join(", ")}
              through the session)
            </p>
          )}
        </div>
      )}

      {hasTranscript && (
        <section className="card card-dim coach-panel" aria-live="polite">
          <div className="coach-heading">
            <div>
              <p className="label-xs">{techContext ? "gemini technical interviewer" : "gemini speaking coach"}</p>
              <h3>Feedback for this session</h3>
            </div>
            {coachingState?.status === "ready" && (
              <div className="coach-score"><strong>{coachingState.evaluation.score}</strong><span>/100</span></div>
            )}
          </div>
          {coachingState?.status === "loading" && <p className="coach-note">Reading your transcript and preparing feedback…</p>}
          {coachingState?.status === "signed-out" && (
            <p className="coach-note">
              {typeof __GUEST_API_ENABLED__ !== "undefined" && !__GUEST_API_ENABLED__
                ? "Sign in or add your own Gemini API key in Settings for AI coaching feedback."
                : "AI feedback works for guests too; sign in to save this session to account history."}
            </p>
          )}
          {coachingState?.status === "error" && <p className="coach-note coach-error">{coachingState.message}</p>}
          {coachingState?.status === "error" && (
            <button onClick={onRetryCoaching} className="btn-ghost">Retry AI feedback</button>
          )}
          {coachingState?.status === "ready" && (
            <ol className="coach-suggestions">
              {coachingState.evaluation.suggestions.map((suggestion, index) => <li key={index}>{suggestion}</li>)}
            </ol>
          )}
          <p className="coach-privacy">Browser speech recognition creates your transcript. The transcript is sent to Gemini for scoring and suggestions. Google may use data sent on its free API tier to improve its products, so avoid personal details.</p>
        </section>
      )}

      <div className="stats-actions">
        <button onClick={onRetry} className="btn-ghost stats-retry">
          ⟲ Try this topic again
        </button>
        {techContext ? (
          <button onClick={onPracticeAnotherTech} className="btn-amber stats-next">
            Practice another tech topic <span aria-hidden="true">→</span>
          </button>
        ) : (
          <button onClick={onNewTopic} className="btn-amber stats-next">
            Next topic →
          </button>
        )}
      </div>
      <p className={`history-save-note ${historySaveState?.status === "error" ? "is-error" : ""}`} role="status">
        {historySaveState?.status === "saved" && "Saved to your account history."}
        {historySaveState?.status === "saving" && "Saving this session to your history…"}
        {historySaveState?.status === "error" && `This session could not be saved: ${historySaveState.message}`}
        {historySaveState?.status === "signed-out" && "This session was not saved. Sign in before your next practice to keep its history."}
      </p>
    </div>
  );
}
