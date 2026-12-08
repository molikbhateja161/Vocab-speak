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
globalThis.MutationObserver = dom.window.MutationObserver;
Object.defineProperty(globalThis, "navigator", { value: dom.window.navigator, configurable: true });
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = () => {};
const { renderHook, render, act, cleanup, fireEvent } = await import("@testing-library/react");
let server, useSpeechRecognition, useAudioAnalysis, checkMic, Modal, SessionScreen, App;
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
  ({ useAudioAnalysis, checkMic } = await server.ssrLoadModule("/src/hooks/useAudioAnalysis.js"));
  ({ default: Modal } = await server.ssrLoadModule("/src/components/Modal.jsx"));
  ({ default: SessionScreen } = await server.ssrLoadModule("/src/components/SessionScreen.jsx"));
  ({ default: App } = await server.ssrLoadModule("/src/App.jsx"));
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

test("home revamp exposes the prompt deck and direct settings access", async () => {
  const view = render(createElement(App));
  assert.ok(view.getByRole("heading", { name: /Find your words/ }));
  assert.ok(view.getByRole("heading", { name: /What’s on your mind/ }));
  assert.ok(view.getByRole("navigation", { name: "Main navigation" }));
  assert.ok(view.getByRole("button", { name: "My prompts" }));
  fireEvent.click(view.getByRole("button", { name: "Settings" }));
  assert.ok(view.getByRole("dialog", { name: "Settings" }));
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

test("session exposes each transcription engine and allows Gemini with the app key", async () => {
  let requestedMic = false;
  navigator.mediaDevices = {
    getUserMedia: async () => { requestedMic = true; throw new Error("unexpected prompt"); },
  };
  const view = render(createElement(SessionScreen, {
    topic: { title: "Test topic", prompt: "Speak", keywords: [] },
    targetSeconds: 120,
    onFinish() {},
    onExit() {},
    transcriptionProvider: "gemini-live",
    onTranscriptionProvider() {},
    countdownStepMs: 5,
  }));

  const selector = view.getByRole("combobox", { name: "Transcription provider" });
  assert.deepEqual([...selector.options].map((option) => option.value), [
    "browser", "whisper.cpp", "gemini-live", "groq-whisper",
  ]);
  fireEvent.click(view.getByRole("button", { name: "Start speaking" }));
  assert.equal(requestedMic, false); // 3-2-1 countdown first
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 60)); });
  assert.equal(requestedMic, true);
  assert.equal(view.queryByText("Add a Gemini API key in Settings before using live transcription."), null);
});

test("theme switch toggles dark mode, persists the choice, and restores it", async () => {
  window.localStorage.removeItem("vocabSpeak.theme");
  window.matchMedia = () => ({ matches: false });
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
