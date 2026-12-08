import { useEffect, useRef } from "react";
import "./SpeechWaves.css";

// Decorative sound-wave backdrop for the speaking session. Fine rainbow
// strands flow from top to bottom behind the page content, and swell softly
// around the pointer. It lives on a fixed, non-interactive canvas under the
// content (z-index 0), so it can never cover text, cards or buttons.

const BANDS = [
  { x: 0.1, spread: 0.13, alpha: 1, speed: 1, phase: 0 },
  { x: 0.5, spread: 0.16, alpha: 0.4, speed: 0.8, phase: 2.1 },
  { x: 0.9, spread: 0.13, alpha: 1, speed: 1.1, phase: 4.2 },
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
    let level = 0; // fade in/out, 0..1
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
      if (level <= 0.004) return;

      // Ease the pointer so hover swells glide instead of snapping.
      const follow = 1 - Math.exp(-dt * 5);
      pointer.sx += (pointer.x - pointer.sx) * follow;
      pointer.sy += (pointer.y - pointer.sy) * follow;
      pointer.power += (pointer.target - pointer.power) * (1 - Math.exp(-dt * 3));

      ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Rainbow gradient that slides downward over time -> colours flow too.
      const cycle = Math.max(height * 1.4, 600);
      const shift = (time * 60) % cycle;
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      const stops = 48;
      for (let i = 0; i <= stops; i += 1) {
        const y = (i / stops) * height;
        const hue = (((y - shift) / cycle) * 360 + 350 + 720) % 360;
        gradient.addColorStop(i / stops, `hsl(${hue.toFixed(1)} ${dark ? 90 : 78}% ${dark ? 62 : 55}%)`);
      }

      for (const band of BANDS) {
        const cx = band.x * width;
        const reach = Math.max(width * band.spread, 60);
        for (let s = 0; s < STRANDS; s += 1) {
          const u = s / (STRANDS - 1); // 0..1 across the strand bundle
          const off = (u - 0.5) * 2;
          ctx.globalAlpha = level * band.alpha * (0.35 + 0.65 * (1 - Math.abs(off) * 0.6)) * (dark ? 0.8 : 1);
          ctx.beginPath();
          for (let y = -STEP; y <= height + STEP; y += STEP) {
            const t = time * band.speed;
            // Envelope: lobes that travel downward and pinch to nodes.
            const lobe = Math.sin(y * 0.0045 - t * 0.9 + band.phase);
            const swell = 0.35 + 0.65 * Math.abs(lobe);
            const chatter = 0.5 + 0.5 * Math.sin(y * 0.016 - t * 1.7 + band.phase * 2);
            const carrier = Math.sin(y * 0.011 - t * 1.4 + off * 1.9 + band.phase);
            let amp = reach * swell * (0.55 + 0.45 * chatter);
            let x = cx + carrier * amp * (0.35 + 0.65 * Math.abs(off) + 0.12) * (off < 0 ? 1 : 1);
            x += off * reach * 0.35 * lobe;

            // Pointer: strands near the cursor gently swell and bow outward.
            if (pointer.power > 0.002) {
              const dx = x - pointer.sx;
              const dy = y - pointer.sy;
              const fall = Math.exp(-(dx * dx + dy * dy) / (2 * 150 * 150)) * pointer.power;
              x += Math.sign(dx || 1) * fall * 38 + carrier * fall * reach * 0.35;
            }
            if (y === -STEP) ctx.moveTo(x, y); else ctx.lineTo(x, y);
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
      if (Math.abs(goal - level) < 0.003) level = goal;
      draw(dt);
      if (activeRef.current || level > 0) raf = requestAnimationFrame(frame);
      else last = 0;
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
      } else if (activeRef.current || level > 0) wake();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    if (activeRef.current) wake();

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
