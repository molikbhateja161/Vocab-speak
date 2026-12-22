import { useEffect, useRef } from "react";
import "./SpeechWaves.css";

// Single centered rainbow sound-wave backdrop & calm voice visualizer for the
// speaking page. Flows gently across the vertical center when idle with a
// soft cursor ripple, and responds smoothly to microphone energy when active.

const CENTER_BAND = { y: 0.5, spread: 0.095, alpha: 0.58, speed: 0.72, phase: 2.1 };
const STRANDS = 20;
const STEP = 10; // px between sampled points along each strand

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

const reduceMotionQuery = () =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

function sampleSpectrum(bands, pos) {
  if (!bands?.length) return 0;
  const f = clamp(pos, 0, 1) * (bands.length - 1);
  const i0 = Math.floor(f);
  const p2 = Math.max(0, i0 - 2);
  const p1 = Math.max(0, i0 - 1);
  const n1 = Math.min(bands.length - 1, i0 + 1);
  const n2 = Math.min(bands.length - 1, i0 + 2);
  const frac = f - i0;
  const center = bands[i0] * (1 - frac) + bands[n1] * frac;
  // Wide 5-tap Gaussian-like blend keeps spectral envelopes fluid along X.
  return (bands[p2] * 0.1 + bands[p1] * 0.22 + center * 0.36 + bands[n1] * 0.22 + bands[n2] * 0.1);
}

