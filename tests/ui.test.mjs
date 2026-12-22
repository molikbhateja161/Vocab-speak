import test, { before, after, afterEach } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { createServer } from "vite";
import { createElement } from "react";
import { fileURLToPath } from "node:url";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost/",
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;
window.HTMLElement.prototype.scrollIntoView = () => {};
globalThis.MutationObserver = dom.window.MutationObserver;
Object.defineProperty(globalThis, "navigator", { value: dom.window.navigator, configurable: true });
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = () => {};
const { renderHook, render, act, cleanup, fireEvent } = await import("@testing-library/react");
let server, useSpeechRecognition, useTranscription, useAudioAnalysis, checkMic, Modal, SessionScreen, getVerifiedTrailingSuffix, StatsPanel, App, Header, TechPracticePage, PracticeStory, stepForScrollProgress;
let instances = [];

class Recognition {
  constructor() { instances.push(this); }
  start() {}
  abort() { this.onend?.(); }
  stop() {
    setTimeout(() => {
      this.emit([{ text: "delayed final words", final: true }]);
      this.onend?.();
    }, 10);
  }
  emit(items, resultIndex = 0) {
    this.onresult?.({
      resultIndex,
      results: items.map(({ text, final }) => Object.assign([{ transcript: text }], { isFinal: final })),
    });
  }
}

before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    logLevel: "silent",
    server: { middlewareMode: true },
  });
  ({ useSpeechRecognition } = await server.ssrLoadModule("/src/hooks/useSpeechRecognition.js"));
  ({ useTranscription } = await server.ssrLoadModule("/src/hooks/useTranscription.js"));
  ({ useAudioAnalysis, checkMic } = await server.ssrLoadModule("/src/hooks/useAudioAnalysis.js"));
  ({ default: Modal } = await server.ssrLoadModule("/src/components/Modal.jsx"));
  ({ default: SessionScreen, getVerifiedTrailingSuffix } = await server.ssrLoadModule("/src/components/SessionScreen.jsx"));
  ({ default: StatsPanel } = await server.ssrLoadModule("/src/components/StatsPanel.jsx"));
  ({ default: App } = await server.ssrLoadModule("/src/App.jsx"));
  ({ default: Header } = await server.ssrLoadModule("/src/components/Header.jsx"));
  ({ default: TechPracticePage } = await server.ssrLoadModule("/src/components/TechPracticePage.jsx"));
  ({ default: PracticeStory, stepForScrollProgress } = await server.ssrLoadModule("/src/components/PracticeStory.jsx"));
});
afterEach(() => { cleanup(); instances = []; });
after(async () => { await server.close(); dom.window.close(); });

test("recognition retry preserves text and recovered fillers", async () => {
  window.SpeechRecognition = Recognition;
  const { result } = renderHook(() => useSpeechRecognition());
  act(() => { result.current.start(0); });
  act(() => { instances.at(-1).emit([{ text: "um hello", final: false }]); });
  act(() => { instances.at(-1).emit([{ text: "hello", final: true }]); });
  assert.equal(result.current.getStrippedFillers().um, 1);
  act(() => { result.current.start(0, { preserve: true }); });
  assert.equal(result.current.getFullTranscript(), "hello");
  act(() => { instances.at(-1).emit([{ text: "more words", final: true }]); });
  assert.equal(result.current.getFullTranscript(), "hello more words");
});

test("stop resolves only after late final results and ignores duplicate finals", async () => {
  window.SpeechRecognition = Recognition;
  const { result } = renderHook(() => useSpeechRecognition());
  act(() => { result.current.start(0); });
  const recognition = instances.at(-1);
  act(() => { recognition.emit([{ text: "hello", final: true }]); });
  act(() => { recognition.emit([{ text: "hello", final: true }]); });
  assert.equal(result.current.getSegments().length, 1);
  // Fresh recognition result indexes start at zero.
  act(() => { result.current.start(0, { preserve: true }); });
  let snapshot;
  await act(async () => { snapshot = await result.current.stop(); });
  assert.equal(snapshot.transcript, "hello delayed final words");
});

test("speech recognition records incremental wordHints during live interim results", () => {
  window.SpeechRecognition = Recognition;
  const { result } = renderHook(() => useSpeechRecognition());
  const startClock = performance.now() - 1000;
  act(() => { result.current.start(startClock); });
  const recognition = instances.at(-1);
  act(() => { recognition.emit([{ text: "today i", final: false }]); });
  act(() => { recognition.emit([{ text: "today i want to speak", final: false }]); });
  act(() => { recognition.emit([{ text: "today i want to speak clearly", final: true }]); });
  const segments = result.current.getSegments();
  assert.equal(segments.length, 1);
  assert.equal(segments[0].wordHints.length, 3);
  assert.deepEqual(segments[0].wordHints.map((h) => h.wordCount), [2, 5, 6]);
  assert.ok(segments[0].wordHints.every((h) => Number.isFinite(h.at) && h.at >= 0.9));
});

test("unexpected endings expose an actionable error without discarding text", async () => {
  window.SpeechRecognition = Recognition;
  const { result } = renderHook(() => useSpeechRecognition());
  act(() => { result.current.start(0); });
  act(() => { instances.at(-1).emit([{ text: "keep this", final: true }]); });
  act(() => { instances.at(-1).onend(); });
  assert.equal(result.current.error, "recognition-ended");
  assert.equal(result.current.getFullTranscript(), "keep this");
});

