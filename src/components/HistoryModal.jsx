import { useEffect, useState } from "react";
import Modal from "./Modal.jsx";
import SyncedTranscriptPlayer from "./SyncedTranscriptPlayer.jsx";
import { deletePracticeSession, getPracticeSessions } from "../lib/sessionHistory.js";
import { deleteSessionAudio, getCachedAudioIds, getSessionAudio } from "../lib/audioStorage.js";
import { formatDuration } from "../lib/analyzeSpeech.js";
import "./HistoryModal.css";

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default function HistoryModal({ open, onClose, supabase, user }) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cachedIds, setCachedIds] = useState(() => new Set());
  const [expandedAudio, setExpandedAudio] = useState({});

  useEffect(() => {
    if (!open || !supabase || !user) {
      setSessions([]);
      setCachedIds(new Set());
      setExpandedAudio({});
      setError("");
      setLoading(false);
      return undefined;
    }
    let active = true;
    setSessions([]);
    setLoading(true);
    setError("");
    getPracticeSessions(supabase)
      .then(async (rows) => {
        if (!active) return;
        setSessions(rows);
        const found = await getCachedAudioIds(rows.map((row) => row.id));
        if (active) setCachedIds(found);
      })
      .catch((err) => { if (active) setError(err.message || "Could not load your history."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [open, supabase, user]);

  const toggleRecording = async (id) => {
    if (expandedAudio[id]) {
      setExpandedAudio((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      return;
    }
    const cached = await getSessionAudio(id);
    if (cached?.blob) {
      setExpandedAudio((prev) => ({ ...prev, [id]: cached }));
    }
  };

  const removeSession = async (id) => {
    setError("");
    try {
      await deletePracticeSession(supabase, id);
      await deleteSessionAudio(id);
      setSessions((rows) => rows.filter((row) => row.id !== id));
      setCachedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      setExpandedAudio((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    } catch (err) {
      setError(err.message || "Could not delete that session.");
    }
  };

  return (
    <Modal open={open} onClose={onClose} panelClassName="history-modal" title="Practice history">
      <div className="history-heading">
        <div>
          <p className="label-xs">your account</p>
          <h2 className="modal-title">Practice history</h2>
        </div>
        <button className="auth-close" onClick={onClose} aria-label="Close history">×</button>
      </div>
      <p className="modal-text">Your latest 100 saved sessions, newest first.</p>
      {error && <p className="auth-error" role="alert">{error}</p>}
      {loading ? <p className="history-empty">Loading your sessions…</p> : null}
      {!loading && !error && sessions.length === 0 && (
        <p className="history-empty">No saved sessions yet. Your next finished practice will appear here.</p>
      )}
      <div className="history-list">
        {sessions.map((session) => (
          <article className="history-item card card-dim" key={session.id}>
            <div className="history-item-head">
              <div>
                <h3>{session.topic_title}</h3>
                <p className="history-meta">
                  {formatDate(session.created_at)} · {formatDuration(session.duration_seconds)}
                  {session.topic_category ? ` · ${session.topic_category}` : ""}
                </p>
              </div>
              <button className="history-delete" onClick={() => removeSession(session.id)} aria-label={`Delete ${session.topic_title} session`}>
                Delete
              </button>
            </div>
            {session.topic_prompt && <p className="history-prompt">{session.topic_prompt}</p>}
            {session.metrics && (
              <p className="history-meta">
                {session.metrics.wpm ?? "—"} wpm · {session.metrics.fillerTotal ?? 0} transcript fillers
                {session.metrics.audio ? ` · ${session.metrics.audio.pauseCount} estimated pauses` : ""}
              </p>
            )}
            {cachedIds.has(session.id) && (
              <div className="history-audio-row">
                <button
                  type="button"
                  className="history-listen-btn"
                  onClick={() => toggleRecording(session.id)}
                >
                  {expandedAudio[session.id] ? "Hide recording" : "▶ Listen to recording"}
                </button>
              </div>
            )}
            {expandedAudio[session.id] && (
              <div className="history-player-wrap">
                <SyncedTranscriptPlayer
                  audioBlob={expandedAudio[session.id].blob}
                  audioOffsetSeconds={expandedAudio[session.id].offsetSeconds ?? 0}
                  durationSeconds={expandedAudio[session.id].durationSeconds ?? session.duration_seconds}
                  tokens={expandedAudio[session.id].tokens}
                  fallbackTranscript={session.transcript}
                  spark={session.metrics?.audio?.spark ?? null}
                  topicTitle={session.topic_title}
                  hasHeatmapVolumes={Boolean(expandedAudio[session.id].tokens?.some((t) => t.db != null))}
                  enableGlobalShortcuts={false}
                />
              </div>
            )}
            {session.ai_evaluation && (
              <details className="history-transcript">
                <summary>AI feedback · {session.ai_evaluation.score}/100</summary>
                <ul>{session.ai_evaluation.suggestions?.map((suggestion, i) => <li key={i}>{suggestion}</li>)}</ul>
                <p className="history-meta">
                  Model: {session.ai_evaluation.model ?? "unknown"} · rubric {session.ai_evaluation.rubricVersion ?? "unknown"}
                </p>
              </details>
            )}
            {session.transcript ? (
              <details className="history-transcript">
                <summary>View transcript</summary>
                <p>{session.transcript}</p>
              </details>
            ) : <p className="history-no-transcript">No transcript was captured.</p>}
          </article>
        ))}
      </div>
    </Modal>
  );
}
