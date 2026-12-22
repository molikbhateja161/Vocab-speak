import { BASE_CAST, FLAVOURS, CATEGORY_PRESETS, SDF_HALF, SLAB_P, SLAB_Z, getCast, sampleVolume, slabDistance } from "./jellicoShapes.js";
import { jellySound } from "./jellicoSound.js";

const TEX_SLOTS = [4, 4, 2]; // 32 slots in 4x4x2 3D texture
const CAM_Z = 7.4;
const FOV_Y = 0.3153;
const WALL_Z = 3.3;
const LIGHT_DIR = (() => {
  const v = [-0.46, 0.8, -0.34];
  const len = Math.hypot(...v);
  return v.map((n) => n / len);
})();
const DROP_RADII = [0.085, 0.05, 0.065, 0.036, 0.045];
const SW_RENDERER_RE = /swiftshader|llvmpipe|softpipe|software|basic render|warp/i;

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add3 = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len3 = (a) => Math.hypot(a[0], a[1], a[2]);
const norm3 = (a) => {
  const l = len3(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const rot2 = (v, a, s = 1) => [
  (v[0] * Math.cos(a) - v[1] * Math.sin(a)) * s,
  (v[0] * Math.sin(a) + v[1] * Math.cos(a)) * s,
  v[2] * s,
];

export function hexToLinear(hex) {
  const clean = (hex || "#fff4f5").trim();
  if (!clean.startsWith("#") || (clean.length !== 7 && clean.length !== 4)) return [0.98, 0.88, 0.9];
  const full = clean.length === 4 ? `#${clean[1]}${clean[1]}${clean[2]}${clean[2]}${clean[3]}${clean[3]}` : clean;
  return [1, 3, 5].map((i) => (parseInt(full.slice(i, i + 2), 16) / 255) ** 2.2);
}

const absorbFromTrans = (c) => -Math.log(Math.max(c, 0.01)) / 1.25;

// Lightweight tween helper replacing GSAP for smooth elastic/power animations
const EASES = {
  linear: (t) => t,
  "power2.in": (t) => t * t,
  "power2.out": (t) => 1 - (1 - t) * (1 - t),
  "power2.inOut": (t) => (t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2),
  "power1.in": (t) => t * t,
  "sine.inOut": (t) => -(Math.cos(Math.PI * t) - 1) / 2,
  "back.out": (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
  },
  "elastic.out": (t) => {
    if (t === 0 || t === 1) return t;
    return 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
  },
};

class TweenRunner {
  active = new Set();
  to(target, props, { duration = 0.4, delay = 0, ease = "power2.out", onComplete } = {}) {
    const easeFn = EASES[ease] || EASES["power2.out"];
    const keys = Object.keys(props);
    const startVals = {};
    for (const k of keys) startVals[k] = target[k];
    const item = {
      target,
      keys,
      startVals,
      endVals: props,
      duration: Math.max(duration, 0.001),
      elapsed: -delay,
      easeFn,
      onComplete,
      killed: false,
    };
    this.active.add(item);
    return () => {
      item.killed = true;
      this.active.delete(item);
    };
  }
  step(dt) {
    for (const item of [...this.active]) {
      if (item.killed) continue;
      item.elapsed += dt;
      if (item.elapsed < 0) continue;
      const t = Math.min(1, item.elapsed / item.duration);
      const e = item.easeFn(t);
      for (const k of item.keys) {
        item.target[k] = item.startVals[k] + (item.endVals[k] - item.startVals[k]) * e;
      }
      if (t >= 1) {
        this.active.delete(item);
        item.onComplete?.();
      }
    }
  }
  clear() {
    for (const item of this.active) item.killed = true;
    this.active.clear();
  }
}

class Spring1D {
  constructor(x = 0, hz = 2.2, zeta = 0.28) {
    this.x = x;
    this.hz = hz;
    this.zeta = zeta;
    this.v = 0;
    this.to = 0;
  }
  step(dt) {
    const w = this.hz * 6.283;
    this.v += (w * w * (this.to - this.x) - 2 * this.zeta * w * this.v) * dt;
    this.x += this.v * dt;
  }
}

class JellyBody {
  constructor(id, cast) {
    this.id = id;
    this.from = cast;
    this.to = cast;
    this.fromSlot = -1;
    this.toSlot = -1;
    this.morph = 1;
    this.round = 0;
    this.twirl = 0;
    this.wave = 0;
    this.pos = [0, 0, 0];
    this.vel = [0, 0, 0];
    this.home = [0, 0, 0];
    this.size = 1;
    this.part = 1;
    this.held = null;
    this.pull = null;
    this.path = null;
    this.off = null;
    this.yaw = new Spring1D(0, 1.6, 0.35);
    this.pitch = new Spring1D(0, 2, 0.3);
    this.roll = new Spring1D(0, 2.1, 0.22);
    this.spin = 0;
    this.look = [0, 0];
    this.lookTo = [0, 0];
    this.blink = 0;
    this.happy = 0;
    this.open = 1;
    this.blinkIn = 1 + Math.random() * 3;
    this.work = "hop";
    this.busy = 0;
    this.fizz = 0;
    this.flavour = "strawberry";
    this.clear = [...FLAVOURS.strawberry.clear];
    this.sca = [...FLAVOURS.strawberry.lit];
    this.goo = 0.001;
    this.glow = 0;
    this.a = new Float32Array(9);
    this.av = new Float32Array(9);
    this.q = new Float32Array(18);
    this.qv = new Float32Array(18);
    this.bub = new Float32Array(32);
    this.bubAge = new Float32Array(8);
    this.phase = Math.random() * 6;
    this.t = 0;
    this.m = new Float32Array(9);
    this.mi = new Float32Array(9);
    this.rot = new Float32Array(9);
    this.at = [0, 0, 0];
    this.reach = 1;
    this.tight = 1;
    for (let i = 0; i < 8; i++) this.newBubble(i, true);
    this.settle();
  }
  get base() {
    return this.from.base + (this.to.base - this.from.base) * clamp(this.morph);
  }
  get scale() {
    return Math.max(this.size * this.part, 0.001);
  }
  knock(pt, dir, strength = 1) {
    const { av, qv } = this;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) av[r * 3 + c] += dir[r] * pt[c] * 1.5 * strength;
      const f = dir[r] * 1.3 * strength;
      const base = r * 6;
      qv[base] += f * (pt[0] * pt[0] - 0.2);
      qv[base + 1] += f * (pt[1] * pt[1] - 0.2);
      qv[base + 2] += f * (pt[2] * pt[2] - 0.2);
      qv[base + 3] += f * pt[0] * pt[1];
      qv[base + 4] += f * pt[1] * pt[2];
      qv[base + 5] += f * pt[2] * pt[0];
    }
  }
  squash(amount) {
    this.av[4] -= amount;
    this.av[0] += amount * 0.5;
    this.av[8] += amount * 0.5;
    this.qv[7] -= amount * 0.25;
  }
  shiver(amount) {
    const s = amount * 0.5;
    for (let i = 0; i < 9; i++) this.av[i] += (Math.random() - 0.5) * s;
    for (let i = 0; i < 18; i++) this.qv[i] += (Math.random() - 0.5) * s * 0.8;
  }
  fly(end, atFn) {
    return new Promise((resolve) => {
      this.held = null;
      this.path?.done?.();
      this.path = { at: atFn, end, t: 0, done: resolve };
    });
  }
  step(dt, springScale, calm) {
    this.t += dt;
    const { a, av, q, qv, pos, vel } = this;
    const sc = this.scale;
    const w = ((2 + 2.2 * springScale) / Math.max(sc, 0.2) ** 0.45) * 6.283;
    const damp = calm ? 0.45 : 0.15 + 0.08 * springScale;
    const oldVel = [vel[0], vel[1], vel[2]];
    if (this.path) {
      this.path.t += dt;
      const p = this.path.at(Math.min(this.path.t, this.path.end));
      for (let i = 0; i < 3; i++) {
        vel[i] = (p[i] - pos[i]) / dt;
        pos[i] = p[i];
      }
      if (this.path.t >= this.path.end) {
        const done = this.path.done;
        this.path = null;
        done?.();
      }
    } else {
      const tt = this.t + this.phase;
      const amp = calm || this.held ? 0 : sc;
      const target = this.held ?? this.home;
      const k = this.held ? 320 : 64;
      const c = this.held ? 30 : 10.5;
      const bob = [0.024 * Math.sin(tt * 0.83), 0.05 * Math.sin(tt * 1.35) + 0.018 * Math.sin(tt * 2.3), 0];
      for (let i = 0; i < 3; i++) {
        let f = (target[i] + bob[i] * amp - pos[i]) * k - vel[i] * c;
        if (this.pull) f += (this.pull.to[i] - this.pull.at[i]) * this.pull.grip * 14;
        vel[i] += f * dt;
        pos[i] += vel[i] * dt;
      }
    }

    const speed = Math.hypot(...vel);
    const dragK = Math.min(speed * 0.05, 0.42) * 144 * dt;
    for (let r = 0; r < 3; r++) {
      const acc = clamp((vel[r] - oldVel[r]) / dt, -60, 60) * 0.95 * dt;
      for (let c = 0; c < 3; c++) {
        if (c !== r) qv[r * 6 + c] -= acc;
        if (speed > 0.1) av[r * 3 + c] += ((vel[r] * vel[c]) / (speed * speed) - (r === c ? 1 / 3 : 0)) * dragK;
      }
    }

    if (this.pull) {
      const delta = sub3(this.pull.to, this.pull.at);
      const localPt = this.toRound(this.pull.at);
      const gain = (w * w * 0.5 * this.pull.grip * dt) / sc;
      const dist = len3(delta);
      const cap = dist > 1.1 * sc ? (1.1 * sc) / dist : 1;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) av[r * 3 + c] += delta[r] * cap * localPt[c] * gain;
        qv[r * 6 + 1] += delta[r] * cap * localPt[1] * localPt[1] * gain * 0.4;
      }
    }

    const breath = calm ? 0 : 0.014 * Math.sin(this.t * 1.9);
    const dragA = 2 * damp * w * (this.pull ? 4 : 1);
    for (let i = 0; i < 9; i++) {
      const goal = i === 4 ? breath : i === 0 || i === 8 ? -breath * 0.5 : 0;
      av[i] += (w * w * (goal - a[i]) - dragA * av[i]) * dt;
    }

    const wq = w * 1.5;
    const dragQ = 2 * damp * 1.3 * wq * (this.pull ? 3 : 1);
    for (let i = 0; i < 18; i++) {
      qv[i] += (-wq * wq * q[i] - dragQ * qv[i]) * dt;
      q[i] += qv[i] * dt;
      if (Math.abs(q[i]) > 0.24) {
        q[i] = Math.sign(q[i]) * 0.24;
        qv[i] *= -0.2;
      }
    }

    const trV = (av[0] + av[4] + av[8]) * 0.2;
    av[0] -= trV;
    av[4] -= trV;
    av[8] -= trV;
    for (let i = 0; i < 9; i++) {
      a[i] += av[i] * dt;
      const lim = i % 4 === 0 ? (a[i] < 0 ? 0.5 : 0.7) : 0.62;
      if (Math.abs(a[i]) > lim) {
        a[i] = Math.sign(a[i]) * lim;
        av[i] *= -0.25;
      }
    }
    const trA = (a[0] + a[4] + a[8]) * 0.12;
    a[0] -= trA;
    a[4] -= trA;
    a[8] -= trA;
    this.animateOrientation(dt, calm);
  }
  animateOrientation(dt, calm) {
    const tt = this.t + this.phase;
    const busy = calm ? 0 : this.busy;
    const idle = calm ? 0 : 1 - busy;
    let yaw = -0.24 + this.look[0] * 0.24 + Math.sin(tt * 0.7) * 0.26 * idle;
    let pitch = -this.look[1] * 0.1 + Math.sin(tt * 0.91 + 1) * 0.07 * idle;
    let roll = Math.sin(tt * 0.77) * 0.07 * idle;
    roll -= clamp(this.vel[0] * 0.055, -0.4, 0.4);
    pitch += clamp(this.vel[1] * 0.03, -0.25, 0.25);

    if (busy > 0) {
      if (this.work === "scan") {
        yaw += Math.sin(tt * 1.7) * 0.5 * busy;
        roll += Math.sin(tt * 1.7 + 0.6) * 0.2 * busy;
      } else if (this.work === "spin") {
        this.spin += dt * 1.5 * busy;
      } else if (this.work === "rock") {
        roll += Math.sin(tt * 3) * 0.17 * busy;
        yaw += Math.sin(tt * 1.5) * 0.2 * busy;
      } else if (this.work === "pump") {
        if (Math.sin(tt * 5.4) > 0.995) this.squash(1.5 * busy);
      } else {
        roll += Math.sin(tt * 2.7) * 0.09 * busy;
      }
    }
    this.yaw.to = yaw;
    this.pitch.to = pitch;
    this.roll.to = roll;
    this.yaw.step(dt);
    this.pitch.step(dt);
    this.roll.step(dt);

    if (busy <= 0 && this.spin) {
      const targetSpin = Math.round(this.spin / 6.283) * 6.283;
      this.spin += (targetSpin - this.spin) * Math.min(1, dt * 5);
      if (Math.abs(targetSpin - this.spin) < 0.002) this.spin = 0;
    }
    for (const i of [0, 1]) this.look[i] += (this.lookTo[i] - this.look[i]) * Math.min(1, dt * 7);
    this.blinkIn -= dt;
    if (this.blinkIn < 0) {
      this.blink = Math.min(1, this.blink + dt * 12);
      if (this.blinkIn < -0.12) this.blinkIn = Math.random() < 0.2 ? 0.16 : 2 + Math.random() * 4;
    } else {
      this.blink = Math.max(0, this.blink - dt * 9);
    }
  }
  newBubble(idx, init = false) {
    const cast = this.morph > 0.5 ? this.to : this.from;
    for (let tries = 0; tries < 8; tries++) {
      const x = (Math.random() * 2 - 1) * 0.8;
      const y = init ? (Math.random() * 2 - 1) * 0.8 : cast.base + 0.15 + Math.random() * 0.4;
      const z = (Math.random() * 2 - 1) * 0.4;
      const d = cast.vol ? sampleVolume(cast.vol, x, y, z) : slabDistance(x, y, z, 0);
      if (d < -0.14) {
        this.bub.set([x, y, z, 0.012 + Math.random() ** 3 * 0.034], idx * 4);
        this.bubAge[idx] = init ? 1 : 0;
        return;
      }
    }
    this.bub[idx * 4 + 3] = 0;
    this.bubAge[idx] = 0;
  }
  bubbles(dt) {
    const cast = this.morph > 0.5 ? this.to : this.from;
    for (let i = 0; i < 8; i++) {
      const base = i * 4;
      this.bubAge[i] = Math.min(1, this.bubAge[i] + dt * 3);
      if (this.fizz > 0.01) {
        this.bub[base + 1] += dt * this.fizz * (0.5 + 9 * this.bub[base + 3]);
        this.bub[base] += Math.sin(this.t * 6 + i) * dt * 0.05 * this.fizz;
      }
      const d = cast.vol
        ? sampleVolume(cast.vol, this.bub[base], this.bub[base + 1], this.bub[base + 2])
        : slabDistance(this.bub[base], this.bub[base + 1], this.bub[base + 2], 0);
      if ((d > -0.07 || this.bub[base + 3] === 0) && (this.fizz > 0.01 || Math.random() < dt)) {
        this.newBubble(i);
      }
    }
  }
  bubbleSize(i) {
    return this.bub[i * 4 + 3] * this.bubAge[i] * (1 - 0.9 * this.round);
  }
  settle() {
    const { a, m, mi, rot, q } = this;
    const sc = this.scale;
    for (let i = 0; i < 9; i++) m[i] = a[i] + (i % 4 === 0 ? 1 : 0);
    let det = m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]);
    det = Math.max(det, 0.2);
    const invDet = 1 / Math.cbrt(det);
    for (let i = 0; i < 9; i++) m[i] *= invDet;
    mi[0] = m[4] * m[8] - m[5] * m[7];
    mi[1] = m[2] * m[7] - m[1] * m[8];
    mi[2] = m[1] * m[5] - m[2] * m[4];
    mi[3] = m[5] * m[6] - m[3] * m[8];
    mi[4] = m[0] * m[8] - m[2] * m[6];
    mi[5] = m[2] * m[3] - m[0] * m[5];
    mi[6] = m[3] * m[7] - m[4] * m[6];
    mi[7] = m[1] * m[6] - m[0] * m[7];
    mi[8] = m[0] * m[4] - m[1] * m[3];

    const c = this.yaw.x + this.spin + this.twirl;
    const l = this.pitch.x;
    const u = this.roll.x;
    const cc = Math.cos(c), sc2 = Math.sin(c);
    const cl = Math.cos(l), sl = Math.sin(l);
    const cu = Math.cos(u), su = Math.sin(u);
    rot.set([
      cu * cc - su * sl * sc2, -su * cl, cu * sc2 + su * sl * cc,
      su * cc + cu * sl * sc2, cu * cl, su * sc2 - cu * sl * cc,
      -cl * sc2, sl, cl * cc,
    ]);
    this.at = [this.pos[0], this.pos[1], this.pos[2]];

    let v = [0.5, 0.7, 0.5];
    let normMax = 1;
    for (let it = 0; it < 5; it++) {
      const mv = [mi[0] * v[0] + mi[1] * v[1] + mi[2] * v[2], mi[3] * v[0] + mi[4] * v[1] + mi[5] * v[2], mi[6] * v[0] + mi[7] * v[1] + mi[8] * v[2]];
      const mt = [mi[0] * mv[0] + mi[3] * mv[1] + mi[6] * mv[2], mi[1] * mv[0] + mi[4] * mv[1] + mi[7] * mv[2], mi[2] * mv[0] + mi[5] * mv[1] + mi[8] * mv[2]];
      const ln = Math.hypot(...mt) || 1;
      normMax = Math.sqrt(ln);
      v = [mt[0] / ln, mt[1] / ln, mt[2] / ln];
    }
    let qSum = 0;
    for (let i = 0; i < 18; i++) qSum += q[i] * q[i];
    qSum = Math.sqrt(qSum);
    this.tight = (sc / normMax) * Math.max(0.45, 1 - 0.9 * qSum);
    let aSum = 0;
    for (let i = 0; i < 9; i++) aSum += a[i] * a[i];
    this.reach = sc * ((this.from.vol || this.to.vol ? 1.46 : 1.08) + Math.sqrt(aSum) + qSum * 0.9);
  }
  bend(p) {
    const { m, q } = this;
    const r = Math.max(1, Math.hypot(...p) / SDF_HALF);
    const x = p[0] / r, y = p[1] / r, z = p[2] / r;
    const out = [0, 0, 0];
    for (let i = 0; i < 3; i++) {
      const b = i * 6;
      out[i] =
        m[i * 3] * p[0] + m[i * 3 + 1] * p[1] + m[i * 3 + 2] * p[2] +
        q[b] * x * x + q[b + 1] * y * y + q[b + 2] * z * z + q[b + 3] * x * y + q[b + 4] * y * z + q[b + 5] * z * x;
    }
    return out;
  }
  toRound(p) {
    const { mi, q, at } = this;
    const sc = this.scale;
    const px = (p[0] - at[0]) / sc, py = (p[1] - at[1]) / sc, pz = (p[2] - at[2]) / sc;
    const c = [mi[0] * px + mi[1] * py + mi[2] * pz, mi[3] * px + mi[4] * py + mi[5] * pz, mi[6] * px + mi[7] * py + mi[8] * pz];
    const r = Math.max(1, Math.hypot(...c) / SDF_HALF);
    const x = c[0] / r, y = c[1] / r, z = c[2] / r;
    const d = [0, 0, 0];
    for (let i = 0; i < 3; i++) {
      const b = i * 6;
      d[i] = q[b] * x * x + q[b + 1] * y * y + q[b + 2] * z * z + q[b + 3] * x * y + q[b + 4] * y * z + q[b + 5] * z * x;
    }
    return [
      c[0] - (mi[0] * d[0] + mi[1] * d[1] + mi[2] * d[2]),
      c[1] - (mi[3] * d[0] + mi[4] * d[1] + mi[5] * d[2]),
      c[2] - (mi[6] * d[0] + mi[7] * d[1] + mi[8] * d[2]),
    ];
  }
  toCast(p) {
    const r = this.rot;
    return [r[0] * p[0] + r[3] * p[1] + r[6] * p[2], r[1] * p[0] + r[4] * p[1] + r[7] * p[2], r[2] * p[0] + r[5] * p[1] + r[8] * p[2]];
  }
  fromCast(p) {
    const r = this.rot;
    return [r[0] * p[0] + r[1] * p[1] + r[2] * p[2], r[3] * p[0] + r[4] * p[1] + r[5] * p[2], r[6] * p[0] + r[7] * p[1] + r[8] * p[2]];
  }
  toWorld(p) {
    const b = this.bend(this.fromCast(p));
    return add3(this.at, b, this.scale);
  }
  distance(p) {
    const x = this.toCast(this.toRound(p));
    const evalCast = (c) => (c.vol ? sampleVolume(c.vol, x[0], x[1], x[2]) : slabDistance(x[0], x[1], x[2], this.wave));
    const m = this.morph;
    return (m <= 0 ? evalCast(this.from) : m >= 1 ? evalCast(this.to) : evalCast(this.from) * (1 - m) + evalCast(this.to) * m) * this.tight;
  }
  eyes() {
    const t = clamp(this.morph);
    const s = t * t * (3 - 2 * t);
    const lx = this.look[0] * 0.05;
    const ly = this.look[1] * 0.05;
    const interp = (i) => {
      const a = this.from.eyes[i];
      const b = this.to.eyes[i];
      return this.fromCast([a[0] + (b[0] - a[0]) * s + lx, a[1] + (b[1] - a[1]) * s + ly, a[2] + (b[2] - a[2]) * s]);
    };
    return {
      at: [interp(0), interp(1)],
      r: (this.from.eyeR + (this.to.eyeR - this.from.eyeR) * s) * this.open,
    };
  }
}

