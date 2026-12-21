import { Fragment, useEffect, useRef } from "react";
import "./TranscriptHeatmap.css";

// Renders the transcript with per-word loudness highlighting and inline pause
// markers. tokens come from alignTranscript() or buildFallbackTimeline():
//   { type: "word", text, db, start?, end? } | { type: "pause", dur, start?, end? }
//
// Highlight intensity is normalized between the 5th and 95th percentile of
// word volumes, so one spike can't flatten everything else.

function percentile(sorted, p) {
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))];
}

function formatClock(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "";
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function normalizeHighlightWord(text) {
  return (text || "").toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
}

export function classifyTranscriptTokens(tokens, { fillerWords, overusedWords, keywordWords } = {}) {
  const fillerSet = new Set((fillerWords ?? []).map((w) => String(w).toLowerCase().trim()).filter(Boolean));
  const overusedSet = new Set((overusedWords ?? []).map((w) => String(w).toLowerCase().trim()).filter(Boolean));
  const keywordSet = new Set((keywordWords ?? []).map((w) => String(w).toLowerCase().trim()).filter(Boolean));

  const tags = new Array((tokens ?? []).length).fill(null);
  let fillerCount = 0;
  let overusedCount = 0;
  let keywordCount = 0;

  if (!tokens?.length) return { tags, fillerCount, overusedCount, keywordCount };

  const wordIndices = [];
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type === "word") wordIndices.push(i);
  }
  const normalizedWords = wordIndices.map((idx) => normalizeHighlightWord(tokens[idx].text));

  const multiFillers = [...fillerSet].filter((f) => f.includes(" ")).map((f) => f.split(/\s+/));
  const fillerMatched = new Set();
  for (let wi = 0; wi < wordIndices.length; wi++) {
    const w = normalizedWords[wi];
    if (!w) continue;
    if (fillerSet.has(w)) {
      fillerMatched.add(wordIndices[wi]);
      continue;
    }
    for (const parts of multiFillers) {
      if (wi + parts.length <= wordIndices.length && parts.every((p, off) => normalizedWords[wi + off] === p)) {
        for (let off = 0; off < parts.length; off++) fillerMatched.add(wordIndices[wi + off]);
      }
    }
  }

  for (let wi = 0; wi < wordIndices.length; wi++) {
    const idx = wordIndices[wi];
    const w = normalizedWords[wi];
    const isFiller = fillerMatched.has(idx);
    const isOverused = Boolean(w && overusedSet.has(w));
    const isKeyword = Boolean(w && keywordSet.has(w));
    if (isFiller) fillerCount += 1;
    if (isOverused) overusedCount += 1;
    if (isKeyword) keywordCount += 1;
    if (isFiller || isOverused || isKeyword) {
      tags[idx] = { filler: isFiller, overused: isOverused, keyword: isKeyword };
    }
  }
  return { tags, fillerCount, overusedCount, keywordCount };
}

