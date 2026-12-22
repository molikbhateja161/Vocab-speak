import test from "node:test";
import assert from "node:assert/strict";
import * as techData from "../src/data/techTopics.js";

const {
  TECH_DURATIONS,
  TECH_LEVELS,
  TECH_TRACKS,
  getRandomTechEntry,
  getTechSubtopicPool,
} = techData;

const requiredCurriculum = {
  java: {
    beginner: {
      "Java Syntax & Variables": ["Syntax & Data Types", "Type Casting & Operators", "Strings & Math"],
      "Java Methods": ["Methods & Parameters", "Method Overloading", "Scope & Recursion"],
      "Control Flow & Arrays": ["If/Else & Switch", "While & For Loops", "Java Arrays"],
    },
    intermediate: {
      "Java Classes / OOP": [
        "Classes & Objects",
        "Constructors & Modifiers",
        "Encapsulation (Getters & Setters)",
        "Inheritance (extends) & Polymorphism",
        "Abstraction (abstract Classes & interface)",
        "Inner Classes & Enums",
      ],
      "Java Exceptions & Files": ["try...catch...finally & throw", "File Handling (File, FileWriter, Scanner)"],
    },
    advanced: {
      "Java Data Structures": ["ArrayList & LinkedList", "HashMap & HashSet", "Wrapper Classes & Iterators"],
      "Threads & Lambdas": [
        "Thread vs Runnable & Concurrency Problems",
        "Lambda Expressions",
        "Advanced Sorting (Comparable & Comparator)",
      ],
    },
  },
  python: {
    beginner: {
      "Python Foundations": ["Data Types", "Lists & Tuples", "Sets & Dictionaries"],
      "Python Functions": ["Defining Functions (def)", "*args & **kwargs", "Lambda Functions & Scope"],
    },
    intermediate: {
      "Python OOP": ["Classes & __init__()", "self & Object Methods", "Inheritance & super()", "Polymorphism"],
      "Python Modules & Errors": ["Python Modules (import, from, dir())", "try...except...else...finally"],
    },
    advanced: {
      "File Handling": ["open() Modes (r/a/w/x/t/b)", "Reading, Writing & Deleting Files (os.remove)"],
      "Python Internals & Tooling": ["Iterators & Generators", "JSON & PIP Package Workflows"],
    },
  },
  "javascript-typescript": {
    beginner: {
      "JS Basics": ["Variables (let, const, var) & Data Types", "JS Functions & Arrow Syntax", "JS Objects & Arrays"],
      "TS Core Types": ["Simple Types & Inference", "Arrays, Tuples & Enums"],
    },
    intermediate: {
      "JS DOM & Web APIs": [
        "DOM Methods & Event Listeners",
        "JSON Parse/Stringify & Fetch API",
        "Web Storage & Timing (setTimeout/setInterval)",
      ],
      "TS Interfaces & Classes": ["Interfaces & Type Aliases", "Union Types & Casting", "TS Classes & Access Modifiers"],
    },
    advanced: {
      "JS Execution & Async": ["Scope & Closures (call/apply/bind)", "Callbacks, Promises & async/await"],
      "TS Generics & Safety": ["TS Generics (Functions, Classes, Interfaces)", "Type Guards & Null Handling"],
    },
  },
  sql: {
    beginner: {
      "SQL Statements": ["SELECT, DISTINCT & WHERE", "ORDER BY & Logical Operators", "INSERT INTO, UPDATE & DELETE"],
      "Filtering & Aggregations": ["MIN/MAX/COUNT/SUM/AVG", "LIKE, Wildcards, IN & BETWEEN"],
    },
    intermediate: {
      "SQL Joins": ["INNER JOIN vs LEFT JOIN", "RIGHT JOIN, FULL JOIN & SELF JOIN"],
      "Grouping & Subqueries": ["GROUP BY & HAVING", "UNION", "EXISTS, ANY/ALL & CASE"],
    },
    advanced: {
      "Constraints & Schema": ["PRIMARY KEY, FOREIGN KEY, UNIQUE & CHECK", "Views & CREATE INDEX"],
      "Procedures & Integrity": ["Stored Procedures & Parameters", "Normalization & Transaction Safety"],
    },
  },
  "html-css": {
    beginner: {
      "HTML Semantics & Forms": ["HTML Semantic Elements", "HTML Forms & Input Types"],
      "CSS Foundations": ["CSS Box Model & Selectors", "Colors, Units & Typography"],
    },
    intermediate: {
      "CSS Layout Systems": ["CSS Flexbox Layout", "CSS Grid Layout"],
      "Responsive Design": ["Responsive Design & Media Queries", "Fluid Layouts & Responsive Images"],
    },
    advanced: {
      "CSS Positioning & Stacking": ["CSS Positioning", "Stacking & z-index"],
      "CSS Variables & Accessibility": ["CSS Variables & Specificity", "Web Accessibility (ARIA & Keyboard Navigation)"],
    },
  },
  react: {
    beginner: {
      "JSX & Components": ["JSX & Rendering Elements", "Functional Components & Composition"],
      "Props, Events & Conditionals": ["Props & One-Way Data Flow", "Events, Lists & Conditional Rendering"],
    },
    intermediate: {
      "State & Controlled Forms": ["useState & State Updates", "Controlled Forms & Inputs"],
      "Effects & Client Routing": ["useEffect & Dependency Arrays", "Client-Side Routing & Links"],
    },
    advanced: {
      "Context, Refs & Reducers": ["useContext & Avoiding Prop Drilling", "useReducer & useRef"],
      "Performance & Custom Hooks": ["React.memo, useMemo & useCallback", "Custom Hooks"],
    },
  },
  aiml: {
    beginner: {
      "AI & ML Foundations": ["Supervised vs Unsupervised Learning", "Data Types, Mean, Median & Variance"],
      "Train/Test Split & Evaluation": ["Train/Test Split & Overfitting", "Confusion Matrix & Classification Metrics"],
    },
    intermediate: {
      "Regression & Prediction": ["Linear Regression & Best-Fit Line", "Multiple & Polynomial Regression"],
      "Classification & Decision Trees": ["Logistic Regression & Odds", "Decision Trees & Information Gain"],
    },
    advanced: {
      "Clustering & Ensemble Methods": ["K-Means & Hierarchical Clustering", "Bagging, Random Forests & Boosting"],
      "Neural Networks & Deep Learning": ["Perceptrons, Weights & Activation Functions", "Loss Functions, Gradient Descent & Backpropagation"],
    },
  },
};

