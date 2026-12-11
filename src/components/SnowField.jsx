import { useEffect, useRef } from "react";
import "./SnowField.css";

// Sparse falling snow for the prompt deck and results pages. One fixed,
// click-through canvas sits over the stage and is clipped to that area, so the
// header and footer stay clear. Nothing in the animation loop touches React
// state or the DOM.

const MAX_PARTICLES = 90;
const AREA_PER_PARTICLE = 21000;

function makeParticle(width, height, randomY = true) {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -12 - Math.random() * 40,
    r: 1 + Math.random() * 1.5, // 1px..2.5px radius
    fall: 14 + Math.random() * 22, // px per second, downward
    sway: 6 + Math.random() * 16, // horizontal drift amplitude in px
    swaySpeed: 0.15 + Math.random() * 0.35,
    fade: 0.25 + Math.random() * 0.55, // fade cycles per second ÷ 2π-ish
    phase: Math.random() * Math.PI * 2,
    baseX: 0,
  };
}

export default function SnowField({ targetRef, isSpeaking = false }) {
  const canvasRef = useRef(null);
  const speakingRef = useRef(isSpeaking);

  useEffect(() => {
    speakingRef.current = isSpeaking;
    targetRef.current?.classList.toggle("snow-speaking", isSpeaking);
    return () => targetRef.current?.classList.remove("snow-speaking");
  }, [isSpeaking, targetRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const target = targetRef.current;
    if (!canvas || !target) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let width = 0;
    let height = 0;
    let clipTop = 0;
    let clipBottom = 0;
    let capRects = [];
    let rectDirty = true;
    let particles = [];
    let raf = 0;
    let last = 0;
    let time = 0;
    let speed = 1; // eased between 1 and 1.5 while speaking
    let visible = true;
    let presence = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wanted = Math.min(MAX_PARTICLES, Math.max(18, Math.round((width * height) / AREA_PER_PARTICLE)));
      while (particles.length < wanted) particles.push(makeParticle(width, height));
      particles.length = wanted;
      rectDirty = true;
    };
    const markDirty = () => { rectDirty = true; };

    const draw = (dt) => {
      if (rectDirty) {
        const rect = target.getBoundingClientRect();
        clipTop = Math.max(0, rect.top);
        clipBottom = Math.min(height, rect.bottom);
        capRects = [...target.querySelectorAll(
          ".home-hero, .category-picker, .topic-card, .aside-card, .stats-head, .stat-block, .stats-panel > .card"
        )].map((tile) => tile.getBoundingClientRect());
        rectDirty = false;
      }
      ctx.clearRect(0, 0, width, height);
      if (clipBottom <= clipTop) return;

      const dark = document.documentElement.dataset.theme === "dark";
      speed += ((speakingRef.current ? 1.5 : 1) - speed) * (1 - Math.exp(-dt * 3));
      presence += (1 - presence) * (1 - Math.exp(-dt * 1.4));

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, clipTop, width, clipBottom - clipTop);
      ctx.clip();
      for (const p of particles) {
        p.y += p.fall * speed * dt;
        if (p.y > height + 12) {
          Object.assign(p, makeParticle(width, height, false));
        }
        const x = p.x + Math.sin(time * p.swaySpeed + p.phase) * p.sway;
        // Smooth sine fade so a speck never pops in or out.
        const alpha = (0.08 + 0.44 * (0.5 + 0.5 * Math.sin(time * p.fade + p.phase))) * presence;
        if (!dark) {
          // On the silver background, add a faint slate halo so white specks stay visible.
          ctx.fillStyle = `rgba(100, 116, 139, ${(alpha * 0.45).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, p.y, p.r + 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Draw the snow ledge after the flakes so it rests on top of each tile's
      // border, even when that tile clips its own contents with overflow:hidden.
      for (const rect of capRects) {
        if (rect.width < 48 || rect.top < clipTop - 12 || rect.top > clipBottom) continue;
        const inset = Math.min(18, rect.width * 0.08);
        const left = rect.left + inset;
        const right = rect.right - inset;
        const span = right - left;
        if (span < 24) continue;

        ctx.beginPath();
        ctx.moveTo(left, rect.top + 1);
        ctx.lineTo(left, rect.top - 3);
        ctx.bezierCurveTo(left + span * 0.08, rect.top - 8, left + span * 0.15, rect.top + 1, left + span * 0.24, rect.top - 4);
        ctx.bezierCurveTo(left + span * 0.32, rect.top - 9, left + span * 0.39, rect.top + 1, left + span * 0.5, rect.top - 3);
        ctx.bezierCurveTo(left + span * 0.62, rect.top - 9, left + span * 0.69, rect.top + 1, left + span * 0.77, rect.top - 4);
        ctx.bezierCurveTo(left + span * 0.86, rect.top - 9, left + span * 0.93, rect.top, right, rect.top - 3);
        ctx.lineTo(right, rect.top + 2);
        ctx.closePath();

        const ledge = ctx.createLinearGradient(0, rect.top - 9, 0, rect.top + 2);
        ledge.addColorStop(0, "rgba(255, 255, 255, 0.96)");
        ledge.addColorStop(1, dark ? "rgba(226, 232, 240, 0.72)" : "rgba(226, 232, 240, 0.84)");
        ctx.fillStyle = ledge;
        ctx.shadowColor = dark ? "rgba(255, 255, 255, 0.38)" : "rgba(100, 116, 139, 0.2)";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
      }
      ctx.restore();
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.05); // clamp tab-switch jumps
      last = now;
      if (!reduceMotion) time += dt;
      draw(reduceMotion ? 0 : dt);
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf && visible && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else wake();
    };

    resize();
    const resizeObserver = new ResizeObserver(markDirty);
    resizeObserver.observe(target);
    const mutationObserver = new MutationObserver(markDirty);
    mutationObserver.observe(target, {
      attributes: true,
      attributeFilter: ["class"],
      characterData: true,
      childList: true,
      subtree: true,
    });
    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) wake();
    });
    intersection.observe(target);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", markDirty, { passive: true });
    target.addEventListener("animationend", markDirty);
    target.addEventListener("transitionend", markDirty);
    document.addEventListener("visibilitychange", onVisibility);
    wake();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", markDirty);
      target.removeEventListener("animationend", markDirty);
      target.removeEventListener("transitionend", markDirty);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [targetRef]);

  return <canvas ref={canvasRef} className="snow-field" aria-hidden="true" />;
}
