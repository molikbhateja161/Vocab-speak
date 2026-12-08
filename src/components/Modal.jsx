import { useEffect, useRef, useState } from "react";
import "./Modal.css";

// Must match the .is-closing animation durations in Modal.css.
const EXIT_MS = 200;

// Shared modal shell (replaces the per-modal AnimatePresence wrappers).
// Keeps the panel mounted for EXIT_MS after `open` flips false so the
// closing animation can play, then unmounts it.
export default function Modal({ open, onClose, panelClassName = "", title = "Dialog", children }) {
  const [render, setRender] = useState(open);
  const [closing, setClosing] = useState(false);
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!render || !open) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusable = () => [...panel.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]'
    )];
    (focusable()[0] ?? panel).focus();
    const keydown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
      }
      if (event.key === "Tab") {
        const elements = focusable();
        const first = elements[0] ?? panel;
        const last = elements.at(-1) ?? panel;
        if (!elements.length || (event.shiftKey &&
          (document.activeElement === first || !panel.contains(document.activeElement)))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey &&
          (document.activeElement === last || !panel.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.removeEventListener("keydown", keydown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [render, open]);

  useEffect(() => {
    if (open) {
      setRender(true);
      setClosing(false);
      return;
    }
    if (!render) return;
    setClosing(true);
    const t = setTimeout(() => {
      setRender(false);
      setClosing(false);
    }, EXIT_MS);
    return () => clearTimeout(t);
  }, [open, render]);

  if (!render) return null;

  return (
    <div className={`modal-backdrop ${closing ? "is-closing" : ""}`} onClick={onClose}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={`modal-panel ${panelClassName} ${closing ? "is-closing" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
