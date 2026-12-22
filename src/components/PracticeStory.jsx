import { useEffect, useRef, useState } from "react";
import GooPill from "./GooPill.jsx";
import JellyScene from "./JellyScene.jsx";
import JigglyText from "./JigglyText.jsx";

const steps = [
  {
    title: "Choose a thought",
    copy: "Pick a category and spin the prompt deck until something catches your attention.",
    thought: "“Should cities make public transit completely free?”",
  },
  {
    title: "Speak it out",
    copy: "Start a timed session. Reveal gentle keyword hints whenever you want momentum.",
    thought: "“Listening live — take a breath and follow your thread.”",
  },
  {
    title: "See the pieces",
    copy: "Review your transcript, pace, pauses, vocabulary, and coaching after the session.",
    thought: "“138 wpm · 2 thoughtful pauses · 5/8 keywords used.”",
  },
];

const STEP_SCROLL_STOPS = [0.1, 0.48, 0.86];

export function stepForScrollProgress(progress) {
  if (progress < 0.28) return 0;
  if (progress < 0.68) return 1;
  return 2;
}

export default function PracticeStory() {
  const [step, setStep] = useState(0);
  const sectionRef = useRef(null);
  const lockTargetRef = useRef(null);
  const current = steps[step];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return undefined;

    let cachedScrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    let lastProgress = "";

    const measure = () => {
      cachedScrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    };

    const updateFromScroll = () => {
      const scrollable = cachedScrollable > 120 ? cachedScrollable : Math.max(0, el.offsetHeight - window.innerHeight);
      if (scrollable <= 120) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const progressStr = progress.toFixed(3);
      if (progressStr !== lastProgress) {
        lastProgress = progressStr;
        el.style.setProperty("--story-progress", progressStr);
      }

      if (lockTargetRef.current) {
        const { step: targetStep, targetTop, expiresAt } = lockTargetRef.current;
        const reached = Math.abs(window.scrollY - targetTop) < 18 || Date.now() > expiresAt;
        if (!reached) {
          setStep((prev) => (prev === targetStep ? prev : targetStep));
          return;
        }
        lockTargetRef.current = null;
      }

      const nextStep = stepForScrollProgress(progress);
      setStep((prev) => (prev === nextStep ? prev : nextStep));
    };

    const onResize = () => {
      measure();
      updateFromScroll();
    };
    const cancelLock = () => {
      lockTargetRef.current = null;
    };

    const ro = typeof window.ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    ro?.observe(el);

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("wheel", cancelLock, { passive: true });
    window.addEventListener("touchstart", cancelLock, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", cancelLock);
      window.removeEventListener("touchstart", cancelLock);
    };
  }, []);

  const chooseStep = (index) => {
    setStep(index);
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (!reduced && scrollable > 120) {
      const targetTop = window.scrollY + el.getBoundingClientRect().top + scrollable * STEP_SCROLL_STOPS[index];
      lockTargetRef.current = { step: index, targetTop, expiresAt: Date.now() + 1200 };
      window.scrollTo?.({ top: targetTop, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="practice-loop"
      className="practice-story"
      aria-labelledby="story-title"
      data-step={step}
    >
      <div className="story-pin">
        <div className="tale">
          <p className="eyebrow">THE PRACTICE LOOP</p>
          <h2 id="story-title" aria-label="From thought to speech.">
            <JigglyText text="From thought to speech." />
          </h2>
          <ol className="story-steps">
            {steps.map((item, index) => {
              const active = step === index;
              return (
                <li key={item.title} className={active ? "on" : ""}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => chooseStep(index)}
                  >
                    <span className="story-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="story-copy">
                      <strong>{item.title}</strong>
                      <span className="story-expand">
                        <small>{item.copy}</small>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="story-stage">
          <div className="wish">
            <GooPill most={34} interactive={false} />
            <p key={step}>{current.thought}</p>
          </div>
          <div className="story-scene">
            <JellyScene
              category={step === 1 ? "world" : step === 2 ? "society" : "tech"}
              mold={step === 1 ? "megaphone" : step === 2 ? "people" : "bulb"}
              split={step === 2}
              active={step === 1}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
