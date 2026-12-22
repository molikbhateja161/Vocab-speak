import { useEffect, useId, useRef } from "react";

const POINT_STEP = 14;

/**
 * Spring-physics glossy pill backdrop inspired by Jellico's SVG `.goo` shell.
 * Parent element must use `position: relative` (or `fixed`/`sticky`) and `isolation: isolate`.
 */
export default function GooPill({ dark = false, most = Infinity, interactive = true, scrollSag = false, className = "" }) {
  const svgRef = useRef(null);
  const uid = useId().replace(/:/g, "");

  useEffect(() => {
    const svg = svgRef.current;
    const host = svg?.parentElement;
    if (!svg || !host) return undefined;

    const edgePaths = [...svg.querySelectorAll(".edge")];
    const glints = [...svg.querySelectorAll(".glint")];
    const glow = svg.querySelector(".glow");

    let width = 0;
    let height = 0;
    let count = 0;
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let nx = new Float32Array(0);
    let ny = new Float32Array(0);
    let disp = new Float32Array(0);
    let vel = new Float32Array(0);
    let topRange = [0, 1];
    let lowRange = [0, 1];
    let rafId = 0;
    let lastTime = 0;
    let stillFrames = 0;

    const pointer = { x: -999, y: -999, vx: 0, vy: 0, over: false };
    const reducedMotion = () =>
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const buildLine = (start, end, inset, closed) => {
      if (!count) return "";
      const fmt = (val) => val.toFixed(1);
      const getX = (idx) => {
        const i = ((idx % count) + count) % count;
        return px[i] + nx[i] * (disp[i] - inset);
      };
      const getY = (idx) => {
        const i = ((idx % count) + count) % count;
        return py[i] + ny[i] * (disp[i] - inset);
      };
      let d = closed
        ? `M${fmt((getX(start) + getX(start - 1)) / 2)} ${fmt((getY(start) + getY(start - 1)) / 2)}`
        : `M${fmt(getX(start))} ${fmt(getY(start))}`;
      for (let i = start; i < end; i++) {
        d += `Q${fmt(getX(i))} ${fmt(getY(i))} ${fmt((getX(i) + getX(i + 1)) / 2)} ${fmt((getY(i) + getY(i + 1)) / 2)}`;
      }
      return closed ? `${d}Z` : d;
    };

    const draw = () => {
      if (!count) return;
      const outline = buildLine(0, count, 0, true);
      for (const path of edgePaths) path.setAttribute("d", outline);

      const inset = Math.min(10, height * 0.16);
      const [topStart, topEnd] = topRange;
      const split = topStart + Math.round((topEnd - topStart) * 0.84);
      glints[0]?.setAttribute("d", buildLine(topStart, split, inset, false));
      glints[1]?.setAttribute("d", buildLine(Math.max(split + 1, topEnd - 1), topEnd + 1, inset, false));
      glow?.setAttribute(
        "d",
        buildLine(lowRange[0], Math.max(lowRange[1], lowRange[0] + 1), inset * 0.8, false)
      );
    };

    const layout = () => {
      const w = host.offsetWidth;
      const h = host.offsetHeight;
      if (!w || !h || (w === width && h === height)) return;
      width = w;
      height = h;

      const radius = Math.min(w, h, most * 2) / 2;
      const straightX = Math.max(0, w - 2 * radius);
      const straightY = Math.max(0, h - 2 * radius);
      const arc = (Math.PI * radius) / 2;
      const segs = [straightX, arc, straightY, arc, straightX, arc, straightY, arc];
      const perim = segs.reduce((sum, s) => sum + s, 0);
      const nextCount = Math.max(16, Math.round(perim / POINT_STEP));
      const keepDisp = count === nextCount ? disp : null;

      count = nextCount;
      px = new Float32Array(count);
      py = new Float32Array(count);
      nx = new Float32Array(count);
      ny = new Float32Array(count);
      disp = keepDisp ?? new Float32Array(count);
      vel = new Float32Array(count);

      const setArc = (idx, cx, cy, angle) => {
        nx[idx] = Math.cos(angle);
        ny[idx] = Math.sin(angle);
        px[idx] = cx + radius * nx[idx];
        py[idx] = cy + radius * ny[idx];
      };
      const setEdge = (idx, x, y, nrmX, nrmY) => {
        px[idx] = x;
        py[idx] = y;
        nx[idx] = nrmX;
        ny[idx] = nrmY;
      };

      for (let i = 0; i < count; i++) {
        let s = (i / count) * perim;
        let seg = 0;
        while (seg < 7 && s > segs[seg]) s -= segs[seg++];
        const theta = arc ? (s / arc) * (Math.PI / 2) : 0;
        if (seg === 0) setEdge(i, radius + s, 0, 0, -1);
        else if (seg === 1) setArc(i, w - radius, radius, theta - Math.PI / 2);
        else if (seg === 2) setEdge(i, w, radius + s, 1, 0);
        else if (seg === 3) setArc(i, w - radius, h - radius, theta);
        else if (seg === 4) setEdge(i, w - radius - s, h, 0, 1);
        else if (seg === 5) setArc(i, radius, h - radius, theta + Math.PI / 2);
        else if (seg === 6) setEdge(i, 0, h - radius - s, -1, 0);
        else setArc(i, radius, radius, theta + Math.PI);
      }

      const toIdx = (len) => Math.round((len / perim) * count);
      const lowOffset = straightX > 300 ? 0.34 : 0.04;
      topRange = [-toIdx(arc * 0.76), toIdx(Math.min(straightX * 0.46, 170))];
      lowRange = [
        toIdx(straightX + arc * 2 + straightY + straightX * lowOffset),
        toIdx(straightX + arc * 2 + straightY + straightX * lowOffset + Math.min(straightX * 0.56, 230)),
      ];
      draw();
    };

    const tick = (now) => {
      rafId = 0;
      if (pendingScrollDelta !== 0) {
        const sag = -pendingScrollDelta * 0.95;
        pendingScrollDelta = 0;
        for (let i = 0; i < count; i++) {
          vel[i] += ny[i] * sag;
        }
      }
      const dtMs = lastTime ? Math.min(32, now - lastTime) : 16;
      lastTime = now;
      const steps = Math.min(4, Math.max(1, Math.round(dtMs / 8.3)));
      const subDt = 1 / 120;
      let energy = 0;

      for (let s = 0; s < steps; s++) {
        for (let i = 0; i < count; i++) {
          const prev = disp[i ? i - 1 : count - 1];
          const next = disp[i < count - 1 ? i + 1 : 0];
          let force = -460 * disp[i] + 1500 * (prev + next - 2 * disp[i]) - 8.5 * vel[i];
          if (pointer.over) {
            const d2 = (px[i] - pointer.x) ** 2 + (py[i] - pointer.y) ** 2;
            if (d2 < 8500) {
              const weight = Math.exp(-d2 / 1400);
              force += weight * (1650 + 55 * (pointer.vx * nx[i] + pointer.vy * ny[i]));
            }
          }
          vel[i] += force * subDt;
        }
        for (let i = 0; i < count; i++) {
          disp[i] = Math.max(-height * 0.25, Math.min(height * 0.25, disp[i] + vel[i] * subDt));
        }
      }
      pointer.vx *= 0.7;
      pointer.vy *= 0.7;

      for (let i = 0; i < count; i++) {
        energy = Math.max(energy, Math.abs(vel[i]) + (pointer.over ? 0 : Math.abs(disp[i]) * 8));
      }
      draw();

      if (energy < 1.2 && ++stillFrames > 12) {
        lastTime = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      stillFrames = 0;
      if (count && !rafId && !reducedMotion()) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    let pendingScrollDelta = 0;
    let cachedRect = null;
    const invalidateRect = () => { cachedRect = null; };
    const toLocal = (event) => {
      const rect = cachedRect || (cachedRect = host.getBoundingClientRect());
      return [
        (event.clientX - rect.left) * (width / (rect.width || 1)),
        (event.clientY - rect.top) * (height / (rect.height || 1)),
      ];
    };

    const onMove = (event) => {
      if (!interactive || event.pointerType === "touch") return;
      const [lx, ly] = toLocal(event);
      if (lx > -36 && ly > -36 && lx < width + 36 && ly < height + 36) {
        if (pointer.x > -900) {
          pointer.vx = lx - pointer.x;
          pointer.vy = ly - pointer.y;
        }
        pointer.x = lx;
        pointer.y = ly;
        pointer.over = true;
        wake();
      } else {
        pointer.over = false;
        pointer.x = -999;
        pointer.y = -999;
      }
    };

    const onLeave = () => {
      pointer.over = false;
      wake();
    };

    const onDown = (event) => {
      if (!interactive) return;
      const [lx, ly] = toLocal(event);
      for (let i = 0; i < count; i++) {
        const d2 = (px[i] - lx) ** 2 + (py[i] - ly) ** 2;
        vel[i] += -210 * Math.exp(-d2 / (2 * 34 * 34));
      }
      wake();
    };

    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const onScroll = () => {
      cachedRect = null;
      if (!scrollSag || !count || reducedMotion()) return;
      const y = window.scrollY;
      const delta = Math.max(-120, Math.min(120, y - lastScrollY));
      lastScrollY = y;
      if (Math.abs(delta) < 1) return;
      pendingScrollDelta = Math.max(-120, Math.min(120, pendingScrollDelta + delta));
      wake();
    };

    let layoutRaf = 0;
    const scheduleLayout = () => {
      cachedRect = null;
      if (!layoutRaf) {
        layoutRaf = requestAnimationFrame(() => {
          layoutRaf = 0;
          layout();
        });
      }
    };
    const ro = typeof window.ResizeObserver === "function" ? new ResizeObserver(scheduleLayout) : null;
    ro?.observe(host);
    window.addEventListener("resize", scheduleLayout, { passive: true });
    layout();

    if (interactive) {
      host.addEventListener("pointerdown", onDown);
      host.addEventListener("pointerleave", onLeave);
      window.addEventListener("pointermove", onMove, { passive: true });
    }
    if (scrollSag) {
      window.addEventListener("scroll", onScroll, { passive: true });
    } else if (interactive) {
      window.addEventListener("scroll", invalidateRect, { passive: true });
    }

    return () => {
      ro?.disconnect();
      if (layoutRaf) cancelAnimationFrame(layoutRaf);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", scheduleLayout);
      if (!scrollSag && interactive) {
        window.removeEventListener("scroll", invalidateRect);
      }
      if (interactive) {
        host.removeEventListener("pointerdown", onDown);
        host.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("pointermove", onMove);
      }
      if (scrollSag) {
        window.removeEventListener("scroll", onScroll);
      }
    };
  }, [most, interactive, scrollSag]);

  return (
    <svg
      ref={svgRef}
      className={`goo ${dark ? "dark" : ""} ${className}`.trim()}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="s0" />
          <stop offset="0.55" className="s1" />
          <stop offset="1" className="s2" />
        </linearGradient>
        <clipPath id={`${uid}c`}>
          <path className="edge" />
        </clipPath>
      </defs>
      <path className="edge flesh" fill={`url(#${uid}g)`} />
      <g clipPath={`url(#${uid}c)`}>
        <path className="edge rim wide" />
        <path className="edge rim" />
      </g>
      <path className="glow" />
      <path className="glint" />
      <path className="glint" />
    </svg>
  );
}
