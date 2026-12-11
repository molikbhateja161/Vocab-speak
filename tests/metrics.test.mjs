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

test("topic bank has 120 topics balanced across categories and difficulty levels", () => {
  assert.equal(TOPICS.length, 120);
  assert.equal(new Set(TOPICS.map((topic) => topic.id)).size, 120);
  assert.equal(new Set(TOPICS.map((topic) => topic.title.toLowerCase())).size, 120);
  for (const category of CATEGORIES) {
    assert.equal(TOPICS.filter((topic) => topic.category === category.id).length, 20, category.id);
    for (const difficulty of DIFFICULTIES) {
      const count = TOPICS.filter((topic) =>
        topic.category === category.id && topic.difficulty === difficulty.id).length;
      assert.ok(count >= 6 && count <= 7, `${category.id}/${difficulty.id} has ${count}`);
    }
  }
  for (const difficulty of DIFFICULTIES) {
    assert.equal(TOPICS.filter((topic) => topic.difficulty === difficulty.id).length, 40, difficulty.id);
  }
});

test("every topic has eight unique helper keywords and beginner keywords stay simple", () => {
  const averageLength = (level) => {
    const words = TOPICS.filter((topic) => topic.difficulty === level).flatMap((topic) => topic.keywords);
    return words.reduce((sum, word) => sum + word.length, 0) / words.length;
  };
  for (const topic of TOPICS) {
    assert.ok(topic.title && topic.prompt, topic.id);
    assert.equal(topic.keywords.length, 8, topic.id);
    assert.equal(new Set(topic.keywords).size, 8, topic.id);
    if (topic.difficulty === "beginner") {
      for (const keyword of topic.keywords) {
        const parts = keyword.split(" ");
        assert.ok(parts.length <= 2 && parts.every((part) => part.length <= 12), `${topic.id}: ${keyword}`);
      }
    }
  }
  assert.ok(averageLength("beginner") < averageLength("intermediate"));
  assert.ok(averageLength("intermediate") < averageLength("advanced"));
});
