import { useEffect, useMemo, useRef, useState } from "react";
import GooPill from "./GooPill.jsx";
import JellyScene from "./JellyScene.jsx";
import JigglyText from "./JigglyText.jsx";
import {
  TECH_DURATIONS,
  TECH_LEVELS,
  TECH_TRACKS,
  getRandomTechEntry,
  getTechSubtopicPool,
} from "../data/techTopics.js";
import "./TechPracticePage.css";

export const FAST_TICK_MS = 70;
export const LAND_TICKS = 8;
const LAND_SETTLE_MS = 340;
const LANDED_STATE_MS = 700;

export function getTechLandDelay(tick) {
  const progress = tick / LAND_TICKS;
  return 60 + progress * progress * 240;
}

const TRACK_SCENES = {
  java: { word: "Java", category: "history" },
  python: { word: "Python", category: "world" },
  "javascript-typescript": { word: "JS/TS", category: "society" },
  sql: { word: "SQL", category: "business" },
  "html-css": { word: "HTML", category: "all" },
};
const ALL_TRACKS_SCENE = { word: "Tech", category: "tech" };

function SceneSelectChevron() {
  return (
    <svg className="scene-select-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 6.25L8 10.25L12 6.25" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TechPracticePage({ onBack, onStart }) {
  const allEntries = useMemo(() => getTechSubtopicPool(), []);
  const [selection, setSelection] = useState(() => (
    getRandomTechEntry(getTechSubtopicPool({ trackId: "java" })) ?? allEntries[0]
  ));
  const [spinDisplay, setSpinDisplay] = useState(selection);
  const [spinTrackFilter, setSpinTrackFilter] = useState("all");
  const [spinLevelFilter, setSpinLevelFilter] = useState("all");
  const [spinning, setSpinning] = useState(false);
  const [justLanded, setJustLanded] = useState(false);
  const [targetSeconds, setTargetSeconds] = useState(selection.durationSeconds);
  const [hintsOpen, setHintsOpen] = useState(false);
  const spinTimeoutRef = useRef(null);
  const landedTimeoutRef = useRef(null);
  const spinRunIdRef = useRef(0);

  useEffect(() => () => {
    spinRunIdRef.current += 1;
    clearTimeout(spinTimeoutRef.current);
    clearTimeout(landedTimeoutRef.current);
  }, []);

  const selectedTrack = TECH_TRACKS.find((track) => track.id === selection.trackId) ?? TECH_TRACKS[0];
  const selectedLevel = TECH_LEVELS.find((item) => item.id === selection.level) ?? TECH_LEVELS[0];
  const topics = selectedTrack.levels[selection.level] ?? [];
  const selectedTopic = topics.find((topic) => topic.id === selection.topicId) ?? null;
  const selectedSubtopic = selectedTopic?.subtopics.find((subtopic) => subtopic.id === selection.id) ?? null;

  const selectEntry = (entry) => {
    if (!entry) return;
    clearTimeout(landedTimeoutRef.current);
    setSelection(entry);
    setSpinDisplay(entry);
    setTargetSeconds(entry.durationSeconds);
    setHintsOpen(false);
    setJustLanded(false);
  };

  const chooseTrack = (id) => {
    if (id === selection.trackId) return;
    const next = allEntries.find((entry) => entry.trackId === id && entry.level === selection.level)
      ?? allEntries.find((entry) => entry.trackId === id);
    selectEntry(next);
  };

  const chooseLevel = (id) => {
    if (id === selection.level) return;
    selectEntry(allEntries.find((entry) => entry.trackId === selection.trackId && entry.level === id));
  };

  const chooseTopic = (id) => {
    selectEntry(allEntries.find((entry) => (
      entry.trackId === selection.trackId && entry.level === selection.level && entry.topicId === id
    )));
  };

  const chooseSubtopic = (subtopic) => {
    selectEntry(allEntries.find((entry) => (
      entry.trackId === selection.trackId
      && entry.level === selection.level
      && entry.topicId === selection.topicId
      && entry.id === subtopic.id
    )));
  };

  const pickTopic = async () => {
    if (spinning) return;
    const pool = getTechSubtopicPool({ trackId: spinTrackFilter, level: spinLevelFilter });
    const finalEntry = getRandomTechEntry(pool, selection.entryId);
    if (!finalEntry) return;

    const runId = ++spinRunIdRef.current;
    clearTimeout(spinTimeoutRef.current);
    clearTimeout(landedTimeoutRef.current);
    setSpinning(true);
    setJustLanded(false);

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reducedMotion) {
      selectEntry(finalEntry);
      setSpinning(false);
      return;
    }

    let stillFast = true;
    const fastTick = () => {
      if (!stillFast || spinRunIdRef.current !== runId) return;
      setSpinDisplay(pool[Math.floor(Math.random() * pool.length)]);
      spinTimeoutRef.current = setTimeout(fastTick, FAST_TICK_MS);
    };
    fastTick();

    stillFast = false;
    clearTimeout(spinTimeoutRef.current);

    await new Promise((resolve) => {
      let tick = 0;
      const step = () => {
        if (spinRunIdRef.current !== runId) {
          resolve();
          return;
        }
        if (tick < LAND_TICKS - 1) {
          setSpinDisplay(pool[Math.floor(Math.random() * pool.length)]);
          tick += 1;
          spinTimeoutRef.current = setTimeout(step, getTechLandDelay(tick));
        } else {
          setSpinDisplay(finalEntry);
          spinTimeoutRef.current = setTimeout(resolve, LAND_SETTLE_MS);
        }
      };
      step();
    });

    if (spinRunIdRef.current !== runId) return;
    selectEntry(finalEntry);
    setSpinning(false);
    setJustLanded(true);
    landedTimeoutRef.current = setTimeout(() => {
      if (spinRunIdRef.current === runId) setJustLanded(false);
    }, LANDED_STATE_MS);
  };

  const startPractice = () => {
    if (!selectedTopic || !selectedSubtopic || spinning) return;
    onStart({
      topic: {
        id: selection.entryId,
        title: selectedSubtopic.title,
        prompt: selectedSubtopic.prompt,
        category: "tech",
        difficulty: selection.level,
        keywords: selectedSubtopic.keywords ?? selectedSubtopic.expectedConcepts,
      },
      targetSeconds,
      techContext: {
        track: selection.trackTitle,
        levelLabel: selection.levelLabel,
        topicTitle: selectedTopic.title,
        subtopicTitle: selectedSubtopic.title,
        expectedConcepts: selectedSubtopic.expectedConcepts,
      },
    });
  };

  const heroPrompt = spinning && spinDisplay ? spinDisplay : selection;
  const sceneTrackId = spinning
    ? (spinDisplay?.trackId ?? selection.trackId)
    : spinTrackFilter;
  const scene = TRACK_SCENES[sceneTrackId] ?? ALL_TRACKS_SCENE;
  const spinTrackLabel = spinTrackFilter === "all"
    ? "All tracks"
    : TECH_TRACKS.find((track) => track.id === spinTrackFilter)?.title ?? "All tracks";
  const spinLevelLabel = spinLevelFilter === "all"
    ? "All levels"
    : TECH_LEVELS.find((item) => item.id === spinLevelFilter)?.label ?? "All levels";

  return (
    <main className="tech-practice-page">
      <div className="tech-practice-shell">
        <section className="home-hero hero tech-hero" data-category={scene.category}>
          <button type="button" className="tech-back-button" onClick={onBack}>
            <span aria-hidden="true">←</span> Back to Prompt deck
          </button>

          <div className="home-hero-copy say">
            <p className="home-eyebrow"><span /> TECH PRACTICE STUDIO · RANDOM OR BROWSE</p>
            <h1 className="select-title" aria-label="What tech topic next?">
              <JigglyText text="What tech topic next?" accentStart={10} />
            </h1>
            <p className="select-sub sub">
              Spin a tech prompt or browse below. Explain one focused concept out loud and get technical feedback.
            </p>
          </div>

          <div className="studio-scene">
            <span
              className={`scene-word ${scene.word.length > 6 ? "scene-word-long" : ""} ${spinning ? "is-picking" : ""} ${justLanded ? "is-landed" : ""}`}
              key={`${sceneTrackId}-${spinning ? "picking" : justLanded ? "landed" : "settled"}`}
              aria-hidden="true"
            >
              {scene.word}
            </span>
            <JellyScene category={scene.category} picking={spinning} landed={justLanded} />
          </div>

          <div className="hero-dock press">
            <p className="scene-hint hint">Drag the jelly to stretch it — pull hard to split a piece</p>
            <div className="scene-roles ask" aria-label="Filter random tech spins">
              <GooPill dark most={35} />
              <div className="tech-spin-controls">
                <div className="line">
                  <label htmlFor="tech-spin-track">Track</label>
                  <div className="scene-select-chip">
                    <span className="scene-select-value" aria-hidden="true">{spinTrackLabel}</span>
                    <SceneSelectChevron />
                    <select
                      id="tech-spin-track"
                      value={spinTrackFilter}
                      disabled={spinning}
                      onChange={(event) => setSpinTrackFilter(event.target.value)}
                    >
                      <option value="all">All tracks</option>
                      {TECH_TRACKS.map((track) => <option key={track.id} value={track.id}>{track.title}</option>)}
                    </select>
                  </div>
                </div>
                <div className="line">
                  <label htmlFor="tech-spin-level">Level</label>
                  <div className="scene-select-chip">
                    <span className="scene-select-value" aria-hidden="true">{spinLevelLabel}</span>
                    <SceneSelectChevron />
                    <select
                      id="tech-spin-level"
                      value={spinLevelFilter}
                      disabled={spinning}
                      onChange={(event) => setSpinLevelFilter(event.target.value)}
                    >
                      <option value="all">All levels</option>
                      {TECH_LEVELS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className="scene-actions">
                <button
                  type="button"
                  className={`fat quiet hero-swap-btn ${spinning ? "is-swapping" : ""}`}
                  onClick={pickTopic}
                  disabled={spinning}
                >
                  <span className="swap-icon" aria-hidden="true">↻</span>
                  <span>{spinning ? "Picking…" : "Spin"}</span>
                </button>
                <button type="button" className="fat hero-speak-btn" onClick={startPractice} disabled={!selectedSubtopic || spinning}>
                  <span>Speak</span>
                  <span className="speak-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </div>
            <div className="scene-prompt" aria-live="polite" aria-atomic="true">
              <div className={`scene-prompt-pill ${spinning ? "is-picking" : ""} ${justLanded ? "is-landed" : ""}`}>
                <span className="scene-prompt-dot" aria-hidden="true" />
                <div className="scene-prompt-reel">
                  <span
                    className={`scene-prompt-item ${spinning ? "is-cycling" : "is-settled"}`}
                    key={`${heroPrompt.entryId}-${spinning ? "spin" : "set"}`}
                  >
                    <span className="scene-prompt-badge">{heroPrompt.trackTitle} · {heroPrompt.levelLabel}</span>
                    <span className="scene-prompt-title">{heroPrompt.title}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="tech-curriculum">
          <section className="tech-step" aria-labelledby="tech-track-heading">
            <div className="tech-step-heading">
              <span className="tech-step-number">01</span>
              <div>
                <p className="eyebrow">BROWSE & CUSTOMIZE · CHOOSE YOUR TRACK</p>
                <h2 id="tech-track-heading">What do you want to practice?</h2>
              </div>
            </div>
            <div className="tech-track-grid">
              {TECH_TRACKS.map((track) => (
                <button
                  type="button"
                  key={track.id}
                  className={`tech-track-card ${track.id === selection.trackId ? "is-selected" : ""}`}
                  aria-label={track.title}
                  aria-pressed={track.id === selection.trackId}
                  onClick={() => chooseTrack(track.id)}
                >
                  <span className="tech-track-title">{track.title}</span>
                  <span className="tech-track-description">{track.description}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="tech-step" aria-labelledby="tech-level-heading">
            <div className="tech-step-heading">
              <span className="tech-step-number">02</span>
              <div>
                <p className="eyebrow">CHOOSE YOUR LEVEL</p>
                <h2 id="tech-level-heading">Set the depth.</h2>
              </div>
            </div>
            <div className="tech-level-group" role="group" aria-label="Practice level">
              {TECH_LEVELS.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`tech-level-button ${item.id === selection.level ? "is-selected" : ""}`}
                  aria-pressed={item.id === selection.level}
                  onClick={() => chooseLevel(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          <section className="tech-step" aria-labelledby="tech-topic-heading">
            <div className="tech-step-heading">
              <span className="tech-step-number">03</span>
              <div>
                <p className="eyebrow">PICK A TOPIC</p>
                <h2 id="tech-topic-heading">{selectedTrack.title} · {selectedLevel.label}</h2>
              </div>
            </div>
            <div className="tech-topic-grid">
              {topics.map((topic) => (
                <button
                  type="button"
                  key={topic.id}
                  className={`tech-topic-card ${topic.id === selection.topicId ? "is-selected" : ""}`}
                  aria-label={topic.title}
                  aria-pressed={topic.id === selection.topicId}
                  onClick={() => chooseTopic(topic.id)}
                >
                  <span className="tech-topic-title">{topic.title}</span>
                  <span className="tech-topic-description">{topic.description}</span>
                  <span className="tech-topic-count">{topic.subtopics.length} focused prompts</span>
                </button>
              ))}
            </div>
          </section>

          {selectedTopic && (
            <section className="tech-step" aria-labelledby="tech-subtopic-heading">
              <div className="tech-step-heading">
                <span className="tech-step-number">04</span>
                <div>
                  <p className="eyebrow">PICK A SUBTOPIC</p>
                  <h2 id="tech-subtopic-heading">Choose your explanation.</h2>
                </div>
              </div>
              <div className="tech-subtopic-grid">
                {selectedTopic.subtopics.map((subtopic) => (
                  <button
                    type="button"
                    key={subtopic.id}
                    className={`tech-subtopic-card ${subtopic.id === selection.id ? "is-selected" : ""}`}
                    aria-label={subtopic.title}
                    aria-pressed={subtopic.id === selection.id}
                    onClick={() => chooseSubtopic(subtopic)}
                  >
                    <span>{subtopic.title}</span>
                    <small>{TECH_DURATIONS.find((duration) => duration.seconds === subtopic.durationSeconds)?.label} suggested</small>
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className={`tech-practice-preview ${selectedSubtopic ? "is-ready" : ""}`} aria-labelledby="tech-preview-heading">
            <div className="tech-preview-heading-row">
              <div>
                <p className="eyebrow">YOUR SPEAKING PROMPT</p>
                <h2 id="tech-preview-heading">{selectedSubtopic?.title ?? "Select a subtopic to preview"}</h2>
              </div>
              {selectedSubtopic && (
                <div className="tech-preview-badges">
                  <span className="tech-source-badge">{selectedSubtopic.sourceLabel}</span>
                  <span className="tech-context-badge">{selection.trackTitle} · {selection.levelLabel}</span>
                </div>
              )}
            </div>
            {selectedSubtopic ? (
              <>
                <p className="tech-prompt-copy">{selectedSubtopic.prompt}</p>
                <button
                  type="button"
                  className="tech-hints-toggle"
                  aria-expanded={hintsOpen}
                  aria-controls="tech-key-concepts"
                  onClick={() => setHintsOpen((open) => !open)}
                >
                  {hintsOpen ? "Hide key concepts" : "Show key concepts"} <span aria-hidden="true">{hintsOpen ? "−" : "+"}</span>
                </button>
                {hintsOpen && (
                  <ul id="tech-key-concepts" className="tech-concept-list">
                    {selectedSubtopic.expectedConcepts.map((concept) => <li key={concept}>{concept}</li>)}
                  </ul>
                )}
                <div className="tech-duration-row">
                  <span className="tech-duration-label">Target speaking duration</span>
                  <div className="tech-duration-group" role="group" aria-label="Target speaking duration">
                    {TECH_DURATIONS.map((duration) => (
                      <button
                        type="button"
                        key={duration.seconds}
                        className={duration.seconds === targetSeconds ? "is-selected" : ""}
                        aria-pressed={duration.seconds === targetSeconds}
                        onClick={() => setTargetSeconds(duration.seconds)}
                      >
                        {duration.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <p className="tech-preview-empty">Pick a topic above, then choose one focused subtopic. Your prompt and optional key concepts will appear here.</p>
            )}
            <button type="button" className="tech-start-button" disabled={!selectedSubtopic || spinning} onClick={startPractice}>
              Start speaking <span aria-hidden="true">→</span>
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
