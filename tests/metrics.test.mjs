import test from "node:test";
import assert from "node:assert/strict";
import { TOPICS, CATEGORIES, DIFFICULTIES, getRandomTopic } from "../src/data/topics.js";
import { tokensOf, analyzeSpeech } from "../src/lib/analyzeSpeech.js";
import { analyzeVocabulary } from "../src/lib/analyzeVocabulary.js";
import { analyzeAudio } from "../src/lib/analyzeAudio.js";
import { detectPitch } from "../src/lib/pitch.js";

test("all topic selections preserve both filters, including singleton pools", () => {
  for (const category of CATEGORIES) for (const difficulty of DIFFICULTIES) {
    const matches = TOPICS.filter((topic) =>
      topic.category === category.id && topic.difficulty === difficulty.id);
    for (let i = 0; i < 10; i++) {
      const topic = getRandomTopic(TOPICS, {
        category: category.id, difficulty: difficulty.id, excludeId: matches[0]?.id,
      });
      if (!matches.length) assert.equal(topic, null);
      else {
        assert.equal(topic.category, category.id);
        assert.equal(topic.difficulty, difficulty.id);
      }
    }
  }
  assert.equal(getRandomTopic([]), null);
});

test("contractions share a tokenizer across metrics", () => {
  const text = "I'm learning and don’t know why it's hard";
  assert.equal(tokensOf(text).length, 8);
  assert.equal(analyzeSpeech(text, { durationSeconds: 60 }).wordCount, 8);
  assert.equal(analyzeVocabulary(text).wordCount, 8);
});

test("short speech is not classified as rich vocabulary", () => {
  assert.equal(analyzeVocabulary("hello").diversityLabel, "not enough words to classify");
});

test("context-dependent language is not treated as definite filler", () => {
  const result = analyzeSpeech("I literally walked ten miles. You know the answer. It is a kind of bird.", {
    durationSeconds: 15,
  });
  assert.equal(result.fillerTotal, 0);
  assert.equal(result.possibleFillerTotal, 3);
});

test("suspended sampling is not interpreted as continuous speech", () => {
  const samples = Array.from({ length: 30 }, (_, i) => ({
    t: i / 60, rmsDb: -20, f0: 120,
  }));
  samples.push({ t: 60, rmsDb: -20, f0: 120 });
  assert.equal(analyzeAudio(samples, -60), null);
});

test("pitch handles both ends of the supported speaking range", () => {
  for (const hz of [50, 60, 80, 100, 120, 200, 300, 390, 400, 440, 480, 500]) {
    const buffer = Float32Array.from({ length: 2048 }, (_, i) =>
      0.5 * Math.sin(2 * Math.PI * hz * i / 48000));
    assert.ok(Math.abs(detectPitch(buffer, 48000) - hz) < 2, `pitch ${hz} Hz`);
  }
});
