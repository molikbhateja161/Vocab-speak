import { formatDuration } from "../lib/analyzeSpeech.js";
import "./TimerRing.css";

export default function TimerRing({ elapsedSeconds, targetSeconds, listening }) {
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(elapsedSeconds / targetSeconds, 1);
  const pastTarget = elapsedSeconds >= targetSeconds;
  const offset = circumference * (1 - progress);

  return (
    <div className="timer-ring" aria-label={`Elapsed ${formatDuration(elapsedSeconds)} of ${formatDuration(targetSeconds)}`}>
      <svg width="200" height="200" viewBox="0 0 200 200" className="timer-svg">
        <circle cx="100" cy="100" r={radius} fill="none" stroke="var(--line-soft)" strokeWidth="10" />
        <circle
          className="timer-ring-progress"
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke={pastTarget ? "var(--amber)" : "var(--coral)"}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: offset }}
        />
      </svg>
      <div className="timer-center">
        <div className={`timer-dot ${listening ? "is-listening" : ""}`} />
        <span className="timer-time">{formatDuration(elapsedSeconds)}</span>
        <span className="timer-goal">
          {pastTarget ? "goal reached" : `of ${formatDuration(targetSeconds)} goal`}
        </span>
      </div>
    </div>
  );
}
