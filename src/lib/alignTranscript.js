// Aligns SpeechRecognition segments to the recorded waveform so the
// transcript can show *where* you were loud/quiet and *where* you paused.
//
// The Web Speech API gives no word timestamps, so this is an estimation:
// Chrome tends to finalize a segment when you pause, so each segment is
// anchored to the voiced region whose END is closest to (arrival − lag).
// The anchor pointer only moves forward, so word order can never scramble.
// Within a region, words are spread proportional to their length.
//
// The lag is not a fixed constant: it is Chrome's end-of-speech detection
// delay plus the server round-trip, which varies per session and network.
// alignTranscript therefore self-calibrates — it runs the anchor walk once
// with the default lag, measures the implied lag of every segment
// (endedAt − assigned region end), then re-runs the walk with the median.
//
// segments: [{ text, endedAt }] — seconds since session start
// samples:  [{ t, rmsDb }]     — from useAudioAnalysis
// returns:  { tokens, leftoverCount, leftoverSeconds, lagSeconds,
//             lagCalibrated } | null
//   tokens: [{ type: "word", text, db } | { type: "pause", dur }]
//   leftover*: short voiced regions no transcript words landed on — usually
//   spoken "um"/"uh" that Chrome dropped from the transcript.

import { voicedRegions } from "./analyzeAudio.js";

const DEFAULT_LAG_S = 0.7; // fallback + first-pass guess
const LAG_MIN_S = 0.25; // beyond these bounds the estimate is noise, not signal
const LAG_MAX_S = 1.75;
const LAG_SPREAD_MAX_S = 1.5; // implied lags varying more than this = untrustworthy
const MIN_REGION_S = 0.15; // ignore voiced blips shorter than this
const MIN_PAUSE_S = 0.3; // gaps shorter than this aren't worth a marker
const LEFTOVER_MAX_S = 0.8; // longer unassigned regions are missed phrases, not disfluencies

