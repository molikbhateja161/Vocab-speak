import { useEffect, useMemo, useRef } from "react";

/**
 * Splits display text into per-word / per-character spans that spring in from
 * the center on boot and squash-and-boing individually on pointer hover.
 */
export default function JigglyText({ text, accentStart = -1, bootStagger = false }) {
  const timersRef = useRef(new WeakMap());
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const words = useMemo(() => {
    const parts = text.split(" ");
    let charIdx = 0;
    const totalChars = text.replace(/\s+/g, "").length;
    const mid = (totalChars - 1) / 2;

    return parts.map((word, wIdx) => {
      const startOffset = charIdx;
      const chars = [...word].map((ch, cIdx) => {
        const globalIdx = startOffset + cIdx;
        const isAccent = accentStart >= 0 && text.indexOf(word, startOffset) >= accentStart;
        const delayMs = bootStagger ? Math.round(Math.abs(globalIdx - mid) * 14) : 0;
        return { ch, globalIdx, isAccent, delayMs };
      });
      charIdx += word.length + 1;
      return { word, wIdx, chars };
    });
  }, [text, accentStart, bootStagger]);

  const triggerBoing = (event) => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const el = event.currentTarget;
    clearTimeout(timersRef.current.get(el));
    const apply = () => {
      if (!mountedRef.current) return;
      el.classList.add("is-boing");
      timersRef.current.set(
        el,
        setTimeout(() => {
          if (mountedRef.current) el.classList.remove("is-boing");
        }, 950)
      );
    };
    if (el.classList.contains("is-boing")) {
      el.classList.remove("is-boing");
      requestAnimationFrame(apply);
    } else {
      apply();
    }
  };

  const clearBoing = (event) => {
    const el = event.currentTarget;
    clearTimeout(timersRef.current.get(el));
    el.classList.remove("is-boing");
  };

  return (
    <span className="jelly-text" aria-hidden="true">
      {words.map((w, idx) => (
        <span key={`${w.word}-${w.wIdx}`} className="jelly-word">
          {w.chars.map((c) => (
            <span
              key={c.globalIdx}
              className={`jelly-char ${c.isAccent ? "is-accent" : ""}`}
              style={bootStagger ? { "--char-delay": `${c.delayMs}ms` } : undefined}
              onPointerEnter={triggerBoing}
              onAnimationEnd={clearBoing}
            >
              {c.ch}
            </span>
          ))}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