test("recognition finalization has a timeout when the browser never ends", async () => {
  window.SpeechRecognition = class extends Recognition { stop() {} abort() {} };
  const { result } = renderHook(() => useSpeechRecognition());
  act(() => { result.current.start(0); });
  act(() => { instances.at(-1).emit([{ text: "unfinished text", final: false }]); });
  let snapshot;
  await act(async () => { snapshot = await result.current.stop(); });
  assert.equal(snapshot.transcript, "unfinished text");
  assert.equal(result.current.listening, false);
});

test("late microphone permission after unmount immediately stops the stream", async () => {
  let resolvePermission, stops = 0;
  navigator.mediaDevices = {
    getUserMedia: () => new Promise((resolve) => { resolvePermission = resolve; }),
  };
  const { result, unmount } = renderHook(() => useAudioAnalysis());
  let started;
  act(() => { started = result.current.start(); });
  unmount();
  resolvePermission({ getTracks: () => [{ stop: () => { stops++; } }] });
  await act(async () => { assert.equal(await started, null); });
  assert.equal(stops, 1);
});

test("mic-check initialization failure and cancellation release acquired tracks", async () => {
  let stops = 0;
  navigator.mediaDevices = {
    getUserMedia: async () => ({ getTracks: () => [{ stop: () => { stops++; } }] }),
  };
  window.AudioContext = class { constructor() { throw new Error("blocked context"); } };
  await assert.rejects(checkMic(), /blocked context/);
  assert.equal(stops, 1);
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(checkMic(undefined, undefined, controller.signal), /cancelled/);
  assert.equal(stops, 2);
});

test("cancelling an active mic check closes its context and stream immediately", async () => {
  let stops = 0, closes = 0;
  navigator.mediaDevices = {
    getUserMedia: async () => ({ getTracks: () => [{ stop: () => { stops++; } }] }),
  };
  window.AudioContext = class {
    createAnalyser() {
      return { fftSize: 2048, getFloatTimeDomainData: (buffer) => buffer.fill(0) };
    }
    createMediaStreamSource() { return { connect() {} }; }
    close() { closes++; return Promise.resolve(); }
  };
  const controller = new AbortController();
  const pending = checkMic(undefined, undefined, controller.signal);
  await Promise.resolve();
  controller.abort();
  await assert.rejects(pending, /cancelled/);
  assert.equal(stops, 1);
  assert.equal(closes, 1);
});

test("dialog exposes semantics, traps focus, closes on Escape, and restores focus", async () => {
  const opener = document.createElement("button");
  document.body.append(opener);
  opener.focus();
  let closed = 0;
  const view = render(createElement(Modal, {
    open: true, onClose: () => { closed++; }, title: "Accessible dialog",
  }, createElement("button", {}, "First"), createElement("button", {}, "Last")));
  assert.ok(view.getByRole("dialog", { name: "Accessible dialog" }));
  const first = view.getByText("First"), last = view.getByText("Last");
  assert.equal(document.activeElement, first);
  last.focus();
  fireEvent.keyDown(document, { key: "Tab" });
  assert.equal(document.activeElement, first);
  fireEvent.keyDown(document, { key: "Escape" });
  assert.equal(closed, 1);
  view.unmount();
  assert.equal(document.activeElement, opener);
  opener.remove();
});

test("Header exposes Tech practice to guests and signed-in users with bead focus animation", () => {
  let techOpens = 0;
  let deckOpens = 0;
  const props = {
    onHome() {},
    onOpenDeck() { deckOpens += 1; },
    onOpenLoop() {},
    onOpenCustomTopics() {},
    onOpenSettings() {},
    onOpenAccount() {},
    onOpenHistory() {},
    onOpenTech() { techOpens += 1; },
    streak: 0,
  };
  const view = render(createElement(Header, props));
  const techButton = view.getByRole("button", { name: "Tech practice" });
  fireEvent.focus(techButton);
  assert.equal(view.container.querySelector(".bead").style.opacity, "1");
  fireEvent.click(techButton);
  assert.equal(techOpens, 1);

  view.rerender(createElement(Header, { ...props, user: { email: "person@example.test" } }));
  assert.ok(view.getByRole("button", { name: "Tech practice" }));
  assert.ok(view.getByRole("button", { name: "History" }));
  fireEvent.click(view.getByRole("button", { name: "Prompt deck" }));
  assert.equal(deckOpens, 1);
});