// floorDb: optional measured noise floor (mic check) — see voicedMask.
// wordSpans: optional measured per-word timings — when present, the whole
// lag/anchor heuristic is skipped. (Producer was the removed pronunciation
// stack; param kept and tested, currently never passed.)
export function alignTranscript(segments, samples, floorDb = null, wordSpans = null) {
  const usableSegments = (segments ?? []).filter((s) => s.text?.trim());
  if (!samples?.length) return null;
  if (!wordSpans?.length && !usableSegments.length) return null;

  const regions = voicedRegions(samples, floorDb);
  const usable = regions.filter((r) => r.end - r.start >= MIN_REGION_S);
  if (!usable.length) return null;

  if (wordSpans?.length) return alignFromSpans(wordSpans, samples, usable);

  if (!usableSegments.length) return null;

  // Providers such as Whisper / Groq supply direct segment start & end times
  // on the recorded audio itself (no live recognition lag), so convert those
  // into word spans directly instead of running lag-based anchor walking.
  const hasExplicitStarts = usableSegments.every(
    (s) => Number.isFinite(s.startedAt) && Number.isFinite(s.endedAt) && s.endedAt > s.startedAt
  );
  if (hasExplicitStarts) {
    return alignFromSpans(expandSegmentSpans(usableSegments), samples, usable);
  }

  const emitPauseBetween = (tokens, fromIdx, toIdx) => {
    if (fromIdx === -1 || toIdx <= fromIdx) return;
    let silence = usable[toIdx].start - usable[fromIdx].end;
    for (let k = fromIdx + 1; k < toIdx; k++) silence -= usable[k].end - usable[k].start;
    if (silence >= MIN_PAUSE_S) {
      tokens.push({
        type: "pause",
        dur: +silence.toFixed(1),
        start: +usable[fromIdx].end.toFixed(3),
        end: +usable[toIdx].start.toFixed(3),
      });
    }
  };

  // One pass of the monotonic anchor walk at a given recognition lag.
  const walk = (lagS) => {
    const tokens = [];
    const assigned = new Set(); // region indices that received transcript words
    const segRegions = []; // final region index per segment (for lag estimation)
    let ri = 0;
    let prevRi = -1;
    let regionCursor = usable[0].start;

    for (const seg of usableSegments) {
      const target = seg.endedAt - lagS;
      // Move the anchor forward while the next region's end is at least as
      // close to the target — monotonic, so segments keep their spoken order.
      while (
        ri < usable.length - 1 &&
        Math.abs(usable[ri + 1].end - target) <= Math.abs(usable[ri].end - target)
      ) {
        ri++;
      }
      segRegions.push(ri);

      const words = seg.text.trim().split(/\s+/).filter(Boolean);
      const hintStart = seg.wordHints?.length ? seg.wordHints[0].at - lagS : null;
      const intervals = [];

      if (ri === prevRi) {
        const region = usable[ri];
        assigned.add(ri);
        intervals.push({
          idx: ri,
          start: Math.max(regionCursor, region.start),
          end: region.end,
        });
      } else {
        for (let k = prevRi + 1; k < ri; k++) {
          const region = usable[k];
          const dur = region.end - region.start;
          const overlapsHints = hintStart != null && region.end >= hintStart - 0.15;
          if (dur > LEFTOVER_MAX_S || (overlapsHints && words.length > 1)) {
            assigned.add(k);
            intervals.push({ idx: k, start: region.start, end: region.end });
          }
        }
        const finalRegion = usable[ri];
        assigned.add(ri);
        intervals.push({
          idx: ri,
          start: Math.max(prevRi === -1 ? 0 : (prevRi === ri ? regionCursor : 0), finalRegion.start),
          end: finalRegion.end,
        });
      }

      if (prevRi !== -1 && intervals[0].idx > prevRi) {
        emitPauseBetween(tokens, prevRi, intervals[0].idx);
      }

      placeSegmentWords({
        words,
        intervals,
        samples,
        wordHints: seg.wordHints,
        lagS,
        tokens,
        onGap: (fromIdx, toIdx) => emitPauseBetween(tokens, fromIdx, toIdx),
      });

      regionCursor = usable[ri].end;
      prevRi = ri;
    }

    return { tokens, assigned, segRegions };
  };

  // Pass 1 with the default lag, then calibrate from where segments landed.
  const first = walk(DEFAULT_LAG_S);
  const implied = first.segRegions.map((ri, i) => usableSegments[i].endedAt - usable[ri].end);

  let lagS = DEFAULT_LAG_S;
  let lagCalibrated = false;
  if (implied.length >= 2) {
    const sorted = [...implied].sort((a, b) => a - b);
    const mid = sorted.length >> 1;
    const median =
      sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    const spread = sorted[sorted.length - 1] - sorted[0];
    if (spread <= LAG_SPREAD_MAX_S) {
      lagS = Math.min(LAG_MAX_S, Math.max(LAG_MIN_S, median));
      lagCalibrated = true;
    }
  }

  const finalWalk = lagCalibrated ? walk(lagS) : first;

  // Short voiced regions that no transcript words landed on. Chrome strips
  // disfluencies from finalized text, so a 0.15–0.8s region sitting between
  // word-carrying ones was very likely a spoken "um"/"uh" that never made it
  // into the transcript. (Ones glued to neighbouring words inside the same
  // region are invisible here — the interim diff covers those.) Longer
  // unassigned regions are treated as missed phrases, not fillers.
  let leftoverCount = 0;
  let leftoverSeconds = 0;
  usable.forEach((region, i) => {
    if (finalWalk.assigned.has(i)) return;
    const dur = region.end - region.start;
    if (dur <= LEFTOVER_MAX_S) {
      leftoverCount++;
      leftoverSeconds += dur;
    }
  });

  return {
    tokens: finalWalk.tokens,
    leftoverCount,
    leftoverSeconds: +leftoverSeconds.toFixed(1),
    lagSeconds: +lagS.toFixed(2),
    lagCalibrated,
  };
}

// Token construction from measured CTC word spans: no recognition lag, no
// proportional spreading — each word's volume is sampled from its true
// window, and pauses are true inter-word gaps. Words with null spans
// (zero-frame mumbles) are interpolated evenly between their neighbours.
function sampleMeanDb(samples, start, end) {
  let sum = 0;
  let n = 0;
  for (let s = 0; s < samples.length; s++) {
    if (samples[s].t >= start && samples[s].t < end) {
      sum += samples[s].rmsDb;
      n++;
    }
  }
  return n ? +(sum / n).toFixed(1) : null;
}