const VERT_SRC = `#version 300 es
layout(location=0) in vec2 p;
out vec2 vN;
void main() { vN = p; gl_Position = vec4(p, 0., 1.); }`;

const FRAG_SRC = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler3D;
in vec2 vN;
out vec4 o;

layout(std140) uniform Jelly { vec4 J[234]; };
#define B(i,k) J[(i)*18+(k)]
#define BOUND(i) B(i,12)
#define SIG(i) B(i,13)
#define SCA(i) B(i,14)
#define BUB(i,k) J[162+(i)*8+(k)]

uniform int uN, uBN, uRN;
uniform vec4 uBr[42];
uniform vec4 uTouch;
uniform vec4 uRip[4];
uniform float uRipA[4];
uniform sampler3D uVol;
uniform vec3 uL;
uniform float uWave;
uniform vec3 uEye, uRt, uUp, uFw;
uniform vec4 uLens;
uniform float uPix;
uniform vec3 uMilk;
uniform float uDark;

int gM, gB; vec2 gR;
int gWho; float gLo;
bool gDye; vec3 gSig, gSca; float gW;

float smin(float a, float b, float k) {
  k = max(k, 1e-3);
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h * h * k * .25;
}

float slab(vec3 x) {
  float r = length(x.xy);
  float a = r > 1e-4 ? atan(x.y, x.x) : 0.;
  float w = 1. + smoothstep(.1, .8, r) * (.011 * sin(3. * a + uWave) + .003 * sin(5. * a - uWave * .8 + 1.3) + .013 * sin(2. * a - uWave * .5));
  float u = max(r / w, 1e-3);
  float v = max(abs(x.z) / ${SLAB_Z}, 1e-3);
  float k = pow(pow(u, ${SLAB_P}) + pow(v, ${SLAB_P}), 1. / ${SLAB_P});
  float g = pow(k, 1. - ${SLAB_P}) * length(vec2(pow(u, ${SLAB_P} - 1.) / w, pow(v, ${SLAB_P} - 1.) / ${SLAB_Z}));
  float s = 1. / g;
  return (k - 1.) * (k < 1. ? mix(s, min(s, .56), smoothstep(.1, .3, 1. - k)) : s * .95);
}