test("TechPracticePage guides track, level, topic, subtopic, hints, and duration selection", () => {
  let started;
  let backedOut = 0;
  const view = render(createElement(TechPracticePage, {
    onBack() { backedOut += 1; },
    onStart(payload) { started = payload; },
  }));
  assert.equal(view.getByRole("button", { name: "Java" }).getAttribute("aria-pressed"), "true");
  assert.equal(view.getByRole("button", { name: "Start speaking" }).disabled, false);

  fireEvent.click(view.getByRole("button", { name: "Basics" }));
  fireEvent.click(view.getByRole("button", { name: "Python" }));
  assert.ok(view.getByRole("button", { name: "Python Foundations" }));
  fireEvent.click(view.getByRole("button", { name: "Java" }));
  fireEvent.click(view.getByRole("button", { name: "Intermediate" }));
  assert.ok(view.getByRole("button", { name: "Java Classes / OOP" }));
  fireEvent.click(view.getByRole("button", { name: "Java Classes / OOP" }));
  fireEvent.click(view.getByRole("button", { name: "Classes & Objects" }));
  assert.ok(view.getByText(/Explain the difference between a Java class and an object/));
  assert.equal(view.queryByText("class as a blueprint"), null);

  fireEvent.click(view.getByRole("button", { name: "Show key concepts" }));
  assert.ok(view.getByText("class as a blueprint"));
  fireEvent.click(view.getByRole("button", { name: "2 min" }));
  fireEvent.click(view.getByRole("button", { name: "Start speaking" }));
  assert.deepEqual(started, {
    topic: {
      id: "tech-java-intermediate-classes-oop-classes-objects",
      title: "Classes & Objects",
      prompt: "Explain the difference between a Java class and an object using a real-world example. Include fields, methods, and independent instances.",
      category: "tech",
      difficulty: "intermediate",
      keywords: ["class as a blueprint", "object instances", "fields and methods", "object state"],
    },
    targetSeconds: 120,
    techContext: {
      track: "Java",
      levelLabel: "Intermediate",
      topicTitle: "Java Classes / OOP",
      subtopicTitle: "Classes & Objects",
      expectedConcepts: ["class as a blueprint", "object instances", "fields and methods", "object state"],
    },
  });
  fireEvent.click(view.getByRole("button", { name: "Back to Prompt deck" }));
  assert.equal(backedOut, 1);
});

test("App opens tech practice and launches the existing session without replacing the deck topic", async () => {
  const view = render(createElement(App));
  const originalDeckTitle = document.querySelector(".scene-prompt-title").textContent;
  fireEvent.click(view.getByRole("button", { name: "Tech practice" }));
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 350)); });
  assert.ok(view.getByRole("heading", { name: "What tech topic next?" }));

  fireEvent.click(view.getByRole("button", { name: "Intermediate" }));
  fireEvent.click(view.getByRole("button", { name: "Java Classes / OOP" }));
  fireEvent.click(view.getByRole("button", { name: "Classes & Objects" }));
  fireEvent.click(view.getByRole("button", { name: "2 min" }));
  fireEvent.click(view.getByRole("button", { name: "Start speaking" }));
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 400)); });
  assert.ok(view.getByRole("heading", { name: "Classes & Objects" }));
  assert.ok(view.getByRole("combobox", { name: "Transcription provider" }));
  assert.match(document.querySelector(".clock-state").textContent, /2 MIN/);

  fireEvent.click(view.getByRole("button", { name: "Back to tech practice" }));
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 350)); });
  fireEvent.click(view.getByRole("button", { name: "Back to Prompt deck" }));
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 350)); });
  assert.ok(view.getByRole("heading", { name: /What will you speak about/ }));
  assert.equal(document.querySelector(".scene-prompt-title").textContent, originalDeckTitle);
});

test("StatsPanel shows technical context and another-topic action only for tech sessions", () => {
  let another = 0;
  const view = render(createElement(StatsPanel, {
    topic: { id: "tech-encapsulation", title: "Encapsulation", category: "tech" },
    result: {
      transcript: "Private fields protect object invariants.",
      durationSeconds: 90,
      audioBlob: null,
      speechSegments: [],
      transcriptionProvider: "browser",
    },
    stats: {
      wordCount: 5,
      wpm: 3,
      pace: "slow",
      fillerTotal: 0,
      fillerRatio: 0,
      fillerCounts: {},
      strippedFillerTotal: 0,
      possibleFillerTotal: 0,
      possibleFillerCounts: {},
      keywordsUsed: ["private state"],
      keywordsTotal: 2,
      audio: null,
      vocab: null,
      annotated: null,
    },
    coachingState: {
      status: "ready",
      evaluation: { score: 90, onTopic: true, suggestions: ["Add an invariant example.", "Explain controlled access."] },
    },
    historySaveState: { status: "signed-out" },
    refineState: { status: "idle", message: "" },
    techContext: {
      track: "Java",
      levelLabel: "Basics",
      topicTitle: "OOP Fundamentals",
      subtopicTitle: "Encapsulation",
      expectedConcepts: ["private state", "invariants"],
    },
    onPracticeAnotherTech() { another += 1; },
    onRetry() {},
    onNewTopic() {},
  }));
  assert.ok(view.getByText("TECHNICAL PRACTICE · Java · Basics"));
  assert.ok(view.getByText("OOP Fundamentals · Encapsulation"));
  assert.ok(view.getByText("gemini technical interviewer"));
  fireEvent.click(view.getByRole("button", { name: "Practice another tech topic" }));
  assert.equal(another, 1);
  assert.equal(view.queryByRole("button", { name: "Next topic →" }), null);
});

