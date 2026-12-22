import { useEffect, useRef, useState } from "react";

export default function SceneSelect({
  id,
  label,
  value,
  onChange,
  options = [],
  disabled = false,
}) {
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);

  const selected = options.find((opt) => opt.value === value) ?? options[0] ?? { value: "", label: "" };

  useEffect(() => {
    if (disabled && open) setOpen(false);
  }, [disabled, open]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggleOpen = () => {
    if (disabled) return;
    if (!open && wrapRef.current && typeof window !== "undefined") {
      const rect = wrapRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setFlipUp(spaceBelow < 240 && rect.top > 240);
    }
    setOpen((prev) => !prev);
  };

  const choose = (nextValue) => {
    setOpen(false);
    if (nextValue !== value) {
      onChange?.(nextValue);
    }
    triggerRef.current?.focus();
  };

  const onTriggerKeyDown = (event) => {
    if (disabled) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        toggleOpen();
        return;
      }
      const idx = options.findIndex((opt) => opt.value === value);
      if (idx >= 0 && options.length > 0) {
        const delta = event.key === "ArrowDown" ? 1 : -1;
        const nextIdx = (idx + delta + options.length) % options.length;
        onChange?.(options[nextIdx].value);
      }
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`scene-select-chip ${open ? "is-open" : ""} ${flipUp ? "is-flip-up" : ""} ${disabled ? "is-disabled" : ""}`}
    >
      <button
        ref={triggerRef}
        type="button"
        className="scene-select-trigger"
        disabled={disabled}
        aria-label={label ? `${label}: ${selected.label}` : selected.label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        onClick={toggleOpen}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="scene-select-value">{selected.label}</span>
        <svg
          className="scene-select-chevron"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6.25L8 10.25L12 6.25"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <select
        id={id}
        className="scene-select-native"
        value={value}
        disabled={disabled}
        tabIndex={-1}
        onChange={(event) => onChange?.(event.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {open && (
        <ul
          id={`${id}-menu`}
          role="listbox"
          className={`scene-select-menu ${flipUp ? "is-up" : ""}`}
          aria-label={selected.label}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`scene-select-option ${isSelected ? "is-selected" : ""}`}
                  onClick={() => choose(opt.value)}
                >
                  <span className="scene-select-option-label">{opt.label}</span>
                  <span className="scene-select-option-dot" aria-hidden="true">
                    {isSelected ? "✓" : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
