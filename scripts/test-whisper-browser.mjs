// Real, non-mocked inference in Chromium. Downloads a public speech fixture
// and the quantized Whisper Base model. No credentials or production services needed.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("..", import.meta.url));
const outDir = await mkdtemp(path.join(tmpdir(), "vocab-whisper-"));
let browser;
let server;
try {
  await build({
    configFile: false,
    root,
    build: {
      outDir,
      lib: { entry: path.join(root, "src/lib/transcription.js"), formats: ["es"], fileName: () => "transcription.js" },
      minify: true,
    },
  });
  const fixtureResponse = await fetch("https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/samples/jfk.wav", {
    signal: AbortSignal.timeout(30_000),
  });
  assert(fixtureResponse.ok, "speech fixture must download successfully");
  const fixture = Buffer.from(await fixtureResponse.arrayBuffer());
  server = createServer(async (req, res) => {
    if (req.url !== "/unisolated") {
      res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
      res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
    }
    if (req.url === "/" || req.url === "/unisolated") {
      res.setHeader("Content-Type", "text/html");
      return res.end("<!doctype html><title>Local Whisper regression</title>");
    }
    if (req.url === "/speech.wav") {
      res.setHeader("Content-Type", "audio/wav");
      return res.end(fixture);
    }
    const filename = path.join(outDir, path.basename(new URL(req.url, "http://localhost").pathname));
    try {
      assert((await stat(filename)).isFile());
      res.setHeader("Content-Type", "text/javascript");
      res.end(await readFile(filename));
    } catch {
      res.statusCode = 404;
      res.end();
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
    args: ["--disable-dev-shm-usage"],
  });
  const page = await browser.newPage();
  page.setDefaultTimeout(240_000);
  await page.goto(`${origin}/unisolated`);
  const unavailable = await page.evaluate(async () => {
    const { transcribeWithWhisper } = await import("/transcription.js");
    try { await transcribeWithWhisper(new Blob(["audio"])); }
    catch (error) { return error.message; }
  });
  assert.equal(unavailable, "whisper_isolation_required");
  await page.goto(origin);
  const result = await page.evaluate(async () => {
    const { transcribeWithWhisper } = await import("/transcription.js");
    const wav = await (await fetch("/speech.wav")).blob();
    const first = await transcribeWithWhisper(wav);
    // Exercise MediaRecorder's real WebM/Opus container, just like a session.
    const context = new AudioContext();
    await context.resume();
    const audio = await context.decodeAudioData(await wav.arrayBuffer());
    const destination = context.createMediaStreamDestination();
    const source = context.createBufferSource();
    source.buffer = audio;
    source.connect(destination);
    const chunks = [];
    const recorder = new MediaRecorder(destination.stream, { mimeType: "audio/webm;codecs=opus" });
    recorder.ondataavailable = (event) => chunks.push(event.data);
    const recorded = new Promise((resolve) => { recorder.onstop = resolve; });
    source.onended = () => recorder.stop();
    recorder.start();
    source.start();
    await recorded;
    destination.stream.getTracks().forEach((track) => track.stop());
    await context.close();
    const second = await transcribeWithWhisper(new Blob(chunks, { type: recorder.mimeType }));
    return { isolated: crossOriginIsolated, first, second };
  });
  assert(result.isolated);
  for (const transcript of [result.first, result.second]) {
    assert.match(transcript.transcript.toLowerCase(), /fellow americans/);
    assert.match(transcript.transcript.toLowerCase(), /your country/);
    assert(transcript.segments.length > 0);
    assert(transcript.segments.every((segment) => Number.isFinite(segment.endedAt)));
  }
  console.log("PASS: missing-header guard, real WASM WAV inference, and a second MediaRecorder WebM session.");
  console.log(JSON.stringify(result, null, 2));
} finally {
  await browser?.close();
  if (server) await new Promise((resolve) => server.close(resolve));
  await rm(outDir, { recursive: true, force: true });
}
