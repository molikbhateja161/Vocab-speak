import "./ThemeToggle.css";

export default function ThemeToggle({ theme, onToggle }) {
  const dark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`theme-toggle${dark ? " is-dark" : ""}`}
      onClick={onToggle}
    >
      <span className="theme-toggle-icon theme-toggle-sun" aria-hidden="true">☀</span>
      <span className="theme-toggle-icon theme-toggle-moon" aria-hidden="true">☾</span>
      <span className="theme-toggle-thumb" aria-hidden="true" />
    </button>
  );
}