float mould(float slot, vec3 x) {
  vec3 c = clamp(x, vec3(-${SDF_HALF}), vec3(${SDF_HALF}));
  int s = int(slot + .5);
  vec3 u = ((c / ${SDF_HALF} * .5 + .5) * 63. + .5) / 64.;
  float d = textureLod(uVol, (vec3(s & 3, (s >> 2) & 3, s >> 4) + u) / vec3(4., 4., 2.), 0.).r;
  float out_ = length(x - c);
  return out_ > 0. ? length(vec2(max(d, 0.), out_)) : d;
}

vec3 unplace(int i, vec3 p) {
  vec4 a = B(i, 0), b = B(i, 1), c = B(i, 2);
  return vec3(dot(a.xyz, p) + a.w, dot(b.xyz, p) + b.w, dot(c.xyz, p) + c.w);
}

float body(int i, vec3 p) {
  vec3 r = unplace(i, p), c = r / max(1., length(r) / ${SDF_HALF});
  vec4 q0 = B(i, 6), q1 = B(i, 7), r0 = B(i, 3), r1 = B(i, 4), r2 = B(i, 5);
  r -= q0.xyz * c.x * c.x + q1.xyz * c.y * c.y + B(i, 8).xyz * c.z * c.z + B(i, 9).xyz * c.x * c.y + B(i, 10).xyz * c.y * c.z + B(i, 11).xyz * c.z * c.x;
  vec3 x = vec3(dot(r0.xyz, r), dot(r1.xyz, r), dot(r2.xyz, r));
  bool set = abs(r2.w - 1.) <= .001;
  float ball = 0., d;
  if (r1.w < -.5 || q1.w > .001 || (!set && r0.w < -.5)) ball = slab(x);
  if (r1.w < -.5) d = ball; else d = mould(r1.w, x);
  if (!set) { float was = ball; if (r0.w > -.5) was = mould(r0.w, x); d = mix(was, d, r2.w); }
  return mix(d, ball + .09, q1.w) * q0.w;
}

float rod(vec3 p, vec4 a, vec4 b) {
  vec3 ba = b.xyz - a.xyz, pa = p - a.xyz;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0., 1.);
  return length(pa - ba * h) - mix(a.w, b.w, h);
}

float map(vec3 p) {
  float d = 50.; gLo = 50.; gWho = 0;
  for (int i = 0; i < uN; i++) if ((gM >> i & 1) == 1) {
    float b = body(i, p);
    if (b < gLo) { gLo = b; gWho = i; }
    if (gDye) {
      float w = exp(-max(b, 0.) / (.22 * SIG(i).w + .012));
      gSig += w * SIG(i).rgb;
      gSca += w * SCA(i).rgb;
      gW += w;
    }
    d = smin(d, b, SIG(i).w);
  }
  for (int j = 0; j < uBN; j++) if ((gB >> j & 1) == 1) d = smin(d, rod(p, uBr[j * 3], uBr[j * 3 + 1]), uBr[j * 3 + 2].x);
  if (uTouch.w > 0.) d = -smin(-d, length(p - uTouch.xyz) - uTouch.w, .16);
  for (int j = 0; j < uRN; j++) {
    float r = length(p - uRip[j].xyz), t = uRip[j].w;
    d += uRipA[j] * exp(-4. * t - r * 1.3) * sin(15. * r - 19. * t) * smoothstep(0., .35, r + .2);
  }
  return d;
}

void meet(vec4 s, vec3 ro, vec3 rd, int bit, inout int mask) {
  vec3 q = ro - s.xyz; float b = dot(q, rd), h = b * b - dot(q, q) + s.w * s.w;
  if (h > 0.) { h = sqrt(h); if (h > b) { mask |= 1 << bit; gR = vec2(min(gR.x, max(-b - h, 0.)), max(gR.y, -b + h)); } }
}

bool aim(vec3 ro, vec3 rd) {
  gM = 0; gB = 0; gR = vec2(1e3, -1.);
  for (int i = 0; i < uN; i++) meet(BOUND(i), ro, rd, i, gM);
  for (int j = 0; j < uBN; j++) {
    vec4 a = uBr[j * 3], b = uBr[j * 3 + 1];
    vec3 c = (a.xyz + b.xyz) * .5;
    meet(vec4(c, length(a.xyz - c) + max(a.w, b.w) + .12), ro, rd, j, gB);
  }
  return (gM | gB) != 0;
}