export default function SpeechWaves({ active = false, levelRef = null, bandsRef = null }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(active);
  const levelSourceRef = useRef(levelRef);
  const bandsSourceRef = useRef(bandsRef);
  const wakeRef = useRef(() => {});

  useEffect(() => {
    activeRef.current = active;
    if (active) wakeRef.current();
  }, [active]);

  useEffect(() => {
    levelSourceRef.current = levelRef;
  }, [levelRef]);

  useEffect(() => {
    bandsSourceRef.current = bandsRef;
  }, [bandsRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined; // no canvas support (e.g. test DOM)
    const motion = reduceMotionQuery();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let time = 0;
    let wavePhase = 0; // monotonically integrated phase (prevents jitter when voice changes)
    let visPhase = 0;
    let activeMix = activeRef.current ? 1 : 0; // 0 = idle center wave, 1 = voice visualizer
    let voice = 0; // gently smoothed normalized speech energy 0..1
    let presence = 0; // fade in on mount, 0..1
    const smoothBands = new Float32Array(32);
    let cachedGrad = null;
    let cachedGradKey = "";
    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999, power: 0, target: 0 };

    const resize = () => {
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (nextW === width && nextH === height && nextDpr === dpr) return;
      dpr = nextDpr;
      width = nextW;
      height = nextH;
      cachedGrad = null;
      cachedGradKey = "";
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      if (pointer.sx < -999) {
        pointer.sx = e.clientX;
        pointer.sy = e.clientY;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.target = 1;
    };
    const onLeave = () => { pointer.target = 0; };

    const draw = (dt) => {
      const dark = document.documentElement.dataset.theme === "dark";
      ctx.clearRect(0, 0, width, height);
      if (presence <= 0.004 || !width || !height) return;

      const follow = 1 - Math.exp(-dt * 5.5);
      pointer.sx += (pointer.x - pointer.sx) * follow;
      pointer.sy += (pointer.y - pointer.sy) * follow;
      pointer.power += (pointer.target - pointer.power) * (1 - Math.exp(-dt * 3.5));

      const still = Boolean(motion?.matches);
      const visEase = activeMix * activeMix * (3 - 2 * activeMix);
      const hoverStrength = pointer.power * (1 - visEase * 0.65) * (still ? 0 : 1);

      ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
      ctx.lineWidth = 1.4 + visEase * voice * 0.45;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Steady sliding rainbow gradient across the viewport (cached every ~3px of phase shift).
      const cycle = Math.max(width * 1.1, 700);
      const shift = (time * 48) % cycle;
      const shiftBucket = Math.floor(shift / 3);
      const gradKey = `${width}:${dark ? 1 : 0}:${shiftBucket}`;
      if (!cachedGrad || cachedGradKey !== gradKey) {
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        const stops = 48;
        const snappedShift = shiftBucket * 3;
        for (let i = 0; i <= stops; i += 1) {
          const x = (i / stops) * width;
          const hue = (((x - snappedShift) / cycle) * 360 + 350 + 720) % 360;
          gradient.addColorStop(i / stops, `hsl(${hue.toFixed(1)} ${dark ? 88 : 80}% ${dark ? 62 : 54}%)`);
        }
        cachedGrad = gradient;
        cachedGradKey = gradKey;
      }
      const gradient = cachedGrad;

      const bandsData = smoothBands;
      const cy = CENTER_BAND.y * height;
      const reach = Math.max(height * CENTER_BAND.spread, 36);
      const bandAlpha = lerp(CENTER_BAND.alpha, 0.8, visEase);

      for (let s = 0; s < STRANDS; s += 1) {
        const u = s / (STRANDS - 1);
        const off = (u - 0.5) * 2;
        ctx.globalAlpha =
          presence *
          bandAlpha *
          (0.32 + 0.68 * (1 - Math.abs(off) * 0.58)) *
          (dark ? 0.82 : 0.92);
        ctx.beginPath();

        for (let x = -STEP; x <= width + STEP; x += STEP) {
          const uX = clamp(x / Math.max(width, 1), 0, 1);

          const lobe = Math.sin(x * 0.0042 - time * CENTER_BAND.speed * 0.9 + CENTER_BAND.phase);
          const swell = 0.35 + 0.65 * Math.abs(lobe);
          const chatter = 0.5 + 0.5 * Math.sin(x * 0.0088 - wavePhase * 0.85 + CENTER_BAND.phase * 2);
          const carrier = Math.sin(x * 0.0076 - wavePhase + off * 1.65 + CENTER_BAND.phase);

          let amp = reach * swell * (0.62 + 0.38 * chatter) * (1 - visEase * 0.18);
          let extraWave = off * reach * 0.34 * lobe * (1 - visEase * 0.3);

          if (visEase > 0.01) {
            const centerDist = Math.abs(uX - 0.5) * 2;
            const spec = sampleSpectrum(bandsData, centerDist * 0.82);
            const taper = Math.pow(Math.sin(uX * Math.PI), 0.9);
            const dynamicHeight = Math.min(height * 0.095, 68);
            const energy = clamp(voice * 0.78 + spec * 0.24, 0, 1);
            const rollingWave = Math.sin(x * 0.0056 - visPhase + off * 1.3);
            amp += visEase * energy * dynamicHeight * taper * 0.88;
            extraWave += visEase * rollingWave * energy * dynamicHeight * 0.28 * taper * (0.4 + 0.6 * Math.abs(off));
          }

          if (hoverStrength > 0.002) {
            const dx = x - pointer.sx;
            const dy = cy - pointer.sy;
            const gauss = Math.exp(-(dx * dx) / (2 * 165 * 165) - (dy * dy) / (2 * 140 * 140)) * hoverStrength;
            amp *= 1 + 0.25 * gauss;
            extraWave += Math.tanh(dy / 90) * gauss * 12 + Math.sin(dx * 0.024 - time * 3.2) * gauss * 4;
          }

          const y = cy + carrier * amp * (0.47 + 0.65 * Math.abs(off)) + extraWave;
          if (x === -STEP) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = gradient;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      const still = Boolean(motion?.matches);
      time += still ? 0 : dt;

      const mixGoal = activeRef.current ? 1 : 0;
      activeMix += (mixGoal - activeMix) * (1 - Math.exp(-dt * 2.8));

      const rawDb = levelSourceRef.current?.current ?? -60;
      const targetVoice = activeRef.current ? Math.pow(clamp((rawDb + 50) / 36, 0, 1), 1.3) : 0;
      const smoothing = targetVoice > voice ? 3.2 : 1.7;
      voice += (targetVoice - voice) * (1 - Math.exp(-dt * smoothing));

      const rawBands = bandsSourceRef.current?.current;
      for (let i = 0; i < smoothBands.length; i += 1) {
        const goal = activeRef.current && rawBands ? rawBands[i] || 0 : 0;
        const rate = goal > smoothBands[i] ? 3.8 : 2.1;
        smoothBands[i] += (goal - smoothBands[i]) * (1 - Math.exp(-dt * rate));
      }

      if (!still) {
        wavePhase += dt * (CENTER_BAND.speed * 1.15 + activeMix * voice * 0.32);
        visPhase += dt * (0.95 + voice * 0.42);
      }

      presence += (1 - presence) * (1 - Math.exp(-dt * 1.8));
      draw(dt);
      const settled = still && presence > 0.995 && Math.abs(activeMix - mixGoal) < 0.005 && voice < 0.005;
      if (!settled) {
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (!raf && !document.hidden) raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
      } else wake();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    wake();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      wakeRef.current = () => {};
    };
  }, []);

  return <canvas ref={canvasRef} className={`speech-waves ${active ? "is-visualizer" : ""}`} aria-hidden="true" />;
}
