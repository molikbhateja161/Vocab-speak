import { useEffect, useRef } from "react";

const FAVICON_PALETTES = {
  all: { hi: "#ffc2d1", mid: "#ef1f52", deep: "#9b0b34" },
  personal: { hi: "#ffc2d1", mid: "#ef1f52", deep: "#9b0b34" },
  history: { hi: "#ffe1ba", mid: "#e86b1c", deep: "#8c3500" },
  society: { hi: "#e8d2ff", mid: "#8f35e6", deep: "#4e118e" },
  tech: { hi: "#cae6ff", mid: "#0b7df0", deep: "#06448e" },
  world: { hi: "#baf9ea", mid: "#00b096", deep: "#005c4d" },
  business: { hi: "#fff0b3", mid: "#e09a00", deep: "#8a5600" },
};

const SIZE = 64;
const FRAME_MS = 85; // ~12 fps: crisp motion without spamming browser tab favicon IPC

function drawJellyFrame(ctx, t, palette, activeSession) {
  ctx.clearRect(0, 0, SIZE, SIZE);

  // Subtle squish-and-stretch breathing (conserves area smoothly)
  const breath = Math.sin(t * (activeSession ? 4.4 : 2.6));
  const sx = 1 + breath * 0.065;
  const sy = 1 / sx;
  const bobY = Math.sin(t * (activeSession ? 4.4 : 2.6) - 0.7) * 2.1;

  // Periodic cute quick blink every ~4s
  const blinkPhase = t % 4.2;
  const blinkOpen = blinkPhase < 3.92
    ? 1
    : Math.abs(Math.cos(((blinkPhase - 3.92) / 0.28) * Math.PI));

  // Optional active-session aura pulse
  if (activeSession) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2 + 1, 29 + pulse * 1.6, 0, Math.PI * 2);
    ctx.strokeStyle = palette.mid;
    ctx.globalAlpha = 0.28 + pulse * 0.25;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  ctx.save();
  ctx.translate(SIZE / 2, SIZE / 2 + 2 + bobY);
  ctx.scale(sx, sy);

  const rx = 25;
  const ry = 24;
  const grad = ctx.createRadialGradient(-rx * 0.28, -ry * 0.42, 3, 0, 0, rx * 1.15);
  grad.addColorStop(0, palette.hi);
  grad.addColorStop(0.5, palette.mid);
  grad.addColorStop(1, palette.deep);

  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Top-left glossy jelly highlight
  ctx.save();
  ctx.translate(-8.5, -14);
  ctx.rotate(-0.42);
  ctx.beginPath();
  ctx.ellipse(0, 0, 8.5, 4.2, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(-16.2, -7.8, 2.1, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.54)";
  ctx.fill();

  // Expressive eyes looking slightly around
  const gazeX = Math.sin(t * 1.15) * 1.4;
  const eyeRy = Math.max(0.7, 4.4 * blinkOpen);
  for (const dir of [-1, 1]) {
    const ex = dir * 7.2 + gazeX;
    const ey = -0.5;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 3.4, eyeRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#2b0411";
    ctx.fill();

    if (blinkOpen > 0.45) {
      ctx.beginPath();
      ctx.arc(ex - 1.1, ey - 1.6, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    }
  }

  ctx.restore();
}

export function useAnimatedFavicon({ category = "all", active = false } = {}) {
  const stateRef = useRef({ category, active });
  stateRef.current = { category, active };

  useEffect(() => {
    if (typeof document === "undefined" || typeof window === "undefined") return undefined;

    const motionQuery = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    const canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    let ctx = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return undefined;

    const getLink = () => {
      let link = document.querySelector('link[rel~="icon"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      return link;
    };

    const startTime = performance.now();
    let timer = 0;

    const renderFrame = (elapsedSec) => {
      const { category: cat, active: isActive } = stateRef.current;
      const palette = FAVICON_PALETTES[cat] || FAVICON_PALETTES.all;
      drawJellyFrame(ctx, elapsedSec, palette, isActive);
      const link = getLink();
      link.type = "image/png";
      link.href = canvas.toDataURL("image/png");
    };

    const startLoop = () => {
      if (timer || document.hidden || motionQuery?.matches) {
        renderFrame(0);
        return;
      }
      renderFrame((performance.now() - startTime) / 1000);
      timer = window.setInterval(() => {
        if (document.hidden || motionQuery?.matches) return;
        renderFrame((performance.now() - startTime) / 1000);
      }, FRAME_MS);
    };

    const stopLoop = () => {
      if (timer) {
        clearInterval(timer);
        timer = 0;
      }
    };

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const onMotionChange = () => {
      stopLoop();
      startLoop();
    };

    startLoop();
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery?.addEventListener?.("change", onMotionChange);

    return () => {
      stopLoop();
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, []);
}
