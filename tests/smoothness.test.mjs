import test, { after, afterEach, before } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { createServer } from "vite";
import { createElement } from "react";
import { fileURLToPath } from "node:url";

const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "http://localhost/" });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.MutationObserver = dom.window.MutationObserver;
Object.defineProperty(globalThis, "navigator", { value: dom.window.navigator, configurable: true });

let nextRafId = 0;
const rafQueue = new Map();
globalThis.requestAnimationFrame = (callback) => {
  const id = ++nextRafId;
  rafQueue.set(id, callback);
  return id;
};
globalThis.cancelAnimationFrame = (id) => rafQueue.delete(id);

const gradient = { addColorStop() {} };
const context2d = {
  clearRect() {},
  setTransform() {},
  createLinearGradient() { return gradient; },
  beginPath() {},
  moveTo() {},
  lineTo() {},
  stroke() {},
};
dom.window.HTMLCanvasElement.prototype.getContext = () => context2d;

const { act, cleanup, fireEvent, render, renderHook } = await import("@testing-library/react");
const originalMatchMedia = window.matchMedia;
const originalIntersectionObserver = window.IntersectionObserver;
let server;
let GooPill;
let SpeechWaves;
let useScrollReveal;

before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    logLevel: "silent",
    server: { middlewareMode: true },
  });
  ({ default: GooPill } = await server.ssrLoadModule("/src/components/GooPill.jsx"));
  ({ default: SpeechWaves } = await server.ssrLoadModule("/src/components/SpeechWaves.jsx"));
  ({ useScrollReveal } = await server.ssrLoadModule("/src/hooks/useScrollReveal.js"));
});

afterEach(() => {
  cleanup();
  rafQueue.clear();
  window.matchMedia = originalMatchMedia;
  window.IntersectionObserver = originalIntersectionObserver;
  delete document.documentElement.dataset.theme;
});

after(async () => {
  await server.close();
  dom.window.close();
});

function runFrame(now) {
  const callbacks = [...rafQueue.values()];
  rafQueue.clear();
  for (const callback of callbacks) callback(now);
}

function runFrames(count, start = 0) {
  for (let i = 0; i < count; i += 1) runFrame(start + i * 50);
}

function withPillSize(callback) {
  const width = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetWidth");
  const height = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetHeight");
  Object.defineProperty(HTMLElement.prototype, "offsetWidth", { configurable: true, get: () => 100 });
  Object.defineProperty(HTMLElement.prototype, "offsetHeight", { configurable: true, get: () => 40 });
  try {
    return callback();
  } finally {
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", width);
    Object.defineProperty(HTMLElement.prototype, "offsetHeight", height);
  }
}

test("reduced-motion SpeechWaves wakes for resize, theme, and motion changes", async () => {
  let matches = true;
  const listeners = new Set();
  const motion = {
    get matches() { return matches; },
    addEventListener(type, listener) { if (type === "change") listeners.add(listener); },
    removeEventListener(type, listener) { listeners.delete(listener); },
  };
  window.matchMedia = () => motion;
  render(createElement(SpeechWaves, { active: false }));

  runFrames(80);
  assert.equal(rafQueue.size, 0);

  fireEvent.resize(window);
  assert.equal(rafQueue.size, 1);
  runFrame(5000);
  assert.equal(rafQueue.size, 0);

  document.documentElement.dataset.theme = "dark";
  await act(async () => { await Promise.resolve(); });
  assert.equal(rafQueue.size, 1);
  runFrame(5050);
  assert.equal(rafQueue.size, 0);

  matches = false;
  for (const listener of listeners) listener({ matches });
  assert.equal(rafQueue.size, 1);
});

test("reduced-motion SpeechWaves keeps rendering while active", () => {
  const motion = { matches: true, addEventListener() {}, removeEventListener() {} };
  window.matchMedia = () => motion;
  render(createElement(SpeechWaves, { active: true }));

  runFrames(80);
  assert.equal(rafQueue.size, 1);
});

test("GooPill measures fresh coordinates after position-only layout movement", () => {
  const view = withPillSize(() => render(createElement(GooPill)));
  const host = view.container;
  let rect = { left: 0, top: 0, width: 100, height: 40 };
  let reads = 0;
  host.getBoundingClientRect = () => {
    reads += 1;
    return rect;
  };

  fireEvent.pointerMove(window, { clientX: 50, clientY: 20, pointerType: "mouse" });
  assert.equal(reads, 1);

  rect = { left: 100, top: 80, width: 100, height: 40 };
  fireEvent.pointerMove(window, { clientX: 150, clientY: 100, pointerType: "mouse" });
  assert.equal(reads, 2);
});

test("GooPill accumulates sub-120Hz frame time instead of forcing a step", () => {
  const view = withPillSize(() => render(createElement(GooPill)));
  const svg = view.container.querySelector("svg");
  const edge = svg.querySelector(".edge");
  fireEvent.pointerDown(svg, { clientX: 50, clientY: 20, pointerType: "mouse", button: 0 });

  runFrame(1000);
  const firstPath = edge.getAttribute("d");
  runFrame(1000 + 1000 / 144);
  assert.equal(edge.getAttribute("d"), firstPath);

  runFrame(1000 + 2000 / 144);
  assert.notEqual(edge.getAttribute("d"), firstPath);
});

test("useScrollReveal releases will-change after the transform transition", () => {
  const root = document.createElement("div");
  const node = document.createElement("section");
  node.className = "scroll-reveal";
  node.getBoundingClientRect = () => ({ top: 2000, bottom: 2100 });
  root.append(node);
  document.body.append(root);

  let observerCallback;
  window.IntersectionObserver = class {
    constructor(callback) { observerCallback = callback; }
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  const { unmount } = renderHook(() => useScrollReveal({ current: root }));
  act(() => {
    observerCallback([{ target: node, isIntersecting: true, boundingClientRect: { top: 10 } }]);
  });
  assert.equal(node.style.willChange, "opacity, transform");

  fireEvent.transitionEnd(node, { propertyName: "transform" });
  assert.equal(node.style.willChange, "");
  unmount();
  root.remove();
});
