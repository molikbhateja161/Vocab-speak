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
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = () => {};
dom.window.HTMLCanvasElement.prototype.getContext = () => null;
window.HTMLElement.prototype.scrollIntoView = () => {};

const { act, cleanup, fireEvent, render } = await import("@testing-library/react");
const originalRandom = Math.random;
const originalMatchMedia = window.matchMedia;
let server;
let TechPracticePage;
let LAND_TICKS;
let getTechLandDelay;

before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL("..", import.meta.url)),
    logLevel: "silent",
    server: { middlewareMode: true },
  });
  const module = await server.ssrLoadModule("/src/components/TechPracticePage.jsx");
  TechPracticePage = module.default;
  LAND_TICKS = module.LAND_TICKS;
  getTechLandDelay = module.getTechLandDelay;
});

afterEach(() => {
  cleanup();
  Math.random = originalRandom;
  window.matchMedia = originalMatchMedia;
});

after(async () => {
  await server.close();
  dom.window.close();
});

function renderPage(onStart = () => {}, onBack = () => {}) {
  return render(createElement(TechPracticePage, { onStart, onBack }));
}

test("spin timing uses a quadratic landing curve", () => {
  assert.equal(LAND_TICKS, 8);
  assert.equal(getTechLandDelay(0), 60);
  assert.equal(getTechLandDelay(4), 120);
  assert.equal(getTechLandDelay(8), 300);
});

test("initial load has a real Java prompt, complete hero, and ready Speak actions", () => {
  Math.random = () => 0;
  let backedOut = 0;
  const view = renderPage(() => {}, () => { backedOut += 1; });

  assert.ok(view.getByRole("heading", { name: "What tech topic next?" }));
  assert.ok(view.container.querySelector(".home-hero.hero .home-hero-copy.say"));
  assert.ok(view.container.querySelector(".studio-scene .jelly-scene"));
  assert.ok(view.container.querySelector(".hero-dock.press .scene-roles.ask .goo.dark"));
  assert.equal(view.container.querySelector(".scene-word").textContent, "Tech");
  assert.equal(view.getByRole("combobox", { name: "Track" }).value, "all");
  assert.equal(view.getByRole("combobox", { name: "Level" }).value, "all");
  assert.equal(view.getByRole("button", { name: "Java" }).getAttribute("aria-pressed"), "true");
  assert.equal(view.getByRole("button", { name: "Basics" }).getAttribute("aria-pressed"), "true");
  assert.equal(view.getByRole("button", { name: "Speak" }).disabled, false);
  assert.equal(view.getByRole("button", { name: "Start speaking" }).disabled, false);
  assert.equal(view.container.querySelector("#tech-preview-heading").textContent, "Syntax & Data Types");
  assert.equal(view.container.querySelector(".scene-prompt-title").textContent, "Syntax & Data Types");
  assert.match(view.container.querySelector(".tech-source-badge").textContent, /^Java/);

  fireEvent.change(view.getByRole("combobox", { name: "Track" }), { target: { value: "java" } });
  assert.equal(view.container.querySelector(".scene-word").textContent, "Java");
  fireEvent.change(view.getByRole("combobox", { name: "Track" }), { target: { value: "all" } });
  assert.equal(view.container.querySelector(".scene-word").textContent, "Tech");

  fireEvent.click(view.getByRole("button", { name: "Back to Prompt deck" }));
  assert.equal(backedOut, 1);
});

test("filtered spin lands on the locked track and level and hero Speak starts that entry", async () => {
  Math.random = () => 0;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  let started;
  const view = renderPage((payload) => { started = payload; });

  fireEvent.change(view.getByRole("combobox", { name: "Track" }), { target: { value: "python" } });
  fireEvent.change(view.getByRole("combobox", { name: "Level" }), { target: { value: "advanced" } });
  fireEvent.click(view.getByRole("button", { name: "Spin" }));

  assert.equal(view.getByRole("button", { name: "Picking…" }).disabled, true);
  assert.ok(view.container.querySelector(".scene-prompt-pill.is-picking"));
  assert.equal(view.getByRole("button", { name: "Speak" }).disabled, true);

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 1450));
  });

  assert.equal(view.getByRole("button", { name: "Spin" }).disabled, false);
  assert.ok(view.container.querySelector(".scene-prompt-pill.is-landed"));
  assert.equal(view.getByRole("button", { name: "Python" }).getAttribute("aria-pressed"), "true");
  assert.equal(view.getByRole("button", { name: "Advanced" }).getAttribute("aria-pressed"), "true");
  assert.equal(view.container.querySelector("#tech-preview-heading").textContent, "open() Modes (r/a/w/x/t/b)");
  assert.equal(view.container.querySelector(".scene-prompt-title").textContent, "open() Modes (r/a/w/x/t/b)");
  assert.equal(view.container.querySelector(".scene-word").textContent, "Python");
  assert.equal(view.container.querySelector(".home-hero").dataset.category, "world");

  fireEvent.click(view.getByRole("button", { name: "Speak" }));
  assert.equal(started.topic.id, "tech-python-advanced-file-handling-open-modes");
  assert.equal(started.topic.title, "open() Modes (r/a/w/x/t/b)");
  assert.equal(started.topic.category, "tech");
  assert.equal(started.topic.difficulty, "advanced");
  assert.equal(started.targetSeconds, 120);
  assert.deepEqual(started.techContext, {
    track: "Python",
    levelLabel: "Advanced",
    topicTitle: "File Handling",
    subtopicTitle: "open() Modes (r/a/w/x/t/b)",
    expectedConcepts: ["read and append", "write and exclusive create", "text and binary modes", "file handles"],
  });

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 750));
  });
  assert.equal(view.container.querySelector(".scene-prompt-pill.is-landed"), null);
});

