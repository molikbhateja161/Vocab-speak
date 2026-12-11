export default function WhisperModelStatus({ status, onRetry }) {
  if (!status || status.phase === "idle") return null;

  const label = status.phase === "ready"
    ? "Whisper Base is ready"
    : status.phase === "error"
      ? "Whisper Base needs attention"
      : status.message || "Preparing Whisper Base in the background…";

  return (
    <div className={`whisper-model-status whisper-model-${status.phase}`} role="status" aria-live="polite">
      <span className="whisper-model-status-icon" aria-hidden="true">
        {status.phase === "ready" ? "✓" : status.phase === "error" ? "!" : "◌"}
      </span>
      <div className="whisper-model-status-copy">
        <strong>{label}</strong>
        {status.phase === "error" && <p>{status.message}</p>}
      </div>
      {status.phase === "downloading" && (
        <progress
          className="whisper-model-progress"
          max="100"
          value={status.progress ?? 0}
          aria-label="Whisper Base model download progress"
        />
      )}
      {status.phase === "error" && onRetry && (
        <button className="whisper-model-retry" type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
