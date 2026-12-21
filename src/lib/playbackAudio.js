// Decodes a recorded MediaRecorder Blob (often WebM/Opus without seek cues
// or header duration) into a sample-exact 16 kHz mono WAV Blob and extracts
// a 60 Hz RMS dB envelope locked to the exact playable audio timeline.

const PLAYBACK_SAMPLE_RATE = 16_000;
const ENVELOPE_FPS = 60;

function writeAscii(view, offset, text) {
  for (let i = 0; i < text.length; i++) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

export function mixDownMono(audioBuffer) {
  const { numberOfChannels, length } = audioBuffer;
  const mono = new Float32Array(length);
  if (numberOfChannels === 1) {
    mono.set(audioBuffer.getChannelData(0));
    return mono;
  }
  const scale = 1 / Math.max(numberOfChannels, 1);
  for (let ch = 0; ch < numberOfChannels; ch++) {
    const channel = audioBuffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      mono[i] += channel[i] * scale;
    }
  }
  return mono;
}

export function downsampleMono(samples, inputRate, targetRate = PLAYBACK_SAMPLE_RATE) {
  if (!samples?.length || !inputRate || inputRate === targetRate) return samples;
  const ratio = inputRate / targetRate;
  const outLength = Math.max(1, Math.floor(samples.length / ratio));
  const out = new Float32Array(outLength);
  for (let i = 0; i < outLength; i++) {
    const from = Math.floor(i * ratio);
    const to = Math.min(Math.max(from + 1, Math.floor((i + 1) * ratio)), samples.length);
    let sum = 0;
    for (let j = from; j < to; j++) sum += samples[j];
    out[i] = sum / Math.max(1, to - from);
  }
  return out;
}

export function encodeWav(samples, sampleRate = PLAYBACK_SAMPLE_RATE) {
  const dataBytes = samples.length * 2;
  const buffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buffer);

  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + dataBytes, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // Linear PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // Byte rate
  view.setUint16(32, 2, true); // Block align
  view.setUint16(34, 16, true); // Bits per sample
  writeAscii(view, 36, "data");
  view.setUint32(40, dataBytes, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }
  return new Blob([buffer], { type: "audio/wav" });
}

export function extractAudioEnvelope(mono, sampleRate, offsetSeconds = 0, fps = ENVELOPE_FPS) {
  if (!mono?.length || !sampleRate) return [];
  const windowSize = Math.max(1, Math.round(sampleRate / fps));
  const out = [];
  for (let start = 0; start < mono.length; start += windowSize) {
    const end = Math.min(mono.length, start + windowSize);
    let sum = 0;
    for (let i = start; i < end; i++) {
      const s = mono[i];
      sum += s * s;
    }
    const rms = Math.sqrt(sum / Math.max(1, end - start));
    const rmsDb = 20 * Math.log10(Math.max(rms, 1e-6));
    out.push({
      t: +(((start + (end - start) * 0.5) / sampleRate) + offsetSeconds).toFixed(4),
      rmsDb,
      f0: null,
    });
  }
  return out;
}

export async function preparePlaybackAudio(blob, offsetSeconds = 0) {
  if (!blob?.size) return { playbackBlob: null, duration: null, samples: null };
  const Ctx = typeof window !== "undefined" ? (window.AudioContext || window.webkitAudioContext) : null;
  if (!Ctx || typeof blob.arrayBuffer !== "function") {
    return { playbackBlob: blob, duration: null, samples: null };
  }
  let ctx;
  try {
    const raw = await blob.arrayBuffer();
    ctx = new Ctx();
    const audioBuffer = await ctx.decodeAudioData(raw);
    const mono = mixDownMono(audioBuffer);
    const rate = audioBuffer.sampleRate;
    const samples = extractAudioEnvelope(mono, rate, offsetSeconds);
    const targetRate = rate > PLAYBACK_SAMPLE_RATE ? PLAYBACK_SAMPLE_RATE : rate;
    const resampled = downsampleMono(mono, rate, targetRate);
    const playbackBlob = encodeWav(resampled, targetRate);
    return {
      playbackBlob,
      duration: audioBuffer.duration,
      samples,
    };
  } catch {
    return { playbackBlob: blob, duration: null, samples: null };
  } finally {
    await ctx?.close?.().catch(() => {});
  }
}