test("home revamp exposes the prompt deck and direct settings access", async () => {
  const view = render(createElement(App));
  assert.ok(view.getByRole("heading", { name: /What will you speak about/ }));
  assert.ok(view.getByRole("heading", { name: /What’s on your mind/ }));
  assert.ok(view.getByRole("navigation", { name: "Main navigation" }));
  assert.ok(view.getByRole("button", { name: "My prompts" }));
  fireEvent.click(view.getByRole("button", { name: "Settings" }));
  assert.ok(view.getByRole("dialog", { name: "Settings" }));
  const chars = view.container.querySelectorAll(".home-hero h1 .jelly-char");
  assert.equal(chars.length, 22);
  fireEvent.pointerEnter(chars[0]);
  assert.ok(chars[0].classList.contains("is-boing"));
  assert.equal(chars[0].classList.contains("is-accent"), false);
  assert.equal(chars[chars.length - 1].classList.contains("is-accent"), true);
  view.unmount();
});

test("saved Whisper selection starts background preparation when the app opens", async () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "crossOriginIsolated");
  Object.defineProperty(globalThis, "crossOriginIsolated", { value: false, configurable: true });
  window.localStorage.setItem("speakstage.transcriptionProvider", JSON.stringify("whisper.cpp"));
  const view = render(createElement(App));
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 0)); });
  assert.ok(view.getByText("Whisper Base needs attention"));
  view.unmount();
  window.localStorage.removeItem("speakstage.transcriptionProvider");
  if (descriptor) Object.defineProperty(globalThis, "crossOriginIsolated", descriptor);
  else delete globalThis.crossOriginIsolated;
});

test("session waits for permission before starting and never starts recognition after exit", async () => {
  let resolvePermission, stops = 0;
  navigator.mediaDevices = { getUserMedia: () => new Promise((resolve) => { resolvePermission = resolve; }) };
  window.SpeechRecognition = Recognition;
  const view = render(createElement(SessionScreen, {
    topic: { title: "Test topic", prompt: "Speak", keywords: [] },
    targetSeconds: 120, onFinish() {}, onExit() {}, countdownStepMs: 5,
  }));
  fireEvent.click(view.getByRole("button", { name: "Start speaking" }));
  assert.ok(view.getByRole("dialog", { name: "Get ready" }));
  assert.equal(view.getByRole("status").textContent, "3");
  assert.equal(instances.length, 0);
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 60)); });
  assert.equal(view.queryByRole("dialog"), null);
  assert.ok(view.getByText("Preparing microphone…"));
  assert.equal(instances.length, 0);
  view.unmount();
  await act(async () => {
    resolvePermission({ getTracks: () => [{ stop: () => { stops++; } }] });
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  assert.equal(stops, 1);
  assert.equal(instances.length, 0);
});

test("session exposes each transcription engine including Gemini Transcribe 1", async () => {
  let requestedMic = false;
  navigator.mediaDevices = {
    getUserMedia: async () => { requestedMic = true; throw new Error("unexpected prompt"); },
  };
  const view = render(createElement(SessionScreen, {
    topic: { title: "Test topic", prompt: "Speak", keywords: [] },
    targetSeconds: 120,
    onFinish() {},
    onExit() {},
    transcriptionProvider: "gemini-transcribe",
    onTranscriptionProvider() {},
    countdownStepMs: 5,
  }));

  const selector = view.getByRole("combobox", { name: "Transcription provider" });
  assert.deepEqual([...selector.options].map((option) => option.value), [
    "browser", "whisper.cpp", "gemini-transcribe", "groq-whisper",
  ]);
  fireEvent.click(view.getByRole("button", { name: "Start speaking" }));
  assert.equal(requestedMic, false); // 3-2-1 countdown first
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 60)); });
  assert.equal(requestedMic, true);
});

test("theme switch defaults to light mode even with dark OS preference, toggles, persists, and restores", async () => {
  window.localStorage.removeItem("vocabSpeak.theme");
  window.matchMedia = () => ({ matches: true });
  const view = render(createElement(App));
  const toggle = view.getByRole("switch", { name: "Dark mode" });
  assert.equal(toggle.getAttribute("aria-checked"), "false");
  assert.equal(document.documentElement.dataset.theme, "light");

  fireEvent.click(toggle);
  assert.equal(toggle.getAttribute("aria-checked"), "true");
  assert.equal(document.documentElement.dataset.theme, "dark");
  assert.equal(window.localStorage.getItem("vocabSpeak.theme"), "dark");

  cleanup();
  const restored = render(createElement(App));
  assert.equal(restored.getByRole("switch", { name: "Dark mode" }).getAttribute("aria-checked"), "true");
  fireEvent.click(restored.getByRole("switch", { name: "Dark mode" }));
  assert.equal(document.documentElement.dataset.theme, "light");
  assert.equal(window.localStorage.getItem("vocabSpeak.theme"), "light");
});

test("cancelling the countdown never requests the microphone", async () => {
  let requestedMic = false;
  navigator.mediaDevices = { getUserMedia: async () => { requestedMic = true; throw new Error("no"); } };
  const view = render(createElement(SessionScreen, {
    topic: { title: "Test topic", prompt: "Speak", keywords: [] },
    targetSeconds: 120, onFinish() {}, onExit() {}, countdownStepMs: 20,
  }));
  fireEvent.click(view.getByRole("button", { name: "Start speaking" }));
  fireEvent.click(view.getByRole("button", { name: "Cancel" }));
  assert.equal(view.queryByRole("dialog"), null);
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 120)); });
  assert.equal(requestedMic, false);
  assert.ok(view.getByRole("button", { name: "Start speaking" }));
});

