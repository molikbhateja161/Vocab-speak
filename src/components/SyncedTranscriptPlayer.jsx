import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import TranscriptHeatmap, { classifyTranscriptTokens } from "./TranscriptHeatmap.jsx";

const SPEEDS = [0.75, 1, 1.25, 1.5];
const BAR_COUNT = 52;

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function buildWaveformBars(spark, count = BAR_COUNT) {
  if (!spark?.length) {
    return Array.from({ length: count }, (_, i) => {
      const wave = 0.38 + 0.28 * Math.abs(Math.sin(i * 0.45));
      return +wave.toFixed(2);
    });
  }
  const bars = [];
  for (let i = 0; i < count; i++) {
    const start = Math.floor((i / count) * spark.length);
    const end = Math.max(start + 1, Math.floor(((i + 1) / count) * spark.length));
    let peak = -60;
    for (let j = start; j < end; j++) {
      if (spark[j] > peak) peak = spark[j];
    }
    const norm = Math.min(Math.max((peak + 58) / 48, 0.16), 1);
    bars.push(+norm.toFixed(2));
  }
  return bars;
}

export default function SyncedTranscriptPlayer({
  audioBlob = null,
  audioOffsetSeconds = 0,
  durationSeconds = 0,
  tokens = null,
  fallbackTranscript = "",
  spark = null,
  topicTitle = "speaking-session",
  hasHeatmapVolumes = false,
  highlights = null,
  refineAction = null,
  enableGlobalShortcuts = true,
  onPlaybackChange,
}) {
  const audioRef = useRef(null);
  const trackRef = useRef(null);
  const draggingRef = useRef(false);
  const lastEmittedRef = useRef(-1);
  const [audioUrl, setAudioUrl] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [mediaDuration, setMediaDuration] = useState(0);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [playbackError, setPlaybackError] = useState("");
  const [highlightFilter, setHighlightFilter] = useState("all");

  useEffect(() => {
    lastEmittedRef.current = -1;
    setPlaying(false);
    setSessionTime(0);
    setMediaDuration(0);
    setPlaybackError("");
    if (!audioBlob || !audioBlob.size || typeof URL.createObjectURL !== "function") {
      setAudioUrl(null);
      return undefined;
    }
    const url = URL.createObjectURL(audioBlob);
    setAudioUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [audioBlob]);

  const lastTokenEnd = useMemo(() => {
    if (!tokens?.length) return 0;
    let maxEnd = 0;
    for (const tok of tokens) {
      if (Number.isFinite(tok.end) && tok.end > maxEnd) maxEnd = tok.end;
    }
    return maxEnd;
  }, [tokens]);

  const totalDuration = useMemo(() => {
    if (Number.isFinite(mediaDuration) && mediaDuration > 0) {
      return Math.max(mediaDuration + audioOffsetSeconds, durationSeconds || 0, lastTokenEnd || 0);
    }
    return Math.max(durationSeconds || 0, lastTokenEnd || 0);
  }, [mediaDuration, audioOffsetSeconds, durationSeconds, lastTokenEnd]);

  const bars = useMemo(() => buildWaveformBars(spark), [spark]);

  const emitPlayback = useCallback((nextTime, isPlaying) => {
    onPlaybackChange?.({ sessionTime: nextTime, playing: isPlaying });
  }, [onPlaybackChange]);

  useEffect(() => {
    if (!playing) return undefined;
    let raf = 0;
    const step = () => {
      const el = audioRef.current;
      if (el) {
        const next = Math.min(totalDuration || Infinity, el.currentTime + audioOffsetSeconds);
        if (Math.abs(next - lastEmittedRef.current) >= 0.015) {
          lastEmittedRef.current = next;
          setSessionTime(next);
          emitPlayback(next, !el.paused);
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, audioOffsetSeconds, totalDuration, emitPlayback]);

  useEffect(() => {
    const el = audioRef.current;
    if (el) el.playbackRate = SPEEDS[speedIdx];
  }, [speedIdx, audioUrl]);

  const togglePlay = useCallback(async () => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;
    setPlaybackError("");
    if (el.paused) {
      try {
        if (totalDuration > 0 && el.currentTime + audioOffsetSeconds >= totalDuration - 0.05) {
          el.currentTime = 0;
          lastEmittedRef.current = -1;
          setSessionTime(audioOffsetSeconds);
        }
        el.playbackRate = SPEEDS[speedIdx];
        await el.play();
      } catch {
        setPlaybackError("Audio playback was blocked by your browser.");
      }
    } else {
      el.pause();
    }
  }, [audioUrl, totalDuration, audioOffsetSeconds, speedIdx]);

  const seekToSessionTime = useCallback(async (targetSessionTime, autoPlay = true) => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;
    const clampedSession = Math.max(audioOffsetSeconds, Math.min(totalDuration || targetSessionTime, targetSessionTime));
    const mediaTime = Math.max(0, clampedSession - audioOffsetSeconds);
    const applySeek = () => {
      if (!Number.isFinite(mediaTime)) return;
      try {
        el.currentTime = mediaTime;
      } catch { /* ignore while metadata loads */ }
    };
    if (autoPlay && el.paused) {
      try {
        el.playbackRate = SPEEDS[speedIdx];
        await el.play();
      } catch { /* ignore autoplay restrictions */ }
    }
    if (el.readyState === 0 && typeof el.addEventListener === "function") {
      el.addEventListener("loadedmetadata", applySeek, { once: true });
    }
    applySeek();
    lastEmittedRef.current = clampedSession;
    setSessionTime(clampedSession);
    emitPlayback(clampedSession, autoPlay && el.paused ? true : !el.paused);
  }, [audioUrl, audioOffsetSeconds, totalDuration, speedIdx, emitPlayback]);

  const scrubFromClientX = (clientX) => {
    const track = trackRef.current;
    if (!track || totalDuration <= 0) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / Math.max(rect.width, 1), 0), 1);
    seekToSessionTime(ratio * totalDuration, false);
  };

  const onTrackPointerDown = (event) => {
    if (!audioUrl) return;
    draggingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    scrubFromClientX(event.clientX);
  };
  const onTrackPointerMove = (event) => {
    if (!draggingRef.current) return;
    scrubFromClientX(event.clientX);
  };
  const onTrackPointerUp = () => {
    draggingRef.current = false;
  };

  const onTrackKeyDown = (event) => {
    if (!audioUrl || totalDuration <= 0) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      seekToSessionTime(sessionTime + 3, false);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      seekToSessionTime(sessionTime - 3, false);
    } else if (event.key === "Home") {
      event.preventDefault();
      seekToSessionTime(0, false);
    } else if (event.key === "End") {
      event.preventDefault();
      seekToSessionTime(totalDuration, false);
    }
  };

  const timedWords = useMemo(
    () => (tokens ?? []).filter((t) => t.type === "word" && Number.isFinite(t.start)),
    [tokens]
  );

  const stepWord = useCallback((direction) => {
    if (!timedWords.length) return;
    if (direction > 0) {
      const next = timedWords.find((w) => w.start > sessionTime + 0.05) ?? timedWords[timedWords.length - 1];
      seekToSessionTime(next.start, false);
    } else {
      let prev = timedWords[0];
      for (const w of timedWords) {
        if (w.start < sessionTime - 0.15) prev = w;
        else break;
      }
      seekToSessionTime(prev.start, false);
    }
  }, [timedWords, sessionTime, seekToSessionTime]);

  useEffect(() => {
    if (!enableGlobalShortcuts || !audioUrl) return undefined;
    const onKeyDown = (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return;
      if (event.code === "Space") {
        if (tag === "BUTTON" || tag === "A") return;
        event.preventDefault();
        togglePlay();
      } else if (event.key === "ArrowRight") {
        if (target === trackRef.current) return;
        event.preventDefault();
        if (event.shiftKey) stepWord(1);
        else seekToSessionTime(sessionTime + 3, false);
      } else if (event.key === "ArrowLeft") {
        if (target === trackRef.current) return;
        event.preventDefault();
        if (event.shiftKey) stepWord(-1);
        else seekToSessionTime(sessionTime - 3, false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableGlobalShortcuts, audioUrl, togglePlay, seekToSessionTime, stepWord, sessionTime]);

  const highlightStats = useMemo(
    () => (highlights && tokens?.length ? classifyTranscriptTokens(tokens, highlights) : null),
    [highlights, tokens]
  );

  useEffect(() => {
    if (highlightFilter !== "all" && highlightStats) {
      const counts = {
        filler: highlightStats.fillerCount,
        overused: highlightStats.overusedCount,
        keyword: highlightStats.keywordCount,
      };
      if (!counts[highlightFilter]) setHighlightFilter("all");
    }
  }, [highlightFilter, highlightStats]);

  const ext = audioBlob?.type?.includes("wav") ? "wav"
    : audioBlob?.type?.includes("mp4") ? "m4a"
      : audioBlob?.type?.includes("ogg") ? "ogg" : "webm";
  const downloadName = `${topicTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "speaking-session"}.${ext}`;
  const progress = totalDuration > 0 ? Math.min(Math.max(sessionTime / totalDuration, 0), 1) : 0;
  const hasWords = Boolean(tokens?.some((t) => t.type === "word"));
  const hasFilters = Boolean(
    highlightStats && (highlightStats.fillerCount > 0 || highlightStats.overusedCount > 0 || highlightStats.keywordCount > 0)
  );

  if (!audioUrl && !hasWords && !fallbackTranscript?.trim()) return null;

  return (
    <section className="card card-dim st-player-card" aria-label="Session recording and synced transcript">
      <div className="st-player-head">
        <div>
          <p className="label-xs filler-label">
            {audioUrl
              ? (hasWords ? "recording & synced transcript" : "session audio recording")
              : "transcript · estimated volume by word"}
          </p>
          {audioUrl && hasWords && (
            <p className="filler-maybe st-player-sub">
              Press play (or Space) to follow your words, or click any word to jump right to it.
            </p>
          )}
        </div>
        <div className="st-head-actions">
          {refineAction?.show && (
            <button
              type="button"
              className="st-refine-btn"
              onClick={refineAction.onRefine}
              disabled={refineAction.loading}
            >
              {refineAction.loading ? (refineAction.status || "Refining with Whisper…") : "✦ Refine with Whisper"}
            </button>
          )}
          {audioUrl && (
            <a href={audioUrl} download={downloadName} className="st-download-link">
              ↓ Save audio
            </a>
          )}
        </div>
      </div>
      {refineAction?.error && (
        <p className="session-error st-playback-error" role="status">{refineAction.error}</p>
      )}

      {audioUrl && (
        <div className="st-controls">
          <audio
            ref={audioRef}
            src={audioUrl}
            preload="metadata"
            onLoadedMetadata={(e) => {
              if (Number.isFinite(e.currentTarget.duration)) setMediaDuration(e.currentTarget.duration);
            }}
            onDurationChange={(e) => {
              if (Number.isFinite(e.currentTarget.duration)) setMediaDuration(e.currentTarget.duration);
            }}
            onTimeUpdate={(e) => {
              const next = e.currentTarget.currentTime + audioOffsetSeconds;
              setSessionTime(next);
              emitPlayback(next, !e.currentTarget.paused);
            }}
            onPlay={() => {
              setPlaying(true);
              emitPlayback(sessionTime, true);
            }}
            onPause={(e) => {
              const next = e.currentTarget.currentTime + audioOffsetSeconds;
              setPlaying(false);
              setSessionTime(next);
              emitPlayback(next, false);
            }}
            onEnded={() => {
              setPlaying(false);
              const endT = totalDuration || sessionTime;
              setSessionTime(endT);
              emitPlayback(endT, false);
            }}
            onError={() => {
              setPlaying(false);
              setPlaybackError("This browser could not decode the recorded audio format.");
            }}
          />

          <button
            type="button"
            className={`st-play-btn ${playing ? "is-playing" : ""}`}
            onClick={togglePlay}
            aria-label={playing ? "Pause recording" : "Play recording"}
          >
            <span className="st-play-glyph" aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
            <span>{playing ? "Pause" : sessionTime > 0.2 ? "Resume" : "Play"}</span>
          </button>

          <div
            ref={trackRef}
            className="st-waveform"
            role="slider"
            tabIndex={0}
            aria-label="Recording playback timeline"
            aria-valuemin={0}
            aria-valuemax={Math.round(totalDuration)}
            aria-valuenow={Math.round(sessionTime)}
            aria-valuetext={`${formatTime(sessionTime)} of ${formatTime(totalDuration)}`}
            onPointerDown={onTrackPointerDown}
            onPointerMove={onTrackPointerMove}
            onPointerUp={onTrackPointerUp}
            onPointerCancel={onTrackPointerUp}
            onKeyDown={onTrackKeyDown}
          >
            <div className="st-wave-bars" aria-hidden="true">
              {bars.map((amp, i) => {
                const barPos = (i + 0.5) / bars.length;
                return (
                  <span
                    key={i}
                    className={`st-wave-bar ${barPos <= progress ? "is-filled" : ""}`}
                    style={{ height: `${Math.round(amp * 100)}%` }}
                  />
                );
              })}
            </div>
            <span className="st-playhead" style={{ left: `${(progress * 100).toFixed(2)}%` }} aria-hidden="true" />
          </div>

          <span className="st-time" aria-live="off">
            {formatTime(sessionTime)} / {formatTime(totalDuration)}
          </span>

          <button
            type="button"
            className="st-speed-btn"
            onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
            aria-label={`Playback speed ${SPEEDS[speedIdx]}x`}
          >
            {SPEEDS[speedIdx]}×
          </button>
        </div>
      )}

      {playbackError && (
        <p className="session-error st-playback-error" role="status">{playbackError}</p>
      )}

      {hasFilters && (
        <div className="st-filters" role="group" aria-label="Highlight transcript insights">
          <button
            type="button"
            className={`st-filter-chip ${highlightFilter === "all" ? "is-selected" : ""}`}
            aria-pressed={highlightFilter === "all"}
            onClick={() => setHighlightFilter("all")}
          >
            All words
          </button>
          {highlightStats.fillerCount > 0 && (
            <button
              type="button"
              className={`st-filter-chip is-filler ${highlightFilter === "filler" ? "is-selected" : ""}`}
              aria-pressed={highlightFilter === "filler"}
              onClick={() => setHighlightFilter((f) => (f === "filler" ? "all" : "filler"))}
            >
              Fillers ({highlightStats.fillerCount})
            </button>
          )}
          {highlightStats.overusedCount > 0 && (
            <button
              type="button"
              className={`st-filter-chip is-overused ${highlightFilter === "overused" ? "is-selected" : ""}`}
              aria-pressed={highlightFilter === "overused"}
              onClick={() => setHighlightFilter((f) => (f === "overused" ? "all" : "overused"))}
            >
              Overused ({highlightStats.overusedCount})
            </button>
          )}
          {highlightStats.keywordCount > 0 && (
            <button
              type="button"
              className={`st-filter-chip is-keyword ${highlightFilter === "keyword" ? "is-selected" : ""}`}
              aria-pressed={highlightFilter === "keyword"}
              onClick={() => setHighlightFilter((f) => (f === "keyword" ? "all" : "keyword"))}
            >
              Keywords ({highlightStats.keywordCount})
            </button>
          )}
        </div>
      )}

      {hasWords ? (
        <div className="st-transcript-scroll">
          <TranscriptHeatmap
            tokens={tokens}
            currentTime={sessionTime}
            active={playing || sessionTime > 0}
            onSeek={audioUrl ? seekToSessionTime : null}
            highlights={highlights}
            highlightFilter={highlightFilter}
          />
        </div>
      ) : fallbackTranscript?.trim() ? (
        <div className="st-transcript-scroll">
          <p className="st-plain-transcript">{fallbackTranscript}</p>
        </div>
      ) : (
        <p className="filler-maybe">
          No speech transcript was captured for this session — press play above to listen back to your recording.
        </p>
      )}

      {hasWords && (
        <p className="th-legend">
          {audioUrl && <>click any word to seek · highlighted word follows audio ·{" "}</>}
          {hasHeatmapVolumes && <><span className="th-legend-swatch" /> louder ·{" "}</>}
          <span className="th-legend-pause">⏸</span> = pause
        </p>
      )}
    </section>
  );
}
