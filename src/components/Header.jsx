import "./Header.css";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header({ onOpenCustomTopics, onOpenSettings, onHome, onOpenAccount, onOpenHistory, user, streak, theme = "light", onToggleTheme = () => {} }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="logo logo-home" type="button" onClick={onHome} aria-label="Vocab Speak home">
          <span className="logo-mark">V</span>
          <span className="logo-text">
            <span className="logo-name">vocab speak</span>
            <span className="logo-sub">a little more fluent, every day</span>
          </span>
        </button>

        <nav className="header-nav" aria-label="Main navigation">
          <button className="header-link" onClick={onHome}>Prompt deck</button>
          <button className="header-link" onClick={onOpenCustomTopics}>
            My prompts <span aria-hidden="true">＋</span>
          </button>
          {user && <button className="header-link" onClick={onOpenHistory}>History</button>}
        </nav>

        <div className="header-actions">
          {streak > 0 && (
            <span className="streak-badge" aria-label={`${streak} day practice streak`}>
              <span aria-hidden="true">✳</span> {streak} day{streak === 1 ? "" : "s"}
            </span>
          )}
          <button className="header-settings" onClick={onOpenSettings}>
            <span aria-hidden="true">⚙</span><span>Settings</span>
          </button>
          <button className="header-account-btn" onClick={onOpenAccount}>
            <span className="account-avatar" aria-hidden="true">
              {user ? user.email?.[0]?.toUpperCase() : "↗"}
            </span>
            <span>{user ? user.email : "Sign in"}</span>
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