test("hero Swap button shows picking and landed animation states", async () => {
  const view = render(createElement(App));
  const swapBtn = view.getByRole("button", { name: "Swap" });
  const pill = document.querySelector(".scene-prompt-pill");
  assert.ok(pill);
  assert.equal(swapBtn.classList.contains("is-swapping"), false);
  assert.equal(pill.classList.contains("is-picking"), false);

  fireEvent.click(swapBtn);
  assert.equal(swapBtn.disabled, true);
  assert.equal(swapBtn.classList.contains("is-swapping"), true);
  assert.ok(swapBtn.textContent.includes("Picking"));
  assert.equal(pill.classList.contains("is-picking"), true);
  assert.ok(document.querySelector(".scene-prompt-item.is-cycling"));

  const deadline = Date.now() + 2500;
  while (swapBtn.disabled && Date.now() < deadline) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 60));
    });
  }
  assert.equal(swapBtn.disabled, false);
  assert.equal(swapBtn.classList.contains("is-swapping"), false);
  assert.equal(pill.classList.contains("is-picking"), false);
  assert.equal(pill.classList.contains("is-landed"), true);
  assert.ok(document.querySelector(".scene-prompt-item.is-settled"));
});

test("StatsPanel plays back recorded audio with word-level synced highlighting and click-to-seek", async () => {
  const prevCreate = URL.createObjectURL;
  const prevRevoke = URL.revokeObjectURL;
  const prevPlay = window.HTMLMediaElement.prototype.play;
  const prevPause = window.HTMLMediaElement.prototype.pause;
  const createdUrls = [];
  const revokedUrls = [];
  URL.createObjectURL = () => {
    const u = "blob:mock-session-audio";
    createdUrls.push(u);
    return u;
  };
  URL.revokeObjectURL = (u) => revokedUrls.push(u);
  window.HTMLMediaElement.prototype.play = function playMock() {
    Object.defineProperty(this, "paused", { configurable: true, value: false });
    this.dispatchEvent(new dom.window.Event("play"));
    return Promise.resolve();
  };
  window.HTMLMediaElement.prototype.pause = function pauseMock() {
    Object.defineProperty(this, "paused", { configurable: true, value: true });
    this.dispatchEvent(new dom.window.Event("pause"));
  };

  try {
    const blob = new Blob([new Uint8Array([1, 2, 3, 4])], { type: "audio/webm" });
    const view = render(createElement(StatsPanel, {
      topic: { id: "t1", title: "Daily Momentum", category: "personal" },
      result: {
        transcript: "hello world today",
        durationSeconds: 6,
        audioBlob: blob,
        audioOffsetSeconds: 0,
        transcriptionProvider: "browser",
      },
      stats: {
        wordCount: 3,
        wpm: 30,
        pace: "steady",
        fillerTotal: 0,
        fillerRatio: 0,
        fillerCounts: {},
        strippedFillerTotal: 0,
        possibleFillerTotal: 0,
        possibleFillerCounts: {},
        keywordsUsed: [],
        keywordsTotal: 8,
        audio: {
          pauseCount: 1,
          longestPause: 1.2,
          silencePct: 20,
          volumeLabel: "moderate",
          meanDb: -22,
          pitch: null,
          spark: [-40, -20, -22, -50, -18],
          sparkPauses: [0.5],
          tips: [],
        },
        vocab: { uniqueCount: 3, wordCount: 3, diversityLabel: "clear", ttr: 1, overused: [], kwTiming: [] },
        annotated: {
          tokens: [
            { type: "word", text: "hello", db: -20, start: 0.5, end: 1.5 },
            { type: "word", text: "world", db: -18, start: 1.5, end: 2.5 },
            { type: "pause", dur: 1.0, start: 2.5, end: 3.5 },
            { type: "word", text: "today", db: -16, start: 3.5, end: 4.8 },
          ],
          leftoverCount: 0,
        },
      },
      onRetry() {},
      onNewTopic() {},
    }));

    assert.equal(createdUrls.length, 1);
    const audioEl = document.querySelector("audio");
    assert.ok(audioEl);
    assert.equal(audioEl.getAttribute("src"), "blob:mock-session-audio");

    const playBtn = view.getByRole("button", { name: "Play recording" });
    const speedBtn = view.getByRole("button", { name: "Playback speed 1x" });
    const slider = view.getByRole("slider", { name: "Recording playback timeline" });
    assert.ok(slider);

    fireEvent.click(speedBtn);
    assert.ok(view.getByRole("button", { name: "Playback speed 1.25x" }));

    fireEvent.click(playBtn);
    assert.ok(view.getByRole("button", { name: "Pause recording" }));

    let currentTimeVal = 1.8;
    Object.defineProperty(audioEl, "currentTime", {
      configurable: true,
      get: () => currentTimeVal,
      set: (v) => { currentTimeVal = v; },
    });
    fireEvent(audioEl, new dom.window.Event("timeupdate"));

    const worldBtn = view.getByRole("button", { name: "world" });
    assert.equal(worldBtn.getAttribute("aria-current"), "time");
    assert.equal(worldBtn.classList.contains("is-active"), true);

    const todayBtn = view.getByRole("button", { name: "today" });
    fireEvent.click(todayBtn);
    assert.equal(currentTimeVal, 3.5);
    assert.equal(todayBtn.getAttribute("aria-current"), "time");
    assert.equal(worldBtn.classList.contains("is-active"), false);

    view.unmount();
    assert.deepEqual(revokedUrls, ["blob:mock-session-audio"]);
  } finally {
    URL.createObjectURL = prevCreate;
    URL.revokeObjectURL = prevRevoke;
    window.HTMLMediaElement.prototype.play = prevPlay;
    window.HTMLMediaElement.prototype.pause = prevPause;
  }
});

