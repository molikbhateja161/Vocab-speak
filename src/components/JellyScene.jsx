import { useEffect, useRef, useState } from "react";
import { JellicoSceneController } from "../lib/jellicoEngine.js";
import { CATEGORY_PRESETS, FLAVOURS } from "../lib/jellicoShapes.js";

const STABLE_FALLBACK_SLOTS = [
  [20, 24],
  [80, 24],
  [22, 76],
  [14, 50],
  [86, 50],
  [73, 77],
  [50, 14],
  [45, 86],
];

function readBackdrop(hostEl, category) {
  const isDark = typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";
  if (hostEl && typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
    const val = window.getComputedStyle(hostEl).getPropertyValue("--milk").trim();
    if (val.startsWith("#")) return { milk: val, isDark };
  }
  const preset = CATEGORY_PRESETS[category] || CATEGORY_PRESETS.all;
  const pal = FLAVOURS[preset.flavour] || FLAVOURS.strawberry;
  return { milk: isDark ? "#2e0f1c" : pal.milk, isDark };
}

export default function JellyScene({
  category = "personal",
  mold,
  active = false,
  split = false,
  splitLabels = [],
  picking = false,
  landed = false,
  intro = false,
  onIntroDone,
  levelRef,
  onSelect,
}) {
  const hostRef = useRef(null);
  const ctrlRef = useRef(null);
  const wordRefs = useRef([]);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [fallback, setFallback] = useState(false);

  const shouldSplit = split || splitLabels.length > 0;
  const splitLabelsKey = splitLabels.join("\u0000");

  const syncSplitWords = (positions) => {
    if (!positions?.length) return;
    positions.forEach((item, idx) => {
      const el = wordRefs.current[idx];
      if (!el) return;
      if (el.dataset.anchored !== "1") {
        el.style.left = "0px";
        el.style.top = "0px";
        el.dataset.anchored = "1";
      }
      const x = Math.round(item.x * 4) / 4;
      const y = Math.round(item.y * 4) / 4;
      const scale = Math.round(Math.max(0.35, Math.min(1, item.part || 1)) * 100) / 100;
      const opacity = Math.round(Math.max(0, Math.min(1, ((item.part || 1) - 0.2) / 0.6)) * 50) / 50;
      const transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      if (el.dataset.lastTx !== transform) {
        el.style.transform = transform;
        el.dataset.lastTx = transform;
      }
      const opStr = String(opacity);
      if (el.dataset.lastOp !== opStr) {
        el.style.opacity = opStr;
        el.dataset.lastOp = opStr;
      }
    });
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    let ctrl = null;
    const runIntro = !!intro;
    try {
      const { milk, isDark } = readBackdrop(host, category);
      ctrl = new JellicoSceneController(canvas, {
        milk,
        dark: isDark,
        levelRef,
        onSelect,
        intro: runIntro,
        onSplitFrame: syncSplitWords,
      });
      if (!ctrl.gl && !ctrl.ctx2d) {
        ctrl.destroy();
        ctrl = null;
        setFallback(true);
        if (runIntro) onIntroDone?.();
      } else {
        ctrlRef.current = ctrl;
        if (mold) {
          const preset = CATEGORY_PRESETS[category] || CATEGORY_PRESETS.all;
          ctrl.setMold(mold, preset.flavour);
        } else {
          ctrl.setCategory(category);
        }
        ctrl.setSplit(shouldSplit, splitLabels);
        ctrl.setActive(active);
        ctrl.setPaused(paused);
        ctrl.setSound(sound);
        if (runIntro) ctrl.playIntro(() => onIntroDone?.());
      }
    } catch {
      ctrl?.destroy();
      ctrl = null;
      setFallback(true);
      if (runIntro) onIntroDone?.();
    }

    const themeObs =
      typeof MutationObserver === "function"
        ? new MutationObserver(() => {
            if (!ctrlRef.current) return;
            const { milk, isDark } = readBackdrop(hostRef.current, category);
            ctrlRef.current.setBackdrop(milk, isDark);
          })
        : null;
    themeObs?.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    let pendingDelta = 0;
    let scrollRaf = 0;
    const flushScroll = () => {
      scrollRaf = 0;
      const delta = Math.max(-120, Math.min(120, pendingDelta));
      pendingDelta = 0;
      if (Math.abs(delta) > 0.5) {
        ctrlRef.current?.scrollDrag(delta * 0.0028);
      }
    };
    const onScroll = () => {
      if (!ctrlRef.current) return;
      const y = window.scrollY;
      pendingDelta += y - lastScrollY;
      lastScrollY = y;
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(flushScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      themeObs?.disconnect();
      ctrlRef.current = null;
      ctrl?.destroy();
      canvas.remove();
    };
    // Mount WebGL2 / Canvas2D controller once per JellyScene instance
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const ctrl = ctrlRef.current;
    if (!ctrl) return;
    const preset = CATEGORY_PRESETS[category] || CATEGORY_PRESETS.all;
    if (mold) ctrl.setMold(mold, preset.flavour);
    else ctrl.setCategory(category);
    const { milk, isDark } = readBackdrop(hostRef.current, category);
    ctrl.setBackdrop(milk, isDark);
  }, [category, mold]);

  useEffect(() => {
    ctrlRef.current?.setSplit(shouldSplit, splitLabels);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldSplit, splitLabelsKey]);

  useEffect(() => {
    ctrlRef.current?.setActive(active);
  }, [active]);

  useEffect(() => {
    ctrlRef.current?.setPicking(picking);
  }, [picking]);

  useEffect(() => {
    if (landed) ctrlRef.current?.celebratePick();
  }, [landed]);

  useEffect(() => {
    ctrlRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    ctrlRef.current?.setSound(sound);
  }, [sound]);

  useEffect(() => {
    if (ctrlRef.current) ctrlRef.current.levelRef = levelRef;
  }, [levelRef]);

  return (
    <div className="jelly-scene-wrap" data-jelly-category={category}>
      <div
        className={`jelly-scene ${fallback ? "jelly-fallback" : ""}`}
        ref={hostRef}
        role="img"
        aria-label="Interactive jelly speaking mascot"
      />
      {splitLabels.length > 0 && (
        <div className="jelly-split-words" aria-live="polite" aria-label="Divided jelly keywords">
          {splitLabels.slice(0, 8).map((word, idx) => {
            const [fx, fy] = STABLE_FALLBACK_SLOTS[idx % STABLE_FALLBACK_SLOTS.length];
            const flavour = ["strawberry", "blueberry", "grape", "mint", "orange", "strawberry"][idx % 6];
            return (
              <span
                key={`${word}-${idx}`}
                ref={(el) => { wordRefs.current[idx] = el; }}
                className={`jelly-split-word is-${flavour}`}
                style={{ left: `${fx}%`, top: `${fy}%` }}
              >
                {word}
              </span>
            );
          })}
        </div>
      )}
      <div className="knobs">
        <button
          type="button"
          className="jelly-sound"
          onClick={() => setSound((s) => !s)}
          aria-label={sound ? "Mute jelly sounds" : "Enable jelly sounds"}
          aria-pressed={sound}
          title={sound ? "Turn sound off" : "Turn sound on"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M11 5L6 9H3v6h3l5 4V5z" />
            {sound ? (
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
            ) : (
              <path d="M16 9l5 6M21 9l-5 6" />
            )}
          </svg>
        </button>
        <button
          type="button"
          className="jelly-pause"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume animation" : "Pause animation"}
          aria-pressed={paused}
          title={paused ? "Move again" : "Hold still"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {paused ? (
              <path d="M8 5l11 7-11 7V5z" />
            ) : (
              <>
                <path d="M8 5v14" />
                <path d="M16 5v14" />
              </>
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