test("tech curriculum has seven ordered tracks and valid practice content", () => {
  assert.deepEqual(TECH_TRACKS.map((track) => track.id), Object.keys(requiredCurriculum));
  assert.deepEqual(TECH_TRACKS.map((track) => track.title), [
    "Java",
    "Python",
    "JavaScript & TypeScript",
    "SQL",
    "HTML & CSS",
    "React",
    "AI & ML",
  ]);
  assert.deepEqual(TECH_LEVELS.map((level) => level.id), ["beginner", "intermediate", "advanced"]);
  assert.deepEqual(TECH_LEVELS.map((level) => level.label), ["Basics", "Intermediate", "Advanced"]);
  assert.deepEqual(TECH_DURATIONS.map((duration) => duration.seconds), [90, 120, 180]);

  for (const track of TECH_TRACKS) {
    assert.ok(track.description.length > 0, `${track.title} needs a description`);
    for (const level of TECH_LEVELS) {
      const topics = track.levels[level.id];
      assert.ok(Array.isArray(topics) && topics.length >= 2, `${track.title} ${level.id} needs multiple topics`);
      assert.equal(new Set(topics.map((topic) => topic.id)).size, topics.length);
      for (const topic of topics) {
        assert.ok(topic.title && topic.description, `${track.title} topic needs title and description`);
        assert.ok(Array.isArray(topic.subtopics) && topic.subtopics.length >= 2, `${topic.title} needs multiple subtopics`);
        assert.equal(new Set(topic.subtopics.map((subtopic) => subtopic.id)).size, topic.subtopics.length);
        for (const subtopic of topic.subtopics) {
          assert.ok(subtopic.id && subtopic.title, `${topic.title} subtopic needs id and title`);
          assert.ok(subtopic.prompt.trim().length >= 30, `${subtopic.title} needs a focused speaking prompt`);
          assert.ok(TECH_DURATIONS.some((duration) => duration.seconds === subtopic.durationSeconds));
          assert.ok(Array.isArray(subtopic.expectedConcepts) && subtopic.expectedConcepts.length >= 2);
          assert.ok(subtopic.expectedConcepts.every((concept) => typeof concept === "string" && concept.trim()));
          assert.ok(typeof subtopic.sourceLabel === "string" && subtopic.sourceLabel.trim().length > 0);
          assert.doesNotMatch(subtopic.sourceLabel, /w3school/i);
          assert.equal(subtopic.referenceUrl, undefined);
        }
      }
    }
  }
});

