import { useEffect } from "react";

/**
 * Observes `.scroll-reveal` elements within `rootRef` and marks them
 * `.is-revealed` once they enter the viewport (or immediately when reduced
 * motion / missing IntersectionObserver applies).
 */
export function useScrollReveal(rootRef, triggerKey) {
  useEffect(() => {
    const root = rootRef?.current ?? document;
    const nodes = [...root.querySelectorAll(".scroll-reveal")];
    if (!nodes.length) return undefined;

    const reducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || typeof window === "undefined" || typeof window.IntersectionObserver !== "function") {
      nodes.forEach((node) => node.classList.add("is-revealed"));
      return undefined;
    }

    const revealInView = () => {
      const vh = window.innerHeight || 800;
      for (const node of nodes) {
        if (node.classList.contains("is-revealed")) continue;
        const rect = node.getBoundingClientRect();
        if (rect.top <= vh * 0.96 && rect.bottom >= 0) {
          node.classList.add("is-revealed");
          observer.unobserve(node);
        }
      }
    };

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 800)) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    revealInView();

    return () => observer.disconnect();
  }, [rootRef, triggerKey]);
}
