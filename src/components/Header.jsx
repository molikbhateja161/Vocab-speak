import { useRef } from "react";
import "./Header.css";
import GooPill from "./GooPill.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header({
  onOpenCustomTopics,
  onOpenSettings,
  onHome,
  onOpenDeck = onHome,
  onOpenTech,
  onOpenLoop,
  onOpenAccount,
  onOpenHistory,
  user,
  streak,
  theme = "light",
  onToggleTheme = () => {},
}) {
  const beadRef = useRef(null);

  const moveBead = (target) => {
    const el = beadRef.current;
    if (!el || !target) return;
    const l = target.offsetLeft;
    const r = l + target.offsetWidth;
    const hidden = parseFloat(el.style.opacity || "0") < 0.1;

    if (hidden) {
      el.dataset.snap = "1";
      el.style.setProperty("--l", `${l}px`);
      el.style.setProperty("--r", `${r}px`);
      void el.offsetWidth;
      delete el.dataset.snap;
    } else {
      const prevL = parseFloat(el.style.getPropertyValue("--l") || "0");
      el.dataset.dir = l >= prevL ? "right" : "left";
      el.style.setProperty("--l", `${l}px`);
      el.style.setProperty("--r", `${r}px`);
    }
    el.style.opacity = "1";
    el.style.transform = "scale(1)";
  };

  const hideBead = () => {
    const el = beadRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "scale(0.72)";
  };

  return (
    <header className="site-header nav">
      <GooPill scrollSag />
      <div className="header-inner">
        <button className="logo logo-home" type="button" onClick={onHome} aria-label="Vocab Speak home">
          <span className="logo-mark" aria-hidden="true">V</span>
          <span className="logo-text">
            <span className="logo-name">vocab speak</span>
          </span>
        </button>

        <nav
          className="header-nav"
          aria-label="Main navigation"
          onPointerLeave={hideBead}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) hideBead();
          }}
        >
          <span
            ref={beadRef}
            className="bead"
            aria-hidden="true"
            style={{ "--l": "0px", "--r": "0px", opacity: 0, transform: "scale(0.72)" }}
          />
          <button
            type="button"
            className="header-link"
            onPointerEnter={(e) => moveBead(e.currentTarget)}
            onFocus={(e) => moveBead(e.currentTarget)}
            onClick={onOpenDeck}
          >
            Prompt deck
          </button>
          <button
            type="button"
            className="header-link"
            onPointerEnter={(e) => moveBead(e.currentTarget)}
            onFocus={(e) => moveBead(e.currentTarget)}
            onClick={onOpenTech}
          >
            Tech practice
          </button>
          <button
            type="button"
            className="header-link"
            onPointerEnter={(e) => moveBead(e.currentTarget)}
            onFocus={(e) => moveBead(e.currentTarget)}
            onClick={onOpenCustomTopics}
          >
            My prompts <span aria-hidden="true">＋</span>
          </button>
          {onOpenLoop && (
            <button
              type="button"
              className="header-link header-link--loop"
              onPointerEnter={(e) => moveBead(e.currentTarget)}
              onFocus={(e) => moveBead(e.currentTarget)}
              onClick={onOpenLoop}
            >
              How it works
            </button>
          )}
          {user && (
            <button
              type="button"
              className="header-link"
              onPointerEnter={(e) => moveBead(e.currentTarget)}
              onFocus={(e) => moveBead(e.currentTarget)}
              onClick={onOpenHistory}
            >
              History
            </button>
          )}
        </nav>

        <div className="header-actions">
          {streak > 0 && (
            <span className="streak-badge" aria-label={`${streak} day practice streak`}>
              <span aria-hidden="true">✳</span> {streak} day{streak === 1 ? "" : "s"}
            </span>
          )}
          <button type="button" className="header-settings" aria-label="Settings" onClick={onOpenSettings}>
            <span aria-hidden="true">⚙</span><span>Settings</span>
          </button>
          <button type="button" className="header-account-btn cta" onClick={onOpenAccount}>
            <GooPill dark />
            <span className="account-avatar" aria-hidden="true">
              {user ? user.email?.[0]?.toUpperCase() : "↗"}
            </span>
            <span className="account-label">{user ? user.email : "Sign in"}</span>
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