test("StatsPanel supports insight filter chips, keyboard shortcuts, and Whisper refine action", async () => {
  const prevCreate = URL.createObjectURL;
  const prevRevoke = URL.revokeObjectURL;
  const prevPlay = window.HTMLMediaElement.prototype.play;
  const prevPause = window.HTMLMediaElement.prototype.pause;
  URL.createObjectURL = () => "blob:mock-session-audio-2";
  URL.revokeObjectURL = () => {};
  window.HTMLMediaElement.prototype.play = function playMock() {
    Object.defineProperty(this, "paused", { configurable: true, value: false });
    this.dispatchEvent(new dom.window.Event("play"));
    return Promise.resolve();
  };
  window.HTMLMediaElement.prototype.pause = function pauseMock() {
    Object.defineProperty(this, "paused", { configurable: true, value: true });
    this.dispatchEvent(new dom.window.Event("pause"));
  };

  try {
    let refined = 0;
    const blob = new Blob([new Uint8Array([1, 2, 3])], { type: "audio/wav" });
    const view = render(createElement(StatsPanel, {
      topic: { id: "t2", title: "Focus", category: "personal" },
      result: {
        transcript: "um momentum focus",
        durationSeconds: 5,
        audioBlob: blob,
        rawAudioBlob: blob,
        audioOffsetSeconds: 0,
        transcriptionProvider: "browser",
      },
      stats: {
        wordCount: 3,
        wpm: 36,
        pace: "steady",
        fillerTotal: 1,
        fillerRatio: 33,
        fillerCounts: { um: 1 },
        strippedFillerTotal: 0,
        possibleFillerTotal: 0,
        possibleFillerCounts: {},
        keywordsUsed: ["focus"],
        keywordsTotal: 8,
        audio: null,
        vocab: {
          uniqueCount: 3,
          wordCount: 3,
          diversityLabel: "clear",
          ttr: 1,
          overused: [{ word: "momentum", count: 4 }],
          kwTiming: [],
        },
        annotated: {
          tokens: [
            { type: "word", text: "um", db: -24, start: 0.4, end: 0.9 },
            { type: "word", text: "momentum", db: -20, start: 0.9, end: 1.8 },
            { type: "word", text: "focus", db: -18, start: 1.8, end: 2.6 },
          ],
          leftoverCount: 0,
        },
      },
      onRefineWithWhisper: () => { refined += 1; },
      onRetry() {},
      onNewTopic() {},
    }));

    const fillerChip = view.getByRole("button", { name: "Fillers (1)" });
    fireEvent.click(fillerChip);
    const umWord = view.getByRole("button", { name: "um" });
    const focusWord = view.getByRole("button", { name: "focus" });
    assert.equal(umWord.classList.contains("is-matched"), true);
    assert.equal(focusWord.classList.contains("is-dimmed"), true);

    const refineBtn = view.getByRole("button", { name: /Refine with Whisper/ });
    fireEvent.click(refineBtn);
    assert.equal(refined, 1);

    const audioEl = document.querySelector("audio");
    let currentTimeVal = 0;
    Object.defineProperty(audioEl, "currentTime", {
      configurable: true,
      get: () => currentTimeVal,
      set: (v) => { currentTimeVal = v; },
    });
    document.body.focus();
    fireEvent.keyDown(window, { code: "Space", key: " " });
    assert.ok(view.getByRole("button", { name: "Pause recording" }));
    fireEvent.keyDown(window, { key: "ArrowRight", shiftKey: true });
    assert.equal(currentTimeVal, 0.4);
  } finally {
    URL.createObjectURL = prevCreate;
    URL.revokeObjectURL = prevRevoke;
    window.HTMLMediaElement.prototype.play = prevPlay;
    window.HTMLMediaElement.prototype.pause = prevPause;
  }
});

