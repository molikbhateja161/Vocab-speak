import { useEffect, useRef } from "react";
import "./SpeechWaves.css";

// Decorative sound-wave backdrop for the speaking page. Fine rainbow
// strands flow horizontally across the page behind the page content, and swell softly
// around the pointer. It lives on a fixed, non-interactive canvas under the
// content (z-index 0), so it can never cover text, cards or buttons.

const BANDS = [
  { y: 0.08, spread: 0.07, alpha: 0.9, speed: 1, phase: 0 },
  { y: 0.5, spread: 0.11, alpha: 0.4, speed: 0.8, phase: 2.1 },
  { y: 0.93, spread: 0.07, alpha: 0.9, speed: 1.1, phase: 4.2 },
];
const STRANDS = 22;
const STEP = 8; // px between sampled points along each strand

const reduceMotionQuery = () =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

export default function SpeechWaves({ active }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(active);
  const wakeRef = useRef(() => {});

  useEffect(() => {
    activeRef.current = active;
    if (active) wakeRef.current();
  }, [active]);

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
    let level = 0; // 0 = idle drift, 1 = speaking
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
      if (presence <= 0.004) return;

      // Ease the pointer so hover swells glide instead of snapping.
      const follow = 1 - Math.exp(-dt * 5);
      pointer.sx += (pointer.x - pointer.sx) * follow;
      pointer.sy += (pointer.y - pointer.sy) * follow;
      pointer.power += (pointer.target - pointer.power) * (1 - Math.exp(-dt * 3));

      ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Rainbow gradient that slides left to right over time -> colours flow too.
      const cycle = Math.max(width * 1.1, 700);
      const shift = (time * 60) % cycle;
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      const stops = 48;
      for (let i = 0; i <= stops; i += 1) {
        const x = (i / stops) * width;
        const hue = (((x - shift) / cycle) * 360 + 350 + 720) % 360;
        gradient.addColorStop(i / stops, `hsl(${hue.toFixed(1)} ${dark ? 90 : 80}% ${dark ? 62 : 54}%)`);
      }

      const boost = 0.75 + 0.25 * level;
      for (const band of BANDS) {
        const cy = band.y * height;
        const reach = Math.max(height * band.spread, 46) * boost;
        for (let s = 0; s < STRANDS; s += 1) {
          const u = s / (STRANDS - 1); // 0..1 across the strand bundle
          const off = (u - 0.5) * 2;
          ctx.globalAlpha = presence * band.alpha * (0.35 + 0.65 * (1 - Math.abs(off) * 0.6)) * (dark ? 0.8 : 0.9);
          ctx.beginPath();
          for (let x = -STEP; x <= width + STEP; x += STEP) {
            const t = time * band.speed;
            // Envelope: lobes that travel along the page and pinch to nodes.
            const lobe = Math.sin(x * 0.0042 - t * 0.9 + band.phase);
            const swell = 0.35 + 0.65 * Math.abs(lobe);
            const chatter = 0.5 + 0.5 * Math.sin(x * 0.014 - t * 1.7 + band.phase * 2);
            const carrier = Math.sin(x * 0.01 - t * 1.4 + off * 1.9 + band.phase);
            const amp = reach * swell * (0.55 + 0.45 * chatter);
            let y = cy + carrier * amp * (0.47 + 0.65 * Math.abs(off));
            y += off * reach * 0.35 * lobe;

            // Pointer: strands near the cursor gently swell and bow outward.
            if (pointer.power > 0.002) {
              const dx = x - pointer.sx;
              const dy = y - pointer.sy;
              const fall = Math.exp(-(dx * dx + dy * dy) / (2 * 150 * 150)) * pointer.power;
              y += Math.sign(dy || 1) * fall * 34 + carrier * fall * reach * 0.35;
            }
            if (x === -STEP) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = gradient;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      const still = motion?.matches;
      time += still ? 0 : dt;
      const goal = activeRef.current ? 1 : 0;
      level += (goal - level) * (1 - Math.exp(-dt * 2.2));
      presence += (1 - presence) * (1 - Math.exp(-dt * 1.6));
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

  return <canvas ref={canvasRef} className="speech-waves" aria-hidden="true" />;
}
