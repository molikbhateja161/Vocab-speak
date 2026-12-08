import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  assertWhisperEnvironment,
  prepareWhisper,
  transcribeWithWhisper,
  transcriptionErrorMessage,
  WHISPER_MODEL_ID,
} from "../src/lib/transcription.js";

test("local Whisper rejects missing isolation before downloading or initializing a model", async () => {
  assert.equal(WHISPER_MODEL_ID, "base.en-q5_1");
  assert.throws(assertWhisperEnvironment, /whisper_isolation_required/);
  await assert.rejects(prepareWhisper(), /whisper_isolation_required/);
  await assert.rejects(transcribeWithWhisper(new Blob(["audio"])), /whisper_isolation_required/);
  await assert.rejects(transcribeWithWhisper(new Blob()), /empty_recording/);
});

test("Whisper failures identify the failing stage instead of using the generic error", () => {
  for (const code of [
    "whisper_isolation_required", "whisper_not_supported",
    "whisper_model_download_failed", "whisper_model_failed",
    "whisper_audio_decode_failed", "whisper_inference_failed", "whisper_busy",
  ]) {
    assert.doesNotMatch(transcriptionErrorMessage(new Error(code)), /^Transcription failed/);
  }
});

test("Vercel sends isolation headers on every app route", async () => {
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  const headers = config.headers.find((entry) => entry.source === "/(.*)").headers;
  assert.equal(headers.find((h) => h.key === "Cross-Origin-Opener-Policy").value, "same-origin");
  assert.equal(headers.find((h) => h.key === "Cross-Origin-Embedder-Policy").value, "require-corp");
});