export default function TranscriptHeatmap({
  tokens,
  currentTime = null,
  active = false,
  onSeek = null,
  highlights = null,
  highlightFilter = "all",
}) {
  const wordsRef = useRef(null);
  const words = (tokens ?? []).filter((t) => t.type === "word");
  const dbs = words.filter((t) => t.db != null).map((t) => t.db);
  const sorted = dbs.length ? [...dbs].sort((a, b) => a - b) : [];
  const lo = sorted.length ? percentile(sorted, 0.05) : -60;
  const hi = sorted.length ? percentile(sorted, 0.95) : -20;
  const span = Math.max(hi - lo, 1e-6);

  const alphaFor = (db) =>
    db == null || !sorted.length
      ? 0.06
      : 0.06 + 0.34 * Math.min(Math.max((db - lo) / span, 0), 1);

  const trackActive = active && currentTime != null && words.length > 0;
  let activeIndex = -1;
  if (trackActive) {
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (Number.isFinite(tok.start) && Number.isFinite(tok.end)) {
        if (currentTime >= tok.start && currentTime < tok.end) {
          activeIndex = i;
          break;
        }
      }
    }
  }

  useEffect(() => {
    if (activeIndex < 0 || !wordsRef.current) return;
    const container = wordsRef.current.closest(".st-transcript-scroll");
    if (!container || container.scrollHeight <= container.clientHeight + 4) return;
    const el = wordsRef.current.querySelector("[data-active='true']");
    if (!el) return;
    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    if (eRect.top < cRect.top + 12 || eRect.bottom > cRect.bottom - 12) {
      const targetTop =
        container.scrollTop + (eRect.top - cRect.top) - container.clientHeight * 0.35;
      container.scrollTo?.({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
  }, [activeIndex]);

  if (!words.length) return null;

  const { tags } = highlights ? classifyTranscriptTokens(tokens, highlights) : { tags: [] };
  const interactive = typeof onSeek === "function";

  // Keep {i > 0 && " "} between elements so chips wrap cleanly across lines
  // and copy-pasted text stays properly spaced.
  return (
    <p ref={wordsRef} className={`th-words ${interactive ? "is-interactive" : ""}`}>
      {tokens.map((tok, i) => {
        const hasSpan = Number.isFinite(tok.start) && Number.isFinite(tok.end);
        const isActive = i === activeIndex;
        const isSpoken = trackActive && hasSpan && !isActive && currentTime >= tok.end;
        const timeHint = hasSpan ? formatClock(tok.start) : "";

        if (tok.type === "pause") {
          const title = timeHint ? `${tok.dur}s pause at ${timeHint}` : `${tok.dur}s pause`;
          const cls = `th-pause${isActive ? " is-active" : ""}${isSpoken ? " is-spoken" : ""}${highlightFilter !== "all" ? " is-dimmed" : ""}`;
          return (
            <Fragment key={i}>
              {i > 0 && " "}
              {interactive && hasSpan ? (
                <button
                  type="button"
                  className={cls}
                  title={title}
                  data-active={isActive || undefined}
                  onClick={() => onSeek(tok.start)}
                >
                  ⏸ {tok.dur}s
                </button>
              ) : (
                <span className={cls} title={title} data-active={isActive || undefined}>
                  ⏸ {tok.dur}s
                </span>
              )}
            </Fragment>
          );
        }

        const tag = tags[i];
        const isMatched = highlightFilter === "all" || Boolean(tag?.[highlightFilter]);
        const isDimmed = highlightFilter !== "all" && !isMatched;
        const categoryNames = [
          tag?.filler && "filler word",
          tag?.overused && "repeated word",
          tag?.keyword && "target keyword",
        ].filter(Boolean);

        const cls = [
          "th-word",
          isActive && "is-active",
          isSpoken && "is-spoken",
          tag?.filler && "is-filler",
          tag?.overused && "is-overused",
          tag?.keyword && "is-keyword",
          highlightFilter !== "all" && isMatched && "is-matched",
          isDimmed && "is-dimmed",
        ].filter(Boolean).join(" ");

        const dbLabel = tok.db != null ? `${Math.round(tok.db)} dB` : "spoken";
        const baseTitle = timeHint ? `${timeHint} · ${dbLabel}` : (tok.db != null ? dbLabel : "no audio data");
        const title = categoryNames.length ? `${baseTitle} · ${categoryNames.join(", ")}` : baseTitle;
        const style = isActive
          ? undefined
          : { backgroundColor: `rgba(242, 193, 78, ${alphaFor(tok.db).toFixed(2)})` };

        return (
          <Fragment key={i}>
            {i > 0 && " "}
            {interactive && hasSpan ? (
              <button
                type="button"
                className={cls}
                style={style}
                title={title}
                data-active={isActive || undefined}
                aria-current={isActive ? "time" : undefined}
                onClick={() => onSeek(tok.start)}
              >
                {tok.text}
              </button>
            ) : (
              <span
                className={cls}
                style={style}
                title={title}
                data-active={isActive || undefined}
              >
                {tok.text}
              </span>
            )}
          </Fragment>
        );
      })}
    </p>
  );
}