test("after-session providers show browser live preview and finalize with the selected model", async () => {
  window.SpeechRecognition = Recognition;
  const prevRecorder = globalThis.MediaRecorder;
  const prevFetch = globalThis.fetch;

  class MockMediaRecorder {
    static isTypeSupported() { return true; }
    constructor() {
      this.state = "inactive";
      this.mimeType = "audio/webm";
      this.listeners = new Map();
    }
    addEventListener(type, fn) {
      const list = this.listeners.get(type) ?? [];
      list.push(fn);
      this.listeners.set(type, list);
    }
    emit(type, payload = {}) {
      for (const fn of this.listeners.get(type) ?? []) fn(payload);
    }
    start() { this.state = "recording"; }
    stop() {
      if (this.state === "inactive") return;
      this.state = "inactive";
      const chunk = new Blob([new Uint8Array([1, 2, 3, 4])], { type: "audio/webm" });
      this.emit("dataavailable", { data: chunk });
      this.emit("stop");
    }
  }

  let groqCalled = 0;
  globalThis.MediaRecorder = MockMediaRecorder;
  globalThis.fetch = async (url) => {
    if (String(url) === "/api/transcribe-groq") {
      groqCalled += 1;
      return {
        ok: true,
        json: async () => ({
          text: "Refined by Groq Whisper.",
          segments: [{ start: 0.2, end: 1.8, text: "Refined by Groq Whisper." }],
        }),
      };
    }
    throw new Error(`unexpected fetch: ${url}`);
  };

  try {
    const { result } = renderHook(() => useTranscription());
    await act(async () => {
      await result.current.start("groq-whisper", { stream: {}, startTime: performance.now() });
    });
    assert.equal(result.current.usingLivePreview, true);

    act(() => {
      instances.at(-1).emit([{ text: "browser live caption", final: false }]);
    });
    assert.equal(result.current.interimTranscript, "browser live caption");
    assert.equal(result.current.fullTranscript, "browser live caption");

    let finished;
    await act(async () => {
      result.current.finishInput();
      finished = await result.current.stop();
    });
    assert.equal(groqCalled, 1);
    assert.equal(result.current.usingLivePreview, false);
    assert.equal(finished.transcript, "Refined by Groq Whisper.");
    assert.equal(finished.segments[0].startedAt, 0.2);
    assert.ok(finished.audioBlob?.size > 0);
  } finally {
    if (prevRecorder === undefined) delete globalThis.MediaRecorder;
    if (prevFetch === undefined) delete globalThis.fetch;
    else globalThis.fetch = prevFetch;
  }
});

test("gemini-transcribe shows browser live preview during speech and finalizes via /api/transcribe-gemini", async () => {
  window.SpeechRecognition = Recognition;
  const prevRecorder = globalThis.MediaRecorder;
  const prevFetch = globalThis.fetch;

  class MockMediaRecorder {
    static isTypeSupported() { return true; }
    constructor() {
      this.state = "inactive";
      this.mimeType = "audio/webm";
      this.listeners = new Map();
    }
    addEventListener(type, fn) {
      const list = this.listeners.get(type) ?? [];
      list.push(fn);
      this.listeners.set(type, list);
    }
    emit(type, payload = {}) {
      for (const fn of this.listeners.get(type) ?? []) fn(payload);
    }
    start() { this.state = "recording"; }
    stop() {
      if (this.state === "inactive") return;
      this.state = "inactive";
      const chunk = new Blob([new Uint8Array([1, 2, 3, 4])], { type: "audio/webm" });
      this.emit("dataavailable", { data: chunk });
      this.emit("stop");
    }
  }

  let geminiCalled = 0;
  let sentKeyHeader = null;
  globalThis.MediaRecorder = MockMediaRecorder;
  globalThis.fetch = async (url, opts) => {
    if (String(url) === "/api/transcribe-gemini") {
      geminiCalled += 1;
      sentKeyHeader = opts?.headers?.["X-Gemini-Api-Key"] ?? null;
      return {
        ok: true,
        json: async () => ({
          text: "Refined by Gemini.",
          segments: [
            { start: 0.1, end: 0.6, text: "Refined" },
            { start: 0.65, end: 0.9, text: "by" },
            { start: 0.95, end: 1.5, text: "Gemini." },
          ],
        }),
      };
    }
    throw new Error(`unexpected fetch: ${url}`);
  };

  try {
    const { result } = renderHook(() => useTranscription());
    await act(async () => {
      await result.current.start("gemini-transcribe", { stream: {}, startTime: performance.now() });
    });
    assert.equal(result.current.usingLivePreview, true);

    act(() => {
      instances.at(-1).emit([{ text: "browser draft", final: false }]);
    });
    assert.equal(result.current.interimTranscript, "browser draft");

    let finished;
    await act(async () => {
      result.current.finishInput();
      finished = await result.current.stop({ geminiApiKey: "user-gem-key" });
    });
    assert.equal(geminiCalled, 1);
    assert.equal(sentKeyHeader, "user-gem-key");
    assert.equal(finished.transcript, "Refined by Gemini.");
    assert.equal(finished.segments.length, 3);
    assert.equal(finished.segments[0].startedAt, 0.1);
  } finally {
    if (prevRecorder === undefined) delete globalThis.MediaRecorder;
    if (prevFetch === undefined) delete globalThis.fetch;
    else globalThis.fetch = prevFetch;
  }
});