test("every required topic and subtopic occurs at its specified level", () => {
  for (const track of TECH_TRACKS) {
    for (const [level, requiredTopics] of Object.entries(requiredCurriculum[track.id])) {
      assert.deepEqual(
        track.levels[level].map((topic) => topic.title),
        Object.keys(requiredTopics),
        `${track.title} ${level} topics`
      );
      for (const [topicTitle, requiredSubtopics] of Object.entries(requiredTopics)) {
        const topic = track.levels[level].find((item) => item.title === topicTitle);
        assert.ok(topic, `Missing ${track.title} ${level} topic ${topicTitle}`);
        assert.deepEqual(topic.subtopics.map((subtopic) => subtopic.title), requiredSubtopics);
      }
    }
  }
});

test("subtopic pool filters by track and level while preserving selection context", () => {
  const all = getTechSubtopicPool();
  const expectedSize = Object.values(requiredCurriculum).reduce((trackTotal, levels) => (
    trackTotal + Object.values(levels).reduce((levelTotal, topics) => (
      levelTotal + Object.values(topics).reduce((topicTotal, subtopics) => topicTotal + subtopics.length, 0)
    ), 0)
  ), 0);
  assert.equal(all.length, expectedSize);
  assert.equal(new Set(all.map((entry) => entry.entryId)).size, expectedSize);

  const javaAdvanced = getTechSubtopicPool({ trackId: "java", level: "advanced" });
  assert.equal(javaAdvanced.length, 6);
  assert.ok(javaAdvanced.every((entry) => (
    entry.trackId === "java"
    && entry.trackTitle === "Java"
    && entry.level === "advanced"
    && entry.levelLabel === "Advanced"
    && entry.topicId
    && entry.topicTitle
    && entry.sourceLabel
  )));

  const jsBasics = getTechSubtopicPool({ trackId: "javascript-typescript", level: "beginner" });
  assert.equal(jsBasics.length, 5);
  assert.ok(jsBasics.every((entry) => entry.trackId === "javascript-typescript" && entry.level === "beginner"));
  assert.deepEqual(getTechSubtopicPool({ trackId: "missing" }), []);
  assert.deepEqual(getTechSubtopicPool({ level: "missing" }), []);
});

test("random selection excludes the active entry and handles empty or singleton pools", () => {
  const pool = [{ entryId: "first" }, { entryId: "second" }];
  for (let attempt = 0; attempt < 20; attempt += 1) {
    assert.equal(getRandomTechEntry(pool, "first").entryId, "second");
  }
  assert.equal(getRandomTechEntry([{ entryId: "only" }], "only").entryId, "only");
  assert.equal(getRandomTechEntry([], "anything"), null);
});