function alignFromSpans(wordSpans, samples, usable) {
  const fixed = wordSpans.map((w) => (w.start != null ? w : null));
  let i = 0;
  while (i < fixed.length) {
    if (fixed[i]) {
      i++;
      continue;
    }
    let j = i;
    while (j < fixed.length && !fixed[j]) j++;
    const startBase = i > 0 ? fixed[i - 1].end : 0;
    const endCap = j < fixed.length ? fixed[j].start : startBase + 0.2 * (j - i);
    const step = Math.max((endCap - startBase) / (j - i), 0.04);
    for (let k = i; k < j; k++) {
      fixed[k] = {
        word: wordSpans[k].word,
        start: startBase + step * (k - i),
        end: startBase + step * (k - i + 1),
      };
    }
    i = j;
  }

  const tokens = [];
  let prevEnd = null;
  for (const w of fixed) {
    if (prevEnd !== null && w.start - prevEnd >= MIN_PAUSE_S) {
      tokens.push({
        type: "pause",
        dur: +(w.start - prevEnd).toFixed(1),
        start: +prevEnd.toFixed(3),
        end: +w.start.toFixed(3),
      });
    }
    tokens.push({
      type: "word",
      text: w.word,
      db: sampleMeanDb(samples, w.start, w.end),
      start: +w.start.toFixed(3),
      end: +w.end.toFixed(3),
    });
    prevEnd = w.end;
  }

  // Leftover regions: voiced audio no word span covers (likely dropped
  // disfluencies even the reference text lacked).
  let leftoverCount = 0;
  let leftoverSeconds = 0;
  usable.forEach((r) => {
    const covered = fixed.some((w) => w.start < r.end && w.end > r.start);
    if (covered) return;
    const dur = r.end - r.start;
    if (dur <= LEFTOVER_MAX_S) {
      leftoverCount++;
      leftoverSeconds += dur;
    }
  });

  return {
    tokens,
    leftoverCount,
    leftoverSeconds: +leftoverSeconds.toFixed(1),
    lagSeconds: 0, // measured timings — no recognition lag involved
    lagCalibrated: true,
  };
}

function placeSegmentWords({ words, intervals, samples, wordHints, lagS, tokens, onGap }) {
  if (!words.length || !intervals.length) return;

  // Build cumulative voiced timeline across assigned intervals.
  const cumStarts = [];
  const cumEnds = [];
  let totalVoiced = 0;
  for (const iv of intervals) {
    cumStarts.push(totalVoiced);
    totalVoiced += Math.max(0, iv.end - iv.start);
    cumEnds.push(totalVoiced);
  }
  if (totalVoiced <= 0) totalVoiced = 0.04 * words.length;

  const realToVoiced = (t) => {
    for (let m = 0; m < intervals.length; m++) {
      const iv = intervals[m];
      if (t <= iv.start) return cumStarts[m];
      if (t < iv.end) return cumStarts[m] + (t - iv.start);
    }
    return totalVoiced;
  };

  // Pin word-count boundaries from live interim arrival hints when available,
  // blending proportional char lengths within each pinned slice.
  const anchors = [{ wIdx: 0, v: 0 }];
  if (wordHints?.length && words.length > 1) {
    for (const hint of wordHints) {
      const wIdx = Math.min(words.length - 1, Math.max(1, hint.wordCount));
      const prev = anchors[anchors.length - 1];
      if (wIdx <= prev.wIdx) continue;
      const v = realToVoiced(hint.at - lagS);
      if (v > prev.v + 0.02 && v < totalVoiced - 0.02) {
        anchors.push({ wIdx, v });
      }
    }
  }
  anchors.push({ wIdx: words.length, v: totalVoiced });

  const voicedBounds = new Array(words.length + 1).fill(0);
  for (let a = 0; a < anchors.length - 1; a++) {
    const startA = anchors[a];
    const endA = anchors[a + 1];
    let sliceChars = 0;
    for (let wi = startA.wIdx; wi < endA.wIdx; wi++) sliceChars += words[wi].length;
    sliceChars = sliceChars || 1;
    let curV = startA.v;
    const spanV = endA.v - startA.v;
    voicedBounds[startA.wIdx] = startA.v;
    for (let wi = startA.wIdx; wi < endA.wIdx; wi++) {
      curV = wi === endA.wIdx - 1 ? endA.v : curV + (words[wi].length / sliceChars) * spanV;
      voicedBounds[wi + 1] = curV;
    }
  }

  // Bucket words into the voiced interval containing each word's midpoint.
  const buckets = intervals.map(() => []);
  for (let wi = 0; wi < words.length; wi++) {
    const mid = (voicedBounds[wi] + voicedBounds[wi + 1]) * 0.5;
    let bi = intervals.length - 1;
    for (let m = 0; m < intervals.length; m++) {
      if (mid < cumEnds[m] || m === intervals.length - 1) {
        bi = m;
        break;
      }
    }
    buckets[bi].push({
      word: words[wi],
      weight: Math.max(voicedBounds[wi + 1] - voicedBounds[wi], 0.01),
    });
  }

  let prevRegionIdx = null;
  for (let m = 0; m < intervals.length; m++) {
    const bucket = buckets[m];
    if (!bucket.length) continue;
    const iv = intervals[m];
    if (prevRegionIdx !== null && iv.idx > prevRegionIdx) {
      onGap(prevRegionIdx, iv.idx);
    }
    const weightSum = bucket.reduce((acc, item) => acc + item.weight, 0) || 1;
    const span = Math.max(0.01, iv.end - iv.start);
    let cursor = iv.start;
    bucket.forEach((item, bi) => {
      const end = bi === bucket.length - 1 ? iv.end : cursor + (item.weight / weightSum) * span;
      tokens.push({
        type: "word",
        text: item.word,
        db: sampleMeanDb(samples, cursor, end),
        start: +cursor.toFixed(3),
        end: +end.toFixed(3),
      });
      cursor = end;
    });
    prevRegionIdx = iv.idx;
  }
}