test("SessionScreen divides the jelly into stable cumulative keyword bubbles without replacing earlier words", () => {
  const topic = {
    id: "internet-day",
    category: "society",
    difficulty: "beginner",
    title: "A Day Without the Internet",
    prompt: "Imagine a day without the internet.",
    keywords: ["offline", "routine", "focus", "quiet", "errands", "books", "balance", "clarity"],
  };
  const view = render(
    createElement(SessionScreen, {
      topic,
      targetSeconds: 120,
      onFinish: () => {},
      onExit: () => {},
    })
  );

  assert.equal(view.container.querySelector(".session-keywords"), null);
  assert.equal(view.container.querySelector(".keyword-chips"), null);
  assert.equal(view.queryByText("IN CASE YOU GET STUCK"), null);
  assert.equal(view.queryByText("Keep a few words nearby"), null);

  const stage = view.container.querySelector(".session-jelly-stage");
  assert.ok(stage);
  const topPillWrap = stage.querySelector(".session-jelly-top");
  const jellyBox = stage.querySelector(".session-jelly");
  assert.ok(topPillWrap && jellyBox);
  const children = [...stage.children];
  assert.ok(children.indexOf(topPillWrap) < children.indexOf(jellyBox));

  const pill = view.getByRole("button", { name: /Stuck\? Get a few words/i });
  assert.equal(pill.getAttribute("aria-expanded"), "false");
  assert.equal(jellyBox.querySelectorAll(".jelly-split-word").length, 0);

  fireEvent.click(pill);
  assert.equal(view.container.querySelector(".keyword-chips"), null);
  assert.deepEqual(
    [...jellyBox.querySelectorAll(".jelly-split-word")].map((el) => el.textContent),
    ["offline", "routine", "focus"]
  );
  assert.equal(view.getByRole("button", { name: /More words \(3\/8\)/i }).getAttribute("aria-expanded"), "true");

  fireEvent.click(view.getByRole("button", { name: /More words \(3\/8\)/i }));
  assert.deepEqual(
    [...jellyBox.querySelectorAll(".jelly-split-word")].map((el) => el.textContent),
    ["offline", "routine", "focus", "quiet", "errands", "books"]
  );

  fireEvent.click(view.getByRole("button", { name: /More words \(6\/8\)/i }));
  assert.deepEqual(
    [...jellyBox.querySelectorAll(".jelly-split-word")].map((el) => el.textContent),
    ["offline", "routine", "focus", "quiet", "errands", "books", "balance", "clarity"]
  );

  fireEvent.click(view.getByRole("button", { name: /Hide words/i }));
  assert.equal(jellyBox.querySelectorAll(".jelly-split-word").length, 0);
});

test("trailing transcript suffixes survive punctuation, hyphens, and super()", () => {
  assert.equal(getVerifiedTrailingSuffix("hello-world", "hello world again"), "again");
  assert.equal(getVerifiedTrailingSuffix("hello world", "hello-world again"), "again");
  assert.equal(
    getVerifiedTrailingSuffix("Inheritance & super()", "Inheritance & super() overrides parent methods"),
    "overrides parent methods"
  );
  assert.equal(getVerifiedTrailingSuffix("Hello, world!", "hello world"), "");
  assert.equal(getVerifiedTrailingSuffix("hello brave world", "hello world again"), "");
});

test("PracticeStory advances steps across scroll progress thresholds and clicks", () => {
  assert.equal(stepForScrollProgress(0), 0);
  assert.equal(stepForScrollProgress(0.27), 0);
  assert.equal(stepForScrollProgress(0.28), 1);
  assert.equal(stepForScrollProgress(0.67), 1);
  assert.equal(stepForScrollProgress(0.68), 2);
  assert.equal(stepForScrollProgress(1), 2);

  const view = render(createElement(PracticeStory));
  const section = view.container.querySelector("#practice-loop");
  assert.equal(section.dataset.step, "0");

  Object.defineProperty(section, "offsetHeight", { value: 2000, configurable: true });
  let mockTop = 0;
  section.getBoundingClientRect = () => ({ top: mockTop, bottom: mockTop + 2000, height: 2000, left: 0, right: 1200, width: 1200 });

  mockTop = -550; // ~0.458 of (2000 - 800)
  fireEvent.scroll(window);
  assert.equal(section.dataset.step, "1");

  mockTop = -1000; // ~0.833 of (2000 - 800)
  fireEvent.scroll(window);
  assert.equal(section.dataset.step, "2");

  fireEvent.click(view.getByRole("button", { name: /01\s*Choose a thought/i }));
  assert.equal(section.dataset.step, "0");
});

test("PracticeStory keyboard navigation cancels smooth-scroll locks and expiry reconciles scroll progress", async () => {
  const previousMatchMedia = window.matchMedia;
  const previousScrollTo = window.scrollTo;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.scrollTo = () => {};

  try {
    const view = render(createElement(PracticeStory));
    const section = view.container.querySelector("#practice-loop");
    Object.defineProperty(section, "offsetHeight", { value: 2000, configurable: true });
    let mockTop = 0;
    section.getBoundingClientRect = () => ({ top: mockTop, bottom: mockTop + 2000, height: 2000 });

    fireEvent.click(view.getByRole("button", { name: /03\s*See the pieces/i }));
    assert.equal(section.dataset.step, "2");

    mockTop = -550;
    fireEvent.keyDown(window, { key: "PageDown" });
    fireEvent.scroll(window);
    assert.equal(section.dataset.step, "1");

    fireEvent.click(view.getByRole("button", { name: /03\s*See the pieces/i }));
    assert.equal(section.dataset.step, "2");
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1300));
    });
    assert.equal(section.dataset.step, "1");
  } finally {
    window.matchMedia = previousMatchMedia;
    window.scrollTo = previousScrollTo;
  }
});
