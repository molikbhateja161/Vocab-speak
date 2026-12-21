import { useEffect, useRef } from "react";
import "./SpeechWaves.css";

// Single centered rainbow sound-wave backdrop & calm voice visualizer for the
// speaking page. Flows gently across the vertical center when idle with a
// soft cursor ripple, and responds smoothly to microphone energy when active.

const CENTER_BAND = { y: 0.5, spread: 0.095, alpha: 0.58, speed: 0.75, phase: 2.1 };
const STRANDS = 20;
const STEP = 8; // px between sampled points along each strand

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
  const prev = Math.max(0, i0 - 1);
  const i1 = Math.min(bands.length - 1, i0 + 1);
  const frac = f - i0;
  const center = bands[i0] * (1 - frac) + bands[i1] * frac;
  return (bands[prev] + center * 2 + bands[i1]) * 0.25;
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
    let activeMix = activeRef.current ? 1 : 0; // 0 = idle center wave, 1 = voice visualizer
    let voice = 0; // gently smoothed normalized speech energy 0..1
    let presence = 0; // fade in on mount, 0..1
    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999, power: 0, target: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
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

      // Steady sliding rainbow gradient across the viewport.
      const cycle = Math.max(width * 1.1, 700);
      const shift = (time * 48) % cycle;
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      const stops = 48;
      for (let i = 0; i <= stops; i += 1) {
        const x = (i / stops) * width;
        const hue = (((x - shift) / cycle) * 360 + 350 + 720) % 360;
        gradient.addColorStop(i / stops, `hsl(${hue.toFixed(1)} ${dark ? 88 : 80}% ${dark ? 62 : 54}%)`);
      }

      const bandsData = bandsSourceRef.current?.current;
      const cy = CENTER_BAND.y * height;
      const reach = Math.max(height * CENTER_BAND.spread, 36);
      const bandAlpha = lerp(CENTER_BAND.alpha, 0.84, visEase);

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
          const t = time * CENTER_BAND.speed;

          const lobe = Math.sin(x * 0.0042 - t * 0.9 + CENTER_BAND.phase);
          const swell = 0.35 + 0.65 * Math.abs(lobe);
          const chatter = 0.5 + 0.5 * Math.sin(x * 0.014 - t * 1.5 + CENTER_BAND.phase * 2);
          const carrier = Math.sin(x * 0.01 - t * (1.3 + visEase * voice * 0.65) + off * 1.9 + CENTER_BAND.phase);

          let amp = reach * swell * (0.55 + 0.45 * chatter) * (1 - visEase * 0.25);
          let extraWave = off * reach * 0.35 * lobe * (1 - visEase * 0.4);

          if (visEase > 0.01) {
            const centerDist = Math.abs(uX - 0.5) * 2;
            const spec = sampleSpectrum(bandsData, centerDist * 0.85);
            const taper = Math.pow(Math.sin(uX * Math.PI), 0.78);
            const dynamicHeight = Math.min(height * 0.11, 78);
            const energy = clamp(voice * 0.68 + spec * 0.36, 0, 1);
            const ripple = Math.sin(x * 0.012 - time * (1.9 + voice * 1.4) + off * 1.7);
            amp += visEase * energy * dynamicHeight * taper * 0.85;
            extraWave += visEase * ripple * energy * dynamicHeight * 0.22 * taper * (0.35 + 0.65 * Math.abs(off));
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
      activeMix += (mixGoal - activeMix) * (1 - Math.exp(-dt * 3.6));

      const rawDb = levelSourceRef.current?.current ?? -60;
      const targetVoice = activeRef.current ? Math.pow(clamp((rawDb + 52) / 38, 0, 1), 1.15) : 0;
      const smoothing = targetVoice > voice ? 6.5 : 3.8;
      voice += (targetVoice - voice) * (1 - Math.exp(-dt * smoothing));

      presence += (1 - presence) * (1 - Math.exp(-dt * 1.8));
      draw(dt);
      raf = requestAnimationFrame(frame);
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