function distributeWords(words, start, end) {
  const safeStart = Math.max(0, start);
  const safeEnd = Math.max(safeStart + 0.04 * Math.max(words.length, 1), end);
  const totalChars = words.reduce((a, w) => a + w.length, 0) || 1;
  const span = safeEnd - safeStart;
  const out = [];
  let cursor = safeStart;
  words.forEach((word, i) => {
    const wordEnd = i === words.length - 1 ? safeEnd : cursor + (word.length / totalChars) * span;
    out.push({ word, start: cursor, end: wordEnd });
    cursor = wordEnd;
  });
  return out;
}

function expandSegmentSpans(segments, fallbackDuration = 0) {
  const spans = [];
  let prevEnd = 0;
  for (const seg of segments) {
    const words = seg.text.trim().split(/\s+/).filter(Boolean);
    if (!words.length) continue;
    const end = Number.isFinite(seg.endedAt) && seg.endedAt > prevEnd
      ? seg.endedAt
      : Math.max(prevEnd + words.length * 0.35, fallbackDuration || 0);
    const start = Number.isFinite(seg.startedAt)
      ? Math.max(prevEnd, Math.min(seg.startedAt, end))
      : prevEnd;
    spans.push(...distributeWords(words, start, end));
    prevEnd = end;
  }
  return spans;
}

/**
 * Fallback timeline builder when microphone loudness samples are unavailable
 * or contain no voiced frames above threshold, ensuring word playback sync
 * still works using segment boundaries or total spoken duration.
 */
export function buildFallbackTimeline(transcript, segments, durationSeconds) {
  const usableSegments = (segments ?? []).filter((s) => s.text?.trim());
  const dur = Math.max(durationSeconds || 0, 0.5);
  let spans = usableSegments.length ? expandSegmentSpans(usableSegments, dur) : [];
  if (!spans.length) {
    const words = (transcript ?? "").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    spans = distributeWords(words, 0, dur);
  }
  const tokens = [];
  let prevEnd = null;
  for (const w of spans) {
    if (prevEnd !== null && w.start - prevEnd >= MIN_PAUSE_S) {
      tokens.push({
        type: "pause",
        dur: +(w.start - prevEnd).toFixed(1),
        start: +prevEnd.toFixed(3),
        end: +w.start.toFixed(3),
      });
    }
    tokens.push({
      type: "word",
      text: w.word,
      db: null,
      start: +w.start.toFixed(3),
      end: +w.end.toFixed(3),
    });
    prevEnd = w.end;
  }
  return { tokens };
}