float hash(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float box(vec2 p, vec2 b, float s) { vec2 d = smoothstep(b + s, b - s, abs(p)); return d.x * d.y; }

vec3 studio(vec3 r, float blur) {
  vec3 base = mix(uMilk * .92, uMilk * .46 + .02, smoothstep(-.05, .8, r.y));
  vec3 c = mix(base, uMilk * .8, smoothstep(0., -.5, r.y));
  if (uDark > .5) c = mix(vec3(.12, .05, .09), uMilk * 1.4 + .06, smoothstep(-.4, .6, r.y));
  if (r.y > .03) {
    vec2 p = r.xz / r.y - vec2(-.62, .36);
    p = vec2(p.x * .96 + p.y * .27, -p.x * .27 + p.y * .96);
    c += vec3(30., 29., 28.) * mix(1., .13, blur) * box(p, vec2(.50, .34) * (1. - .4 * blur), .05 + 1.05 * blur);
  }
  vec2 s = vec2(atan(r.x, r.z), r.y);
  c += vec3(9., 9.2, 9.6) * mix(1., .12, blur) * box(s - vec2(1.22, .22), vec2(.07, .46), .05 + .5 * blur);
  c += vec3(4.2, 4., 4.) * mix(1., .3, blur) * box(s - vec2(-2.35, .42), vec2(.5, .22), .16 + .5 * blur);
  return c;
}

vec3 backdrop(vec3 ro, vec3 rd, float ink) {
  float t = rd.z < -1e-4 ? (-${WALL_Z} - ro.z) / rd.z : 1e3;
  if (t > 50.) return studio(rd, 1.);
  vec2 q = (ro + rd * t).xy;
  vec3 tint = vec3(1.);
  for (int i = 0; i < uN; i++) {
    vec4 h = B(i, 17);
    vec2 e = (q - h.xy) / h.z;
    vec3 glowCol = mix(.5 + .5 * SCA(i).rgb, 1. + .65 * SCA(i).rgb, uDark);
    tint *= mix(vec3(1.), glowCol, h.w * exp(-dot(e, e)));
  }
  vec3 c = uMilk * tint;
  return mix(c, vec3(dot(c, vec3(.3, .6, .1))), (1. - ink) * 1.4);
}

void main() {
  vec2 n = vN + uLens.zw;
  vec3 first = normalize(uFw + uRt * n.x * uLens.x + uUp * n.y * uLens.y), ro = uEye, rd = first;
  vec3 col = vec3(0.), thr = vec3(1.), sig = vec3(0.), sca = vec3(0.);
  float cover = 1., way = 1., size = 1.; int who = 0, turns = 0, layers = 0;
  bool live = aim(ro, rd); gDye = false;

  for (int leg = 0; leg < 9; leg++) {
    if (!live) break;
    bool in_ = way < 0.;
    float u = in_ ? .02 : max(gR.x, .004), end = in_ ? 8. : gR.y, best = 1e3, at = u, lo = 50.;
    bool hit = in_; int near = 0;
    for (int k = 0; k < 76; k++) {
      float d = way * map(ro + rd * u);
      if (d < (in_ ? .003 : .0012 + u * .00025)) { hit = true; near = gWho; lo = gLo; break; }
      if (leg == 0) { float r = d / (u * uPix); if (r < best) { best = r; at = u; near = gWho; lo = gLo; } }
      u += d * .94 + (in_ ? .0015 : 0.);
      if (u > end) break;
    }
    if (!hit) { if (leg > 0 || best >= 1.) break; u = at; cover = 1. - smoothstep(0., 1., best); }
    vec3 P = ro + rd * u;
    bool loose = false;
    if (!in_) {
      turns = 0; who = near; size = max(B(who, 6).w, .08);
      loose = lo > 6.9 * (.22 * SIG(who).w + .012);
      if (loose) {
        sig = SIG(who).rgb; sca = SCA(who).rgb;
        for (int j = 0; j < uBN; j++) if ((gB >> j & 1) == 1) {
          vec4 a = uBr[j * 3], b = uBr[j * 3 + 1], k = uBr[j * 3 + 2];
          int ia = int(k.y + .5), ib = int(k.z + .5);
          float h = clamp(length(P - a.xyz) / max(length(b.xyz - a.xyz), .01), 0., 1.);
          sig = mix(SIG(ia).rgb, SIG(ib).rgb, h) * k.w;
          sca = mix(SCA(ia).rgb, SCA(ib).rgb, h);
          who = h < .5 ? ia : ib;
          size = max(a.w, .03);
        }
      }
    }

    float stopAt = u, hide = 0.; vec3 bead = vec3(0.), pick = vec3(0.), dim = vec3(1.);
    if (in_) {
      for (int i = 0; i < uN; i++) if ((gM >> i & 1) == 1) {
        vec3 q = unplace(i, ro), w = vec3(dot(B(i, 0).xyz, rd), dot(B(i, 1).xyz, rd), dot(B(i, 2).xyz, rd));
        float happy = B(i, 9).w; vec3 sq = vec3(1., mix(.76, 9., B(i, 10).w), 1.);
        for (int k = 0; k < 2; k++) {
          vec4 E = B(i, 15 + k); vec3 c = (q - E.xyz) * sq, d = w * sq;
          float a = dot(d, d), b = dot(c, d) / a, m = sqrt(max(dot(c, c) - b * b * a, 0.));
          if (m < E.w && b < 0. && -b < u + E.w * 2.) {
            float h = -b - sqrt((E.w * E.w - m * m) / a), v = smoothstep(E.w, E.w * .86, m);
            vec3 e = (c + d * h) / E.w;
            v *= mix(1., smoothstep(.2, .1, abs(length(e.xy - vec2(0., -.42)) - .86)) * smoothstep(-.12, .02, e.y), happy);
            vec3 ink = vec3(.006, .001, .003) + sca * .008 + (smoothstep(.90, .945, dot(e, normalize(vec3(-.42, .5, .76)))) + .55 * smoothstep(.972, .985, dot(e, normalize(vec3(.42, -.36, .83))))) * (1. - happy);
            if (v > hide) { bead = ink; stopAt = max(h, 0.); hide = v; }
          }
        }
        for (int k = 0; k < 8; k++) {
          vec4 b4 = BUB(i, k); if (b4.w <= 0.) continue; vec3 c = q - b4.xyz;
          float a = dot(w, w), b = dot(c, w) / a, m = sqrt(max(dot(c, c) - b * b * a, 0.)) / b4.w;
          if (m < 1. && b < 0. && -b < u) {
            float ring = smoothstep(.45, .86, m) * smoothstep(1., .9, m);
            vec3 e = (c - w * b) / b4.w;
            dim *= 1. - .42 * ring;
            pick += (.55 * smoothstep(.5, .1, length(e.xy - vec2(-.3, .36))) + .28 * ring * smoothstep(.1, -.9, e.y)) * exp(sig * b * .8);
          }
        }
      }
    }

    float e = clamp(size * .04, .006, .04), l = 0., deep = 0.; vec3 N = vec3(0.);
    gDye = !in_ && !loose; gSig = gSca = vec3(0.); gW = 0.;
    for (int s = in_ ? 0 : 12; s < 16; s++) {
      int k = s >> 2, j = s & 3;
      float f = (k == 0 ? .12 : k == 1 ? .44 : .80) * u;
      vec3 c = vec3(((j + 3) >> 1) & 1, (j >> 1) & 1, j & 1) * 2. - 1.;
      float d = map(k < 3 ? ro + rd * f + uL * (size * .44 * float(j)) : P + c * e);
      if (k > 2) { N += c * d; continue; }
      if (j == 0) { deep = max(-d, 0.); l = 0.; } else l += clamp(.5 - d / (size * .3), 0., 1.) * size * .44;
      if (j < 3) continue;
      vec3 ambWall = mix(uMilk, max(uMilk, vec3(.14, .09, .14)), uDark);
      vec3 lit = .36 * exp(-sig * l * .45) * (1. + 8. * pow(clamp(l / (size * 1.32), 0., 1.), 2.)) + .14 * ambWall * exp(-sig * deep * 1.1);
      pick += lit * sca * exp(-sig * f * .55) * (f < stopAt ? 1. : 1. - hide) * (1. - exp(-u * 1.25)) * (k == 1 ? .21 : .15) * (1. + 3. * B(who, 11).w);
    }
    if (gDye) { sig = gSig / max(gW, 1e-3); sca = gSca / max(gW, 1e-3); gDye = false; }
    N = normalize(N);

    if (in_) {
      col += thr * pick;
      if (hide > 0.) { col += thr * dim * exp(-sig * stopAt * .5) * bead * hide; dim *= 1. - hide; }
      thr *= dim * exp(-sig * u);
    }

    if (!in_) {
      N = normalize(N + (sin(P.yzx * vec3(5.1, 6.3, 4.7) / size + vec3(0., 2., 4.)) + .5 * sin(P.zxy * vec3(11., 9., 13.) / size)) * .011);
      float nv = -dot(N, rd); if (nv < .02) { N = normalize(N - rd * (.02 - nv)); nv = .02; }
      float F = .036 + .964 * pow(1. - nv, 5.);
      col += thr * min(studio(reflect(rd, N), 0.) * F, vec3(1.5));
      thr *= 1. - F; rd = refract(rd, N, 1. / 1.35); ro = P; way = -1.;
    } else {
      vec3 D = refract(rd, -N, 1.35); bool leaves = dot(D, D) > .2;
      col += thr * .05 * min(studio(reflect(rd, -N), .35), vec3(14.)) * exp(-sig * size * .7);
      if (!leaves && turns < 1) { rd = reflect(rd, -N); ro = P + rd * .02; turns++; }
      else {
        if (leaves) rd = normalize(D);
        ro = P; way = 1.; layers++;
        live = layers < 3 && max(thr.r, max(thr.g, thr.b)) > .015 && aim(ro, rd);
        if (live) ro += rd * .004;
      }
    }
  }

  vec3 b = backdrop(ro, rd, layers > 0 ? .72 : 1.);
  col += thr * b;
  col = mix(col, .9 + .1 * tanh((col - .9) * 10.), step(vec3(.9), col));
  col = pow(max(col, 0.), vec3(1. / 2.2)) + (hash(gl_FragCoord.xy) - .5) / 255.;
  o = vec4(col, layers > 0 ? cover : 0.0);
}`;

const POST_FRAG = `#version 300 es
precision highp float;
in vec2 vN;
out vec4 o;
uniform sampler2D uT;
uniform vec2 uS;
void main() {
  vec2 u = vN * .5 + .5;
  vec4 m = textureLod(uT, u, 0.);
  float nw = textureLodOffset(uT, u, 0., ivec2(-1, 1)).a;
  float ne = textureLodOffset(uT, u, 0., ivec2(1, 1)).a;
  float sw = textureLodOffset(uT, u, 0., ivec2(-1, -1)).a;
  float se = textureLodOffset(uT, u, 0., ivec2(1, -1)).a;
  float lo = min(m.a, min(min(nw, ne), min(sw, se)));
  float hi = max(m.a, max(max(nw, ne), max(sw, se)));
  if (hi - lo > max(.035, hi * .09)) {
    vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se));
    float r = max((nw + ne + sw + se) * .03125, .0078);
    d = clamp(d / (min(abs(d.x), abs(d.y)) + r), -8., 8.) / uS;
    vec3 a = .5 * (textureLod(uT, u - d / 6., 0.).rgb + textureLod(uT, u + d / 6., 0.).rgb);
    vec3 b = a * .5 + .25 * (textureLod(uT, u - d * .5, 0.).rgb + textureLod(uT, u + d * .5, 0.).rgb);
    float l = dot(b, vec3(.299, .587, .114));
    m.rgb = (l < lo || l > hi) ? a : b;
  }
  o = vec4(m.rgb, m.a);
}`;

function compileProgram(gl, vsSrc, fsSrc) {
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vsSrc], [gl.FRAGMENT_SHADER, fsSrc]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
    gl.deleteShader(sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(prog) || "Shader link failed");
  }
  const u = {};
  const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const name = gl.getActiveUniform(prog, i).name.replace("[0]", "");
    u[name] = gl.getUniformLocation(prog, name);
  }
  return { p: prog, u };
}

export class JellicoSceneController {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.onSelect = opts.onSelect;
    this.tweens = new TweenRunner();
    this.bodies = [];
    this.bridges = [];
    this.ripples = [];
    this.drops = Array.from({ length: 5 }, (_, i) => ({
      pos: [0, 0, 0],
      vel: [0, 0, 0],
      far: [1.32, 1.5, 1.24, 1.62, 1.4][i],
      turn: i * 2.4,
      tilt: [0.5, -0.8, 0.15, 0.9, -0.3][i],
      pace: [0.21, 0.15, -0.18, 0.12, 0.25][i],
      size: 1,
    }));
    this.block = new Float32Array(936);
    this.slots = Array(TEX_SLOTS[0] * TEX_SLOTS[1] * TEX_SLOTS[2]).fill(null);
    this.splitSeq = 0;
    this._brData = new Float32Array(168);
    this._ripVec = new Float32Array(16);
    this._ripAmp = new Float32Array(4);
    this._lastTargetSize = "";
    this.used = this.slots.map(() => 0);
    this.clock = 0;
    this.eye = [0, 0, CAM_Z];
    this.rt = [1, 0, 0];
    this.up = [0, 1, 0];
    this.fw = [0, 0, -1];
    this.w = 1;
    this.h = 1;
    this.acc = 0;
    this.time = 0;
    this.ptr = { x: 0.5, y: 0.45, seen: -9, lx: 0.5, ly: 0.5 };
    this.grab = null;
    this.press = { at: [0, 0, 0], r: 0, depth: 0, n: [0, 0, 1] };
    this.glance = { t: 0, x: 0, y: 0 };
    this.milk = hexToLinear(opts.milk || "#ffa8be");
    this.isDark = !!opts.dark;
    this.paused = false;
    this.soundOn = false;
    this.active = false;
    this.levelRef = opts.levelRef;
    this.onSplitFrame = opts.onSplitFrame;
    this.splitMode = false;
    this.splitLabels = [];
    this.visible = true;
    this.destroyed = false;
    this.raf = 0;
    this.lastFrame = 0;
    this.asked = new WeakMap();
    this.castTweens = new WeakMap();
    this.off = [];
    this.quality = 1;
    this.flat = false;

    const core = new JellyBody("core", BASE_CAST);
    this.bodies.push(core);
    this.paint(core, "strawberry");

    if (opts.intro && !this.calm) {
      core.open = 0;
      core.part = 0.02;
      for (const d of this.drops) d.size = 0;
    }

    const forceFlat = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("light");
    let gl = null;
    if (!forceFlat) {
      try {
        gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
        const dbg = gl?.getExtension("WEBGL_debug_renderer_info");
        const rendererName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
        if (gl && SW_RENDERER_RE.test(rendererName)) gl = null;
        else if (gl && /intel|mali|adreno|powervr/i.test(rendererName)) this.quality = 0.72;
      } catch {
        gl = null;
      }
    }

    if (gl) {
      try {
        this.gl = gl;
        this.initGL();
      } catch {
        this.gl = null;
        this.flat = true;
        this.ctx2d = canvas.getContext("2d");
      }
    } else {
      this.flat = true;
      this.ctx2d = canvas.getContext("2d");
    }

    this.listen();
    this.resize();
    this.lastFrame = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  get core() {
    return this.bodies[0];
  }
  get unit() {
    return this.h / (2 * CAM_Z * FOV_Y);
  }
  get calm() {
    return this.paused || (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  }

  initGL() {
    const gl = this.gl;
    this.main = compileProgram(gl, VERT_SRC, FRAG_SRC);
    this.post = compileProgram(gl, VERT_SRC, POST_FRAG);
    gl.uniformBlockBinding(this.main.p, gl.getUniformBlockIndex(this.main.p, "Jelly"), 0);

    this.vao = gl.createVertexArray();
    gl.bindVertexArray(this.vao);
    this.vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    this.vol = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_3D, this.vol);
    gl.texStorage3D(gl.TEXTURE_3D, 1, gl.R16F, 64 * TEX_SLOTS[0], 64 * TEX_SLOTS[1], 64 * TEX_SLOTS[2]);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE);

    this.ubo = gl.createBuffer();
    gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo);
    gl.bufferData(gl.UNIFORM_BUFFER, this.block.byteLength, gl.DYNAMIC_DRAW);
    gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, this.ubo);

    this.fbo = gl.createFramebuffer();
    this.target = gl.createTexture();
  }

  slotOf(cast) {
    if (!cast?.vol || !this.gl) return -1;
    let slot = this.slots.indexOf(cast);
    if (slot < 0) {
      const pinned = new Set(this.bodies.flatMap((b) => [b.fromSlot, b.toSlot]));
      slot = 0;
      let oldest = Infinity;
      for (let i = 0; i < this.slots.length; i++) {
        if (!pinned.has(i) && this.used[i] < oldest) {
          oldest = this.used[i];
          slot = i;
        }
      }
      this.slots[slot] = cast;
      const gl = this.gl;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_3D, this.vol);
      gl.texSubImage3D(
        gl.TEXTURE_3D, 0,
        (slot & 3) * 64, ((slot >> 2) & 3) * 64, (slot >> 4) * 64,
        64, 64, 64, gl.RED, gl.FLOAT, cast.vol
      );
    }
    this.used[slot] = ++this.clock;
    return slot;
  }

  resize = () => {
    const rect = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75) * this.quality;
    const maxPx = 1.6e6;
    const scale = this.w * this.h * dpr * dpr > maxPx ? Math.sqrt(maxPx / (this.w * this.h)) : dpr;
    const cw = Math.max(2, Math.round(this.w * scale));
    const ch = Math.max(2, Math.round(this.h * scale));
    const sizeKey = `${cw}x${ch}`;
    const sizeChanged = this.canvas.width !== cw || this.canvas.height !== ch || this._lastTargetSize !== sizeKey;
    if (sizeChanged) {
      this.canvas.width = cw;
      this.canvas.height = ch;
      this._lastTargetSize = sizeKey;
      if (this.gl) {
        const gl = this.gl;
        gl.activeTexture(gl.TEXTURE5);
        gl.bindTexture(gl.TEXTURE_2D, this.target);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cw, ch, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.target, 0);
      }
    }
    this.layoutHomes();
  };

  layoutHomes() {
    const sc = Math.min(1.08, Math.max(0.58, (Math.min(this.w, this.h) * 0.44) / Math.max(1, this.unit)));
    const mates = this.bodies.filter((b) => !b.off && !b.isBoot && b !== this.core);
    this.core.home = [0, 0, 0];
    this.core.size = sc * (this.splitMode ? (this.splitLabels.length ? 0.68 : 0.78) : 1.0);
    const aspect = this.w / Math.max(1, this.h);
    const halfW = this.w / 2 / Math.max(1, this.unit);
    const halfH = this.h / 2 / Math.max(1, this.unit);

    if (this.splitLabels.length) {
      const rx = Math.min(2.38 * sc, Math.max(0.9 * sc, halfW * 0.62));
      const ry = Math.min(1.04 * sc, Math.max(0.58 * sc, halfH * 0.56));
      // Stable monotonic slots so previously revealed bubbles never jump when new ones are added.
      const stableOffsets = [
        [-rx * 0.96, 0.62 * ry, 0.22],
        [rx * 0.96, 0.62 * ry, 0.22],
        [-rx * 0.88, -0.66 * ry, 0.24],
        [-rx * 1.08, 0.0, 0.28],
        [rx * 1.08, 0.0, 0.28],
        [rx * 0.68, -0.68 * ry, 0.24],
        [0, 0.9 * ry, 0.3],
        [-rx * 0.14, -0.9 * ry, 0.3],
      ];
      const pieceSize = sc * 0.42;
      mates.forEach((m, idx) => {
        const off = stableOffsets[idx % stableOffsets.length];
        m.home = [off[0], off[1], off[2]];
        m.size = pieceSize;
      });
    } else {
      const spreadX = Math.min(1.75, Math.max(0.95, aspect * 0.85)) * sc;
      const spreadY = 0.86 * sc;
      const offsets = [
        [-spreadX, spreadY * 0.75, 0.3],
        [spreadX, spreadY * 0.75, 0.3],
        [-spreadX * 0.92, -spreadY * 0.75, 0.3],
        [spreadX * 0.92, -spreadY * 0.75, 0.3],
      ];
      mates.forEach((m, idx) => {
        const off = offsets[idx % offsets.length];
        m.home = [off[0], off[1], off[2]];
        m.size = sc * 0.42;
      });
    }
    for (const b of this.bodies) {
      if (b.off) {
        b.home = [this.core.home[0] + b.off[0], this.core.home[1] + b.off[1], b.off[2]];
        b.size = this.core.size;
      }
    }
  }

  paint(body, flavour, duration = 0) {
    const pal = FLAVOURS[flavour] || FLAVOURS.strawberry;
    body.flavour = flavour;
    if (!duration || this.calm) {
      body.clear = [...pal.clear];
      body.sca = [...pal.lit];
      return;
    }
    const startClear = [...body.clear];
    const startSca = [...body.sca];
    const proxy = { t: 0 };
    this.tweens.to(proxy, { t: 1 }, {
      duration,
      ease: "sine.inOut",
      onComplete: () => {
        body.clear = [...pal.clear];
        body.sca = [...pal.lit];
      },
    });
    const origStep = this.tweens.step.bind(this.tweens);
    // Interpolate RGB inline via a hook on body
    body._colorLerp = { proxy, startClear, startSca, endClear: pal.clear, endSca: pal.lit };
  }

  setBackdrop(milkHex, dark) {
    this.isDark = !!dark;
    const target = hexToLinear(milkHex);
    if (this.calm) {
      this.milk = target;
      return;
    }
    this.tweens.to(this.milk, { 0: target[0], 1: target[1], 2: target[2] }, { duration: 0.55, ease: "sine.inOut" });
  }

  async setCategory(category) {
    const preset = CATEGORY_PRESETS[category] || CATEGORY_PRESETS.all;
    await this.become(this.core, preset.mold, preset.flavour);
  }

  async setMold(moldName, flavour) {
    await this.become(this.core, moldName, flavour);
  }

  async become(body, moldName, flavour) {
    const askId = (this.asked.get(body) ?? 0) + 1;
    this.asked.set(body, askId);
    const cast = await getCast(moldName);
    if (this.destroyed || !this.bodies.includes(body) || this.asked.get(body) !== askId) return;
    if (flavour) this.paint(body, flavour, 0.35);
    body.work = cast.mold?.work ?? "hop";
    if (body.to === cast) return;

    this.castTweens.get(body)?.forEach((kill) => kill());
    if (body.morph > 0.5) {
      body.from = body.to;
      body.fromSlot = body.toSlot;
    }
    body.to = cast;
    body.toSlot = this.slotOf(cast);
    body.morph = 0;

    if (this.calm) {
      body.from = cast;
      body.fromSlot = body.toSlot;
      body.morph = 1;
      body.round = 0;
      body.twirl = 0;
      return;
    }

    const kills = [];
    const finish = () => {
      body.from = cast;
      body.fromSlot = body.toSlot;
      body.morph = 1;
      body.twirl = 0;
    };
    kills.push(
      this.tweens.to(body, { round: 0.92 }, {
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          body.squash(body.scale > 0.7 ? 2.2 : 1.6);
          jellySound.morph(body.scale);
        },
      }),
      this.tweens.to(body, { twirl: Math.PI * 2 }, { duration: 0.78, ease: "power2.inOut" }),
      this.tweens.to(body, { morph: 1 }, { duration: 0.22, delay: 0.16, ease: "linear" }),
      this.tweens.to(body, { round: 0 }, {
        duration: 0.9,
        delay: 0.3,
        ease: "elastic.out",
        onComplete: () => {
          body.squash(-1.8);
          body.shiver(0.9);
          finish();
        },
      })
    );
    this.castTweens.set(body, kills);
  }

  emitSplitFrame() {
    if (!this.onSplitFrame) return;
    if (!this.splitLabels.length) {
      this.onSplitFrame([]);
      return;
    }
    const mates = this.bodies.filter((b) => b !== this.core && !b.off && !b.isBoot && b.keyword != null);
    const positions = mates.map((m) => {
      const [sx, sy] = this.project(m.at);
      const pxScale = (this.unit * CAM_Z) / Math.max(0.5, CAM_Z - m.at[2]);
      return {
        keyword: m.keyword,
        x: sx,
        y: sy,
        radius: m.scale * pxScale,
        part: m.part,
        flavour: m.flavour,
      };
    });
    this.onSplitFrame(positions);
  }

  async setSplit(wantSplit, labels = []) {
    const cleanLabels = wantSplit ? labels.filter((word) => typeof word === "string" && word.trim()).slice(0, 8) : [];
    const nextLabels = cleanLabels;
    const sameMode = this.splitMode === !!wantSplit;
    const sameLabels =
      nextLabels.length === this.splitLabels.length &&
      nextLabels.every((word, idx) => word === this.splitLabels[idx]);
    if (sameMode && sameLabels) return;

    const seq = ++this.splitSeq;
    this.splitMode = !!wantSplit;
    this.splitLabels = nextLabels;

    if (this.splitMode) {
      const specs = nextLabels.length
        ? nextLabels.map((keyword, i) => ({
            id: `kw${i}`,
            mold: "ball",
            flavour: ["strawberry", "blueberry", "grape", "mint", "orange", "strawberry"][i % 6],
            keyword,
          }))
        : [
            { id: "m0", mold: "chat", flavour: "strawberry", keyword: null },
            { id: "m1", mold: "chart", flavour: "lemon", keyword: null },
            { id: "m2", mold: "bulb", flavour: "mint", keyword: null },
            { id: "m3", mold: "heart", flavour: "grape", keyword: null },
          ];

      // Clear any detached/absorbing pieces when entering labeled split so we stay within the 9-body WebGL UBO budget.
      if (nextLabels.length) {
        this.bodies = this.bodies.filter((b) => b === this.core || (!b.off && !b.isBoot));
      }

      const existingMates = this.bodies.filter((b) => b !== this.core && !b.off && !b.isBoot);
      const excess = existingMates.slice(specs.length);
      if (excess.length) {
        await Promise.all(excess.map((m) => this.absorbBody(m)));
      }
      if (seq !== this.splitSeq || !this.splitMode || this.destroyed) return;

      const retained = this.bodies.filter((b) => b !== this.core && !b.off && !b.isBoot);
      let spawned = 0;
      for (let i = 0; i < specs.length; i++) {
        const s = specs[i];
        if (retained[i]) {
          retained[i].keyword = s.keyword;
          retained[i].open = s.keyword ? 0 : 1;
          if (retained[i].flavour !== s.flavour) this.paint(retained[i], s.flavour, 0.3);
          continue;
        }
        const b = new JellyBody(s.id, BASE_CAST);
        b.pos = [...this.core.pos];
        b.part = 0.25;
        b.busy = 0.9;
        b.keyword = s.keyword;
        if (s.keyword) b.open = 0;
        this.bodies.push(b);
        this.paint(b, s.flavour);
        this.layoutHomes();
        this.strand(this.core, b, this.core.scale * 0.28, b.size * 0.45, 0.45);
        this.tweens.to(b, { part: 1 }, { duration: 0.55, delay: spawned * 0.06, ease: "back.out" });
        this.become(b, s.mold, s.flavour);
        spawned += 1;
      }
      if (spawned > 0) {
        this.core.squash(2.0);
        jellySound.pop(0.8);
      }
      this.layoutHomes();
      this.emitSplitFrame();
    } else {
      const mates = this.bodies.filter((b) => b !== this.core && !b.off && !b.isBoot);
      this.layoutHomes();
      this.emitSplitFrame();
      await Promise.all(mates.map((m) => this.absorbBody(m)));
      if (seq !== this.splitSeq || this.destroyed) return;
      this.core.squash(-2.0);
    }
  }

  async absorbBody(body) {
    const core = this.core;
    if (!this.bodies.includes(body)) return;
    body.held = null;
    body.pull = null;
    if (!this.calm) {
      const delta = sub3(body.pos, core.pos);
      const dur = 0.48 + Math.min(0.28, len3(delta) * 0.08);
      this.tweens.to(body, { goo: 0.34 * Math.min(1, core.scale) }, { duration: dur * 0.5, delay: dur * 0.35 });
      this.tweens.to(body, { part: body.part * 0.45 }, { duration: dur * 0.4, delay: dur * 0.55, ease: "power1.in" });
      await body.fly(dur, (t) => {
        const p = t / dur;
        const spiral = rot2(delta, -1.4 * p * p, 1 - p * p);
        spiral[1] *= 1 - 0.45 * Math.sin(Math.PI * p);
        return add3(core.pos, spiral);
      });
      if (!this.bodies.includes(body)) return;
      const dir = norm3(sub3(body.at, core.at));
      core.knock(dir.map((v) => v * 0.8), [clamp(body.vel[0] * 0.3, -2, 2), clamp(body.vel[1] * 0.3, -2, 2), -0.5], 0.7);
      this.ripple(add3(core.at, dir, core.scale), 0.03 * core.scale);
      jellySound.gulp(body.scale);
    }
    const idx = this.bodies.indexOf(body);
    if (idx > 0) this.bodies.splice(idx, 1);
    for (const br of this.bridges.filter((x) => x.a === body || x.b === body)) this.snapBridge(br);
    this.shareDetached();
  }

  world(px, py, z) {
    const scale = (CAM_Z - z) / CAM_Z / this.unit;
    return [(px - this.w / 2) * scale, (this.h / 2 - py) * scale, z];
  }

  ray(px, py) {
    const nx = (px / this.w) * 2 - 1;
    const ny = 1 - (py / this.h) * 2;
    const lx = (FOV_Y * this.w) / this.h;
    return norm3([
      this.fw[0] + this.rt[0] * nx * lx + this.up[0] * ny * FOV_Y,
      this.fw[1] + this.rt[1] * nx * lx + this.up[1] * ny * FOV_Y,
      this.fw[2] + this.rt[2] * nx * lx + this.up[2] * ny * FOV_Y,
    ]);
  }

  project(pt) {
    const d = sub3(pt, this.eye);
    const z = Math.max(dot3(d, this.fw), 0.1);
    const lx = (FOV_Y * this.w) / this.h;
    return [((dot3(d, this.rt) / z / lx + 1) / 2) * this.w, ((1 - dot3(d, this.up) / z / FOV_Y) / 2) * this.h];
  }

  onPlane(px, py, planePt) {
    const rd = this.ray(px, py);
    const t = dot3(sub3(planePt, this.eye), this.fw) / dot3(rd, this.fw);
    return add3(this.eye, rd, t);
  }

  pick(px, py) {
    const rd = this.ray(px, py);
    const ro = this.eye;
    let hit = null;
    for (const b of this.bodies) {
      const oc = sub3(ro, b.at);
      const proj = dot3(oc, rd);
      const disc = proj * proj - dot3(oc, oc) + b.reach * b.reach;
      if (disc < 0) continue;
      let t = Math.max(0, -proj - Math.sqrt(disc));
      const tMax = -proj + Math.sqrt(disc);
      for (let step = 0; step < 50 && t < tMax; step++) {
        const d = b.distance(add3(ro, rd, t));
        if (d < 0.005) {
          if (!hit || t < hit.t) hit = { body: b, t };
          break;
        }
        t += d * 0.9;
      }
    }
    if (!hit) return null;
    const at = add3(ro, rd, hit.t);
    const eps = 0.03;
    const d = (dx, dy, dz) => hit.body.distance(add3(at, [dx, dy, dz]));
    return {
      body: hit.body,
      at,
      normal: norm3([d(eps, 0, 0) - d(-eps, 0, 0), d(0, eps, 0) - d(0, -eps, 0), d(0, 0, eps) - d(0, 0, -eps)]),
    };
  }

  listen() {
    const c = this.canvas;
    const add = (el, ev, fn, opts) => {
      el.addEventListener(ev, fn, opts);
      this.off.push(() => el.removeEventListener(ev, fn));
    };
    const ro = typeof window.ResizeObserver === "function" ? new ResizeObserver(this.resize) : null;
    ro?.observe(c);
    if (ro) this.off.push(() => ro.disconnect());

    const io =
      typeof window.IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            this.visible = entry.isIntersecting;
            if (this.visible && !this.raf && !this.destroyed) {
              this.lastFrame = performance.now();
              this.raf = requestAnimationFrame(this.frame);
            }
          })
        : null;
    io?.observe(c);
    if (io) this.off.push(() => io.disconnect());

    add(window, "pointermove", this.onMove, { passive: true });
    add(c, "pointerdown", this.onDown);
    add(window, "pointerup", this.onUp);
    add(window, "pointercancel", this.onUp);
  }

  at(e) {
    const r = this.canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  onMove = (e) => {
    const [x, y] = this.at(e);
    const dx = x - this.ptr.x * this.w;
    const dy = y - this.ptr.y * this.h;
    this.ptr.x = x / this.w;
    this.ptr.y = y / this.h;
    this.ptr.seen = this.time;

    if (this.grab && e.pointerId === this.grab.id) {
      const g = this.grab;
      const plane = this.onPlane(x, y, g.start);
      g.fling = [(g.fling[0] + (plane[0] - g.to[0]) * 60) / 2, (g.fling[1] + (plane[1] - g.to[1]) * 60) / 2, 0];
      g.to = plane;
      g.moved = Math.max(g.moved, Math.hypot(x - g.x, y - g.y));
      return;
    }

    if (e.target !== this.canvas || e.pointerType === "touch") return;
    const hit = this.pick(x, y);
    const speed = Math.hypot(dx, dy);
    this.canvas.style.cursor = hit ? "grab" : "";
    if (hit && speed > 5) {
      const inv = Math.min(speed, 40) / speed;
      hit.body.knock(hit.body.toRound(hit.at), [dx * inv * 0.008, -dy * inv * 0.008, -0.03], 0.6);
      hit.body.vel[0] += dx * inv * 0.004;
      hit.body.vel[1] -= dy * inv * 0.004;
    }
  };

  onDown = (e) => {
    if (e.button !== 0 || this.grab) return;
    const [x, y] = this.at(e);
    this.ptr.x = x / this.w;
    this.ptr.y = y / this.h;
    this.ptr.seen = this.time;
    const hit = this.pick(x, y);
    jellySound.wake();
    if (!hit || hit.body.path) return;
    e.preventDefault();
    try { this.canvas.setPointerCapture(e.pointerId); } catch { /* noop */ }
    this.canvas.style.cursor = "grabbing";
    const b = hit.body;
    this.grab = {
      body: b,
      anchor: b.toCast(b.toRound(hit.at)),
      normal: hit.normal,
      start: hit.at,
      tip: [...hit.at],
      tipV: [0, 0, 0],
      to: [...hit.at],
      id: e.pointerId,
      moved: 0,
      t: this.time,
      x,
      y,
      carry: false,
      fling: [0, 0, 0],
    };
    b.knock(b.toRound(hit.at), hit.normal.map((n) => -n * 0.8));
    this.ripple(hit.at, 0.02 * b.scale);
    this.press = { at: hit.at, n: hit.normal, r: 0.2 * Math.max(b.scale, 0.5), depth: 0 };
    this.tweens.to(this.press, { depth: this.press.r * 0.85 }, { duration: 0.16, ease: "power2.out" });
    jellySound.poke(b.scale);
  };

  onUp = (e) => {
    if (e.pointerType !== "mouse") {
      this.ptr.x = 0.5;
      this.ptr.y = 0.45;
      this.ptr.seen = -9;
    }
    const g = this.grab;
    if (!g || e.pointerId !== g.id) return;
    this.grab = null;
    this.canvas.style.cursor = "";
    const b = g.body;
    if (g.carry) {
      b.held = null;
      const dx = b.pos[0] - this.core.pos[0];
      const dy = b.pos[1] - this.core.pos[1];
      if (Math.hypot(dx, dy) < this.core.scale * 0.65) {
        this.absorbBody(b);
      } else {
        b.off = [b.pos[0] - this.core.home[0] + clamp(g.fling[0] * 0.05, -0.5, 0.5), b.pos[1] - this.core.home[1] + clamp(g.fling[1] * 0.05, -0.5, 0.5), 0.45];
        b.vel = [clamp(g.fling[0] * 0.28, -2.5, 2.5), clamp(g.fling[1] * 0.28, -2.5, 2.5), 0];
      }
    } else {
      b.pull = null;
      this.tweens.to(this.press, { depth: 0 }, { duration: 0.2, ease: "power2.out" });
      if (g.moved < 7 && e.type !== "pointercancel" && this.time - g.t < 0.4) {
        b.squash(-1.4);
        b.vel[1] += 2.2 * Math.max(b.scale, 0.5);
        jellySound.boing(0.55, b.scale);
        this.tweens.to(b, { happy: 1 }, { duration: 0.14 });
        this.tweens.to(b, { happy: 0 }, { duration: 0.24, delay: 0.8 });
      } else {
        jellySound.boing(Math.min(1, len3(sub3(g.tip, g.start))), b.scale);
      }
      this.recoilBridge(b);
    }
  };

  recoilBridge(body) {
    const br = this.bridges.find((x) => !x.b && x.a === body);
    if (!br) return;
    this.tweens.to(br, { ra: 0.02, rb: 0.02 }, {
      duration: 0.24,
      ease: "power2.in",
      onComplete: () => this.snapBridge(br),
    });
  }

  snapBridge(br) {
    const idx = this.bridges.indexOf(br);
    if (idx >= 0) this.bridges.splice(idx, 1);
  }

  strand(a, b, ra, rb, duration) {
    if (this.bridges.length >= 9) return;
    const br = { a, b, inner: a.at, tip: b.at, ra, rb, k: 0.24 };
    this.bridges.push(br);
    this.tweens.to(br, { ra: 0.012, rb: 0.012, k: 0.05 }, {
      duration,
      ease: "power2.in",
      onComplete: () => {
        this.snapBridge(br);
        jellySound.snap();
      },
    });
  }

  ripple(at, amp) {
    this.ripples.push({ at: [...at], t: 0, amp });
    if (this.ripples.length > 4) this.ripples.shift();
  }

  shareDetached() {
    const detached = this.bodies.filter((b) => b.off);
    const bit = detached.length <= 2 ? 0.54 : detached.length === 3 ? 0.48 : 0.42;
    this.tweens.to(this.core, { part: Math.cbrt(Math.max(1 - 0.8 * detached.length * bit ** 3, 0.35)) }, { duration: 0.6, ease: "back.out" });
    for (const d of detached) this.tweens.to(d, { part: bit }, { duration: 0.6, ease: "back.out" });
  }

  pulling(dt) {
    const g = this.grab;
    if (!g) return;
    const b = g.body;
    if (g.carry) {
      g.to = this.onPlane(this.ptr.x * this.w, this.ptr.y * this.h, g.start);
      b.held = [...g.to];
      return;
    }
    const anchorW = b.toWorld(g.anchor);
    const dist = len3(sub3(g.to, anchorW));
    const sc = b.scale;
    for (let i = 0; i < 3; i++) {
      g.tipV[i] += ((g.to[i] - g.tip[i]) * 900 - g.tipV[i] * 46) * dt;
      g.tip[i] += g.tipV[i] * dt;
    }
    const gripFactor = clamp((dist - 0.06) / 0.22);
    b.pull = { at: anchorW, to: g.to, grip: 0.62 * Math.max(0.15, gripFactor) };
    this.press.at = anchorW;
    if (gripFactor > 0.6) this.press.depth *= Math.exp(-dt * 16);

    const tipDist = len3(sub3(g.tip, anchorW));
    let br = this.bridges.find((x) => !x.b && x.a === b);
    if (tipDist > 0.1 && !br && gripFactor > 0.2) {
      br = { a: b, b: null, inner: [0, 0, 0], tip: g.tip, ra: 0.05, rb: 0.05, k: 0.3 * sc };
      this.bridges.push(br);
    }
    if (br) {
      const lenA = Math.hypot(...g.anchor) || 1;
      const shrink = Math.max(0.3, 1 - 0.34 / lenA);
      const tNorm = Math.min(1, tipDist / (1.3 * sc));
      const tGrow = Math.min(1, tipDist / (0.35 * sc));
      br.inner = b.toWorld([g.anchor[0] * shrink, g.anchor[1] * shrink, g.anchor[2] * shrink]);
      br.tip = [...g.tip];
      br.ra = sc * (0.36 - 0.12 * tNorm) * tGrow;
      br.rb = sc * (0.24 - 0.1 * tNorm) * tGrow;
      br.k = sc * (0.42 - 0.16 * tNorm);
      jellySound.stretch(tNorm);
    }

    const halfW = this.w / 2 / this.unit;
    const detachedCount = this.bodies.filter((x) => x.off).length;
    if (b === this.core) {
      if (dist > Math.min(1.3, halfW * 0.62) && detachedCount < 4) {
        b.pull = null;
        if (br) this.snapBridge(br);
        this.press.depth = 0;
        const piece = new JellyBody(`p${Date.now().toString(36)}`, b.to);
        piece.fromSlot = piece.toSlot = this.slotOf(b.to);
        piece.flavour = b.flavour;
        piece.pos = [...g.tip];
        piece.off = sub3(g.tip, b.home);
        piece.held = [...g.to];
        piece.size = b.size;
        piece.part = 0.25;
        piece.clear = [...b.clear];
        piece.sca = [...b.sca];
        this.bodies.push(piece);
        this.layoutHomes();
        piece.settle();
        this.strand(b, piece, 0.2, 0.17, 0.42);
        this.grab = { ...g, body: piece, carry: true, moved: 99 };
        const dir = norm3(sub3(b.at, g.tip));
        b.knock(dir.map((v) => -v * 0.8), [dir[0] * 2.4, dir[1] * 1.4, dir[2] * 2.4]);
        b.vel[0] += dir[0] * 2;
        b.vel[1] += dir[1] * 2;
        piece.shiver(2.4);
        jellySound.pop(0.5);
        this.shareDetached();
      } else if (dist > Math.min(1.9, halfW * 0.85)) {
        this.grab = null;
        b.pull = null;
        this.recoilBridge(b);
        this.canvas.style.cursor = "";
        this.tweens.to(this.press, { depth: 0 }, { duration: 0.2 });
        jellySound.boing(1, sc);
      }
    } else if (b.off && dist > 0.6 * sc + 0.1) {
      g.carry = true;
      b.pull = null;
      b.vel = [0, 0, 0];
      if (br) this.snapBridge(br);
      jellySound.pop(sc);
      this.press.depth = 0;
    }
  }

  frame = (now) => {
    this.raf = 0;
    if (this.destroyed || !this.visible) return;
    const dt = Math.min((now - this.lastFrame) / 1000, 0.05);
    this.lastFrame = now;
    const calm = this.calm;
    if (!calm) this.time += dt;

    this.tweens.step(dt);
    for (const b of this.bodies) {
      if (b._colorLerp) {
        const { proxy, startClear, startSca, endClear, endSca } = b._colorLerp;
        for (let i = 0; i < 3; i++) {
          b.clear[i] = startClear[i] + (endClear[i] - startClear[i]) * proxy.t;
          b.sca[i] = startSca[i] + (endSca[i] - startSca[i]) * proxy.t;
        }
        if (proxy.t >= 1) delete b._colorLerp;
      }
    }

    // Audio reactivity during active speech sessions
    if (this.active && !calm) {
      const level = clamp(((this.levelRef?.current ?? -60) + 60) / 50);
      if (level > 0.18 && Math.random() < dt * 8) {
        this.core.squash((Math.random() - 0.5) * level * 1.4);
      }
      this.core.glow = level * 0.2;
    } else {
      this.core.glow *= Math.exp(-dt * 6);
    }

    const ptrLerp = Math.min(1, dt * 3.2);
    this.ptr.lx += (this.ptr.x - this.ptr.lx) * ptrLerp;
    this.ptr.ly += (this.ptr.y - this.ptr.ly) * ptrLerp;
    this.lookAbout(dt);

    // Keep detached pieces neatly bounded inside canvas
    const detached = this.bodies.filter((b) => b.off && !b.held);
    if (detached.length) {
      const halfW = this.w / 2 / this.unit;
      const halfH = this.h / 2 / this.unit;
      const d = Math.min(1, dt * 5);
      for (const b of detached) {
        for (const other of [this.core, ...detached]) {
          if (other === b) continue;
          const oPos = other === this.core ? [0, 0, 0] : other.off;
          const dx = (b.off[0] - oPos[0]) || 0.01;
          const dy = (b.off[1] - oPos[1]) || 0.01;
          const dist = Math.hypot(dx, dy);
          const minDist = (other === this.core ? this.core.scale * 0.86 : other.scale) + b.scale * 1.05;
          if (dist < minDist) {
            b.off[0] += (dx / dist) * (minDist - dist) * d;
            b.off[1] += (dy / dist) * (minDist - dist) * d;
          }
        }
        b.off[0] = clamp(b.off[0], -halfW * 0.8, halfW * 0.8);
        b.off[1] = clamp(b.off[1], -halfH * 0.72, halfH * 0.72);
      }
    }

    this.acc = Math.min(this.acc + dt, 0.06);
    const subDt = 1 / 240;
    while (this.acc >= subDt) {
      this.pulling(subDt);
      for (const b of [...this.bodies]) b.step(subDt, 0.35, calm);
      this.stepDrops(subDt, calm);
      this.acc -= subDt;
      for (const b of this.bodies) b.settle();
    }

    for (const b of this.bodies) {
      b.wave = calm ? 0 : this.time * 1.5;
      b.bubbles(dt);
    }
    for (const r of this.ripples) r.t += dt;
    this.ripples = this.ripples.filter((r) => r.t < 1.3);

    let maxAv = 0;
    for (const b of this.bodies) for (let i = 0; i < 9; i++) maxAv = Math.max(maxAv, Math.abs(b.av[i]));
    jellySound.wobble(Math.min(1, maxAv / 7));

    this.aimCamera(calm);
    if (this.gl) this.drawGL();
    else if (this.ctx2d) this.draw2D();
    this.emitSplitFrame();

    this.raf = requestAnimationFrame(this.frame);
  };

  stepDrops(dt, calm) {
    const core = this.core;
    const sc = core.scale;
    const t = calm ? 0 : this.time;
    for (const d of this.drops) {
      const ang = d.turn + t * d.pace;
      const rad = d.far * sc;
      const gx = core.pos[0] + Math.cos(ang) * rad;
      const gy = core.pos[1] + Math.sin(ang) * rad * 0.82 * Math.cos(d.tilt);
      const gz = core.pos[2] + Math.sin(ang) * rad * 0.82 * Math.sin(d.tilt) + 0.1;
      const goal = [gx, gy, gz];
      for (let i = 0; i < 3; i++) {
        d.vel[i] += ((goal[i] - d.pos[i]) * 22 - d.vel[i] * 6.2) * dt;
        d.pos[i] += d.vel[i] * dt;
      }
    }
  }

  lookAbout(dt) {
    const idle = this.time - this.ptr.seen > 3.5;
    this.glance.t -= dt;
    if (this.glance.t < 0) {
      this.glance = { t: 1.2 + Math.random() * 2.6, x: (Math.random() - 0.5) * 1.3, y: (Math.random() - 0.4) * 0.7 };
    }
    for (const b of this.bodies) {
      const [sx, sy] = this.project(b.at);
      if (idle) {
        b.lookTo = b === this.core ? [this.glance.x, this.glance.y] : [this.glance.x * 0.6, this.glance.y];
      } else {
        const dx = this.ptr.x * this.w - sx;
        const dy = sy - this.ptr.y * this.h;
        const ref = this.h * 0.35;
        b.lookTo = [dx / Math.hypot(dx, ref), dy / Math.hypot(dy, ref)];
      }
    }
  }

  aimCamera(calm) {
    const k = calm ? 0 : 1;
    const yaw = (this.ptr.lx - 0.5) * 0.11 * k;
    const pitch = (this.ptr.ly - 0.5) * 0.06 * k;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    this.fw = [-sy * cp, -sp, -cy * cp];
    this.rt = [cy, 0, -sy];
    this.up = cross3(this.rt, this.fw);
    this.eye = [-this.fw[0] * CAM_Z, -this.fw[1] * CAM_Z, -this.fw[2] * CAM_Z];
  }

  packUBO() {
    const block = this.block;
    const eye = this.eye;
    let ptr = 0;
    const push4 = (a, b, c, d) => {
      block[ptr++] = a;
      block[ptr++] = b;
      block[ptr++] = c;
      block[ptr++] = d;
    };

    for (const b of this.bodies.slice(0, 9)) {
      const { mi, rot, q, at } = b;
      const sc = b.scale;
      for (let i = 0; i < 3; i++) {
        const x = mi[i * 3] / sc, y = mi[i * 3 + 1] / sc, z = mi[i * 3 + 2] / sc;
        push4(x, y, z, -(x * at[0] + y * at[1] + z * at[2]));
      }
      push4(rot[0], rot[3], rot[6], b.fromSlot);
      push4(rot[1], rot[4], rot[7], b.toSlot);
      push4(rot[2], rot[5], rot[8], b.morph);

      const mulMi = (v) => [
        mi[0] * v[0] + mi[1] * v[1] + mi[2] * v[2],
        mi[3] * v[0] + mi[4] * v[1] + mi[5] * v[2],
        mi[6] * v[0] + mi[7] * v[1] + mi[8] * v[2],
      ];
      const d = clamp(b.morph) * (1 - 0.6 * b.round);
      const scalars = [b.tight, b.round, 0, b.happy, b.blink, b.glow];
      const density = (b.from.dense + (b.to.dense - b.from.dense) * d) / Math.max(sc, 0.1) ** 0.85;
      for (let i = 0; i < 6; i++) {
        const v = mulMi([q[i], q[6 + i], q[12 + i]]);
        push4(v[0], v[1], v[2], scalars[i]);
      }

      push4(at[0], at[1], at[2], b.reach + b.goo * 1.2);
      push4(absorbFromTrans(b.clear[0]) * density, absorbFromTrans(b.clear[1]) * density, absorbFromTrans(b.clear[2]) * density, b.goo);
      push4(b.sca[0], b.sca[1], b.sca[2], 0);

      const warp = (p) => {
        const off = [0, 0, 0];
        for (let i = 0; i < 3; i++) {
          const k = i * 6;
          off[i] = q[k] * p[0] * p[0] + q[k + 1] * p[1] * p[1] + q[k + 2] * p[2] * p[2] + q[k + 3] * p[0] * p[1] + q[k + 4] * p[1] * p[2] + q[k + 5] * p[2] * p[0];
        }
        const mOff = mulMi(off);
        return [p[0] + mOff[0], p[1] + mOff[1], p[2] + mOff[2]];
      };
      const eyeInfo = b.eyes();
      for (const i of [0, 1]) {
        const ep = warp(eyeInfo.at[i]);
        push4(ep[0], ep[1], ep[2], eyeInfo.r);
      }
      const projZ = (-WALL_Z - eye[2]) / (at[2] - eye[2]);
      push4(eye[0] + (at[0] - eye[0]) * projZ + 0.22 * sc, eye[1] + (at[1] - eye[1]) * projZ - 0.42 * sc, Math.max(sc * projZ * 1.3, 0.01), 0.5 * Math.min(1, sc * 1.6));

      const bubOff = (162 + this.bodies.indexOf(b) * 8) * 4;
      for (let i = 0; i < 8; i++) {
        const bp = warp(b.fromCast([b.bub[i * 4], b.bub[i * 4 + 1], b.bub[i * 4 + 2]]));
        block.set([bp[0], bp[1], bp[2], b.bubbleSize(i)], bubOff + i * 4);
      }
    }
  }

  drawGL() {
    const gl = this.gl;
    const cw = this.canvas.width;
    const ch = this.canvas.height;
    const sc = this.core.scale;

    this.packUBO();
    gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo);
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, this.block);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_3D, this.vol);

    const brData = this._brData;
    brData.fill(0);
    let brCount = 0;
    for (const br of this.bridges.slice(0, 10)) {
      const ia = this.bodies.indexOf(br.a);
      const ib = this.bodies.indexOf(br.b ?? br.a);
      if (ia < 0 || ib < 0 || ia >= 9 || ib >= 9) continue;
      brData.set([
        ...(br.b ? br.a.at : br.inner), br.ra,
        ...(br.b ? br.b.at : br.tip), br.rb,
        br.k, ia, ib, clamp((0.36 * br.a.scale) / Math.max(br.ra, 0.04), 1, 5),
      ], brCount++ * 12);
    }
    for (const [i, d] of this.drops.entries()) {
      const r = d.size * sc * DROP_RADII[i];
      if (r > 0.004 && brCount < 14) {
        brData.set([...d.pos, r, ...d.pos, r, 0.07 * sc, 0, 0, clamp((0.42 * sc) / r, 1, 11)], brCount++ * 12);
      }
    }

    const p = this.press;
    const touchPos = add3(p.at, p.n, p.r - p.depth);
    const ripVec = this._ripVec;
    const ripAmp = this._ripAmp;
    ripVec.fill(0);
    ripAmp.fill(0);
    this.ripples.slice(0, 4).forEach((rp, i) => {
      ripVec.set([...rp.at, rp.t], i * 4);
      ripAmp[i] = rp.amp;
    });

    const { p: prog, u } = this.main;
    gl.useProgram(prog);
    gl.uniform1i(u.uN, Math.min(this.bodies.length, 9));
    gl.uniform1i(u.uVol, 0);
    gl.uniform3fv(u.uL, LIGHT_DIR);
    gl.uniform1f(u.uWave, this.core.wave);
    gl.uniform1i(u.uBN, brCount);
    gl.uniform4fv(u.uBr, brData);
    gl.uniform4f(u.uTouch, touchPos[0], touchPos[1], touchPos[2], p.depth > 0.004 ? p.r : 0);
    gl.uniform1i(u.uRN, Math.min(this.ripples.length, 4));
    gl.uniform4fv(u.uRip, ripVec);
    gl.uniform1fv(u.uRipA, ripAmp);
    gl.uniform3fv(u.uEye, this.eye);
    gl.uniform3fv(u.uRt, this.rt);
    gl.uniform3fv(u.uUp, this.up);
    gl.uniform3fv(u.uFw, this.fw);
    gl.uniform4f(u.uLens, (FOV_Y * this.w) / this.h, FOV_Y, 0, 0);
    gl.uniform1f(u.uPix, (2 * FOV_Y) / ch);
    gl.uniform3fv(u.uMilk, this.milk);
    gl.uniform1f(u.uDark, this.isDark ? 1 : 0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, cw, ch);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cw, ch);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.post.p);
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_2D, this.target);
    gl.uniform1i(this.post.u.uT, 5);
    gl.uniform2f(this.post.u.uS, cw, ch);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // Glossy Canvas 2D fallback (active when WebGL2 is unavailable, software-rendered, or ?light)
  draw2D() {
    const ctx = this.ctx2d;
    if (!ctx) return;
    const cw = this.canvas.width;
    const ch = this.canvas.height;
    const scaleX = cw / this.w;
    ctx.setTransform(scaleX, 0, 0, scaleX, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);

    const ordered = [...this.bodies].sort((a, b) => a.at[2] - b.at[2]);
    // Draw strands
    for (const br of this.bridges) {
      const from = this.project(br.b ? br.a.at : br.inner);
      const to = this.project(br.b ? br.b.at : br.tip);
      const pxScale = (this.unit * CAM_Z) / (CAM_Z - br.a.at[2]);
      const ra = br.ra * pxScale;
      const rb = br.rb * pxScale;
      const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
      const pal = FLAVOURS[br.a.flavour] || FLAVOURS.strawberry;
      ctx.save();
      ctx.fillStyle = pal.jelly;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.arc(from[0], from[1], ra, ang + Math.PI / 2, ang - Math.PI / 2);
      ctx.arc(to[0], to[1], rb, ang - Math.PI / 2, ang + Math.PI / 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Orbiting droplets
    for (const [i, d] of this.drops.entries()) {
      const [dx, dy] = this.project(d.pos);
      const pxScale = (this.unit * CAM_Z) / (CAM_Z - d.pos[2]);
      const r = d.size * this.core.scale * DROP_RADII[i] * pxScale;
      const pal = FLAVOURS[this.core.flavour] || FLAVOURS.strawberry;
      const grad = ctx.createRadialGradient(dx - r * 0.35, dy - r * 0.35, r * 0.1, dx, dy, r);
      grad.addColorStop(0, "#ffffffcc");
      grad.addColorStop(0.35, pal.jelly);
      grad.addColorStop(1, pal.ink);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(dx, dy, Math.max(2, r), 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw bodies
    for (const b of ordered) {
      const [cx, cy] = this.project(b.at);
      const pxScale = (this.unit * CAM_Z) / (CAM_Z - b.at[2]);
      const r = b.scale * pxScale;
      if (r < 2) continue;
      const pal = FLAVOURS[b.flavour] || FLAVOURS.strawberry;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-b.roll.x);
      const sx = Math.max(0.7, 1 + b.a[0] * 0.45);
      const sy = Math.max(0.7, 1 + b.a[4] * 0.45);
      ctx.scale(sx, sy);

      // Soft shadow halo
      ctx.shadowColor = `${pal.jelly}55`;
      ctx.shadowBlur = r * 0.35;
      ctx.shadowOffsetY = r * 0.14;

      const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.36, r * 0.1, 0, 0, r * 1.12);
      grad.addColorStop(0, "#ffd8e2");
      grad.addColorStop(0.28, pal.jelly);
      grad.addColorStop(0.86, pal.jelly);
      grad.addColorStop(1, pal.ink);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-r * 0.94, -r * 0.88, r * 1.88, r * 1.76, r * 0.72);
      ctx.fill();

      // Glossy top-left glint
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(255,255,255,0.72)";
      ctx.lineWidth = Math.max(2.5, r * 0.08);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, Math.PI * 1.14, Math.PI * 1.48);
      ctx.stroke();

      // Eyes
      const eyeInfo = b.eyes();
      if (eyeInfo.r > 0.001) {
        const er = Math.max(2.5, eyeInfo.r * r);
        for (const ep of eyeInfo.at) {
          const ex = ep[0] * r * 1.15;
          const ey = -ep[1] * r * 1.15;
          const eh = er / (0.76 + 8.24 * b.blink);
          if (b.happy > 0.5) {
            ctx.strokeStyle = "#1d060e";
            ctx.lineWidth = Math.max(2, er * 0.38);
            ctx.beginPath();
            ctx.arc(ex, ey + er * 0.3, er * 0.85, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
          } else {
            ctx.fillStyle = "#1d060e";
            ctx.beginPath();
            ctx.ellipse(ex, ey, er, eh, 0, 0, Math.PI * 2);
            ctx.fill();
            if (b.blink < 0.4) {
              ctx.fillStyle = "#ffffff";
              ctx.beginPath();
              ctx.ellipse(ex - er * 0.35, ey - eh * 0.4, er * 0.34, eh * 0.34, 0, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
      ctx.restore();
    }
  }

  setPaused(v) {
    this.paused = !!v;
  }
  setSound(v) {
    this.soundOn = !!v;
    jellySound.set(this.soundOn);
  }
  setActive(v) {
    this.active = !!v;
  }
  scrollDrag(impulse) {
    if (!this.visible || this.paused || this.calm || this.destroyed || !Number.isFinite(impulse)) return;
    const kick = clamp(impulse, -0.35, 0.35);
    if (Math.abs(kick) < 0.002) return;
    const core = this.core;
    if (core && !core.held) {
      core.vel[1] += kick * 2.1;
      core.squash(-kick * 1.15);
    }
    for (const b of this.bodies) {
      if (b !== core && !b.held && !b.isBoot) {
        b.vel[1] += kick * (b.off ? 1.8 : 1.35);
        b.pitch.v += -kick * 2.4;
      }
    }
  }

  setPicking(v) {
    const next = !!v;
    if (this.picking === next) return;
    this.picking = next;
    const core = this.core;
    if (!core) return;
    if (next) {
      core.busy = 1;
      core.fizz = 0.85;
      core.glow = 0.14;
      core.squash(1.8);
      core.shiver(1.0);
      if (!this.calm) core.vel[1] += 1.4 * Math.max(core.scale, 0.5);
      jellySound.poke(core.scale);
    } else {
      core.busy = 0;
      core.fizz = 0;
      core.glow = 0;
    }
  }

  celebratePick() {
    if (this.destroyed || !this.core) return;
    const core = this.core;
    core.busy = 0;
    core.fizz = 0;
    core.glow = 0;
    this.tweens.to(core, { happy: 1 }, { duration: 0.12 });
    this.tweens.to(core, { happy: 0 }, { duration: 0.28, delay: 0.75 });
    if (!this.calm) {
      core.vel[1] += 2.6 * Math.max(core.scale, 0.5);
      core.squash(-2.0);
      core.twirl = 0;
      this.tweens.to(core, { twirl: Math.PI * 2 }, { duration: 0.65, ease: "power2.out" });
    }
    jellySound.boing(0.6, core.scale);
  }

  async playIntro(onReveal) {
    if (this.destroyed || this.calm) {
      onReveal?.();
      return;
    }
    const core = this.core;
    const wait = (sec) =>
      new Promise((resolve) => {
        if (this.destroyed) return resolve();
        setTimeout(resolve, sec * 1000);
      });

    const specs = [
      { id: "boot0", mold: "book", flavour: "orange" },
      { id: "boot1", mold: "code", flavour: "blueberry" },
      { id: "boot2", mold: "people", flavour: "grape" },
      { id: "boot3", mold: "rocket", flavour: "mint" },
      { id: "boot4", mold: "coin", flavour: "lemon" },
    ];
    // Start baking SDF moulds in the background while the core pops in
    specs.forEach((s) => { getCast(s.mold); });

    // 1. Pop core into view and blink eyes open
    jellySound.pop(1);
    this.tweens.to(core, { part: 0.92 }, { duration: 0.45, ease: "elastic.out" });
    await wait(0.14);
    if (this.destroyed) return;
    this.tweens.to(core, { open: 1 }, { duration: 0.18, ease: "back.out" });
    await wait(0.18);
    if (this.destroyed) return;

    // 2. Whirl: burst colorful category mini-jellies out immediately and gulp them back
    core.squash(2.6);
    jellySound.pop(0.85);
    this.tweens.to(core, { part: 0.72 }, { duration: 0.35, ease: "back.out" });

    for (const d of this.drops) {
      d.pos = [...core.pos];
      d.vel = [(Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7, 1];
      this.tweens.to(d, { size: 1 }, { duration: 0.5, ease: "back.out" });
    }

    const total = specs.length;
    const outDur = 0.38;
    const holdDur = 0.42;
    const backDur = 0.38;
    const totalDur = outDur + holdDur + backDur;
    const maxR = Math.min(2.15, Math.max(1.25, (this.w / 2 / Math.max(1, this.unit)) * 0.58));
    const maxY = Math.min(1.25, Math.max(0.85, (this.h / 2 / Math.max(1, this.unit)) * 0.48));
    let revealed = false;

    await Promise.all(
      specs.map(async (spec, idx) => {
        const delay = idx * 0.035;
        const b = new JellyBody(spec.id, BASE_CAST);
        b.isBoot = true;
        b.pos = [...core.pos];
        b.part = 0.16;
        b.size = core.size;
        this.bodies.push(b);
        this.paint(b, spec.flavour);
        this.strand(core, b, core.scale * 0.3, core.scale * 0.2, 0.28);
        this.tweens.to(b, { part: 0.42 }, { duration: 0.34, delay, ease: "back.out" });
        this.become(b, spec.mold, spec.flavour);

        const baseAng = Math.PI / 2 + ((idx + 0.5) / total) * Math.PI * 2;
        await b.fly(totalDur + delay, (t) => {
          const localT = Math.max(0, t - delay);
          const outP = Math.min(1, localT / outDur);
          const backP = Math.max(0, (localT - outDur - holdDur) / backDur);
          const easeOut = 1 - (1 - outP) ** 3;
          const easeBack = backP * backP;
          const radScale = easeOut * (1 - easeBack);
          const spin = baseAng - localT * 2.8 - backP * backP * 1.4;
          if (localT > outDur + holdDur * 0.9 && !revealed) {
            revealed = true;
            onReveal?.();
          }
          return [
            core.pos[0] + Math.cos(spin) * maxR * radScale,
            core.pos[1] + Math.sin(spin) * maxY * radScale,
            core.pos[2] - Math.sin(spin) * 0.45 * radScale + 0.15,
          ];
        });

        if (this.destroyed) return;
        const dir = norm3(sub3(b.at, core.at));
        core.knock(dir.map((v) => v * 0.7), [clamp(b.vel[0] * 0.25, -1.8, 1.8), clamp(b.vel[1] * 0.25, -1.8, 1.8), -0.4], 0.6);
        this.ripple(add3(core.at, dir, core.scale), 0.025 * core.scale);
        jellySound.gulp(b.scale);
        const bi = this.bodies.indexOf(b);
        if (bi > 0) this.bodies.splice(bi, 1);
      })
    );

    if (this.destroyed) return;
    if (!revealed) onReveal?.();
    this.tweens.to(core, { part: 1 }, { duration: 0.55, ease: "elastic.out" });
    core.vel[1] += 2.6 * Math.max(core.scale, 0.5);
    core.squash(-2.2);
    jellySound.boing(0.65, core.scale);
  }

  destroy() {
    this.destroyed = true;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.tweens.clear();
    this.off.forEach((fn) => fn());
    if (this.gl) {
      const gl = this.gl;
      gl.deleteProgram(this.main?.p);
      gl.deleteProgram(this.post?.p);
      gl.deleteTexture(this.vol);
      gl.deleteTexture(this.target);
      gl.deleteBuffer(this.ubo);
      gl.deleteBuffer(this.vbo);
      gl.deleteFramebuffer(this.fbo);
      gl.deleteVertexArray(this.vao);
    }
  }
}
