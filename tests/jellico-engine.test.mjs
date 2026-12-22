import test from "node:test";
import assert from "node:assert/strict";
import { JellicoSceneController } from "../src/lib/jellicoEngine.js";

function controllerShell() {
  return Object.create(JellicoSceneController.prototype);
}

test("labeled split cleans removed bridges and restores core volume", async () => {
  const controller = controllerShell();
  const core = {
    pos: [0, 0, 0],
    at: [0, 0, 0],
    scale: 1,
    part: 0.6,
    off: null,
    isBoot: false,
    squash() {},
  };
  const detached = { off: [1, 0, 0], isBoot: false };
  const bridge = { a: core, b: detached };
  Object.assign(controller, {
    bodies: [core, detached],
    bridges: [bridge],
    splitMode: false,
    splitLabels: [],
    splitSeq: 0,
    destroyed: false,
    tweens: { to(target, values) { Object.assign(target, values); } },
    paint() {},
    layoutHomes() {},
    strand() {},
    become() {},
    emitSplitFrame() {},
  });

  await controller.setSplit(true, ["focus"]);
  assert.equal(controller.bodies.includes(detached), false);
  assert.equal(controller.bridges.length, 0);
  assert.equal(core.part, 1);
});

test("absorbBody ignores a stale split token before starting", async () => {
  const controller = controllerShell();
  const core = {};
  const held = { x: 1 };
  const pull = { grip: 1 };
  const body = { held, pull };
  const bridge = { a: core, b: body };
  Object.assign(controller, {
    bodies: [core, body],
    bridges: [bridge],
    splitSeq: 2,
  });

  await controller.absorbBody(body, 1);
  assert.equal(body.held, held);
  assert.equal(body.pull, pull);
  assert.equal(controller.bodies.length, 2);
  assert.equal(controller.bridges.length, 1);
});

test("absorbBody stops after flight when a newer split supersedes it", async () => {
  const controller = controllerShell();
  let knocks = 0;
  let ripples = 0;
  let shares = 0;
  const core = {
    pos: [0, 0, 0],
    at: [0, 0, 0],
    scale: 1,
    knock() { knocks += 1; },
  };
  const body = {
    pos: [1, 0, 0],
    at: [1, 0, 0],
    vel: [0, 0, 0],
    scale: 0.5,
    part: 1,
    held: null,
    pull: null,
    async fly() { controller.splitSeq = 2; },
  };
  const bridge = { a: core, b: body };
  Object.assign(controller, {
    bodies: [core, body],
    bridges: [bridge],
    splitSeq: 1,
    tweens: { to() {} },
    ripple() { ripples += 1; },
    shareDetached() { shares += 1; },
  });
  Object.defineProperty(controller, "calm", { value: false });

  await controller.absorbBody(body, 1);
  assert.equal(knocks, 0);
  assert.equal(ripples, 0);
  assert.equal(shares, 0);
  assert.equal(controller.bodies.length, 2);
  assert.equal(controller.bridges.length, 1);
});

test("invisible pointer movement does not read canvas coordinates", () => {
  const controller = controllerShell();
  let reads = 0;
  Object.assign(controller, {
    visible: false,
    grab: null,
    ptr: { x: 0.5, y: 0.45 },
    w: 100,
    h: 100,
    canvas: {},
    at() { reads += 1; return [0, 0]; },
  });

  controller.onMove({ pointerId: 1, pointerType: "mouse", target: null });
  assert.equal(reads, 0);
});

test("pausing cancels rendering and resuming schedules one frame", () => {
  const previousRequest = globalThis.requestAnimationFrame;
  const previousCancel = globalThis.cancelAnimationFrame;
  const cancelled = [];
  let scheduled = 0;
  globalThis.requestAnimationFrame = () => { scheduled += 1; return 99; };
  globalThis.cancelAnimationFrame = (id) => cancelled.push(id);

  try {
    const controller = controllerShell();
    Object.assign(controller, { raf: 7, paused: false, visible: true, destroyed: false });
    controller.setPaused(true);
    assert.deepEqual(cancelled, [7]);
    assert.equal(controller.raf, 0);

    controller.setPaused(false);
    assert.equal(scheduled, 1);
    assert.equal(controller.raf, 99);
  } finally {
    globalThis.requestAnimationFrame = previousRequest;
    globalThis.cancelAnimationFrame = previousCancel;
  }
});