test("manual track, level, topic, and subtopic choices update the hero and start payload", () => {
  Math.random = () => 0;
  let started;
  const view = renderPage((payload) => { started = payload; });

  fireEvent.click(view.getByRole("button", { name: "SQL" }));
  assert.equal(view.container.querySelector(".scene-prompt-title").textContent, "SELECT, DISTINCT & WHERE");
  fireEvent.click(view.getByRole("button", { name: "Intermediate" }));
  assert.equal(view.container.querySelector(".scene-prompt-title").textContent, "INNER JOIN vs LEFT JOIN");
  fireEvent.click(view.getByRole("button", { name: "Grouping & Subqueries" }));
  fireEvent.click(view.getByRole("button", { name: "UNION" }));
  assert.equal(view.container.querySelector(".scene-prompt-title").textContent, "UNION");
  assert.equal(view.container.querySelector("#tech-preview-heading").textContent, "UNION");

  fireEvent.click(view.getByRole("button", { name: "Show key concepts" }));
  assert.ok(view.getByText("compatible columns"));
  fireEvent.click(view.getByRole("button", { name: "3 min" }));
  fireEvent.click(view.getByRole("button", { name: "Start speaking" }));

  assert.equal(started.topic.id, "tech-sql-intermediate-grouping-subqueries-union");
  assert.equal(started.topic.title, "UNION");
  assert.equal(started.targetSeconds, 180);
  assert.equal(started.techContext.track, "SQL");
  assert.equal(started.techContext.levelLabel, "Intermediate");
  assert.equal(started.techContext.topicTitle, "Grouping & Subqueries");
  assert.deepEqual(started.topic.keywords, started.techContext.expectedConcepts);
});

test("reduced motion spins settle immediately on the filtered entry", () => {
  Math.random = () => 0;
  window.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} });
  const view = renderPage();

  fireEvent.change(view.getByRole("combobox", { name: "Track" }), { target: { value: "html-css" } });
  fireEvent.change(view.getByRole("combobox", { name: "Level" }), { target: { value: "advanced" } });
  fireEvent.click(view.getByRole("button", { name: "Spin" }));

  assert.ok(view.getByRole("button", { name: "Spin" }));
  assert.equal(view.queryByRole("button", { name: "Picking…" }), null);
  assert.equal(view.container.querySelector(".scene-prompt-pill.is-picking"), null);
  assert.equal(view.getByRole("button", { name: "HTML & CSS" }).getAttribute("aria-pressed"), "true");
  assert.equal(view.getByRole("button", { name: "Advanced" }).getAttribute("aria-pressed"), "true");
  assert.equal(view.container.querySelector("#tech-preview-heading").textContent, "CSS Positioning");
});

test("unmount cancels the active spin timeout", () => {
  Math.random = () => 0;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  const view = renderPage();
  const realSetTimeout = globalThis.setTimeout;
  const realClearTimeout = globalThis.clearTimeout;
  const pending = new Set();

  try {
    globalThis.setTimeout = (callback, delay, ...args) => {
      const id = realSetTimeout(() => {
        pending.delete(id);
        callback(...args);
      }, delay);
      pending.add(id);
      return id;
    };
    globalThis.clearTimeout = (id) => {
      pending.delete(id);
      return realClearTimeout(id);
    };

    fireEvent.click(view.getByRole("button", { name: "Spin" }));
    const spinTimers = new Set(pending);
    assert.ok(spinTimers.size > 0);
    view.unmount();
    for (const id of spinTimers) assert.equal(pending.has(id), false);
  } finally {
    globalThis.setTimeout = realSetTimeout;
    globalThis.clearTimeout = realClearTimeout;
  }
});
