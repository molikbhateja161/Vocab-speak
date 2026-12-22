import { useEffect, useState } from "react";
import Modal from "./Modal.jsx";
import "./SettingsModal.css";

export default function SettingsModal({
  open,
  onClose,
  geminiApiKey,
  onSaveGeminiApiKey,
  groqApiKey,
  onSaveGroqApiKey,
}) {
  const [geminiDraft, setGeminiDraft] = useState(geminiApiKey || "");
  const [groqDraft, setGroqDraft] = useState(groqApiKey || "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) {
      setGeminiDraft(geminiApiKey || "");
      setGroqDraft(groqApiKey || "");
      setSaved(false);
    }
  }, [open, geminiApiKey, groqApiKey]);

  const save = (event) => {
    event.preventDefault();
    onSaveGeminiApiKey(geminiDraft.trim());
    onSaveGroqApiKey(groqDraft.trim());
    setSaved(true);
  };

  return (
    <Modal open={open} onClose={onClose} title="Settings">
      <h3 className="modal-title">Settings</h3>
      <form onSubmit={save} className="settings-key-form">
        <label className="label-xs" htmlFor="gemini-api-key">Gemini API key</label>
        <input
          id="gemini-api-key"
          type="password"
          autoComplete="off"
          spellCheck="false"
          value={geminiDraft}
          onChange={(event) => { setGeminiDraft(event.target.value); setSaved(false); }}
          placeholder="Optional personal Gemini key"
          className="input"
        />
        <label className="label-xs" htmlFor="groq-api-key">Groq API key</label>
        <input
          id="groq-api-key"
          type="password"
          autoComplete="off"
          spellCheck="false"
          value={groqDraft}
          onChange={(event) => { setGroqDraft(event.target.value); setSaved(false); }}
          placeholder="Optional personal Groq key"
          className="input"
        />
        <p className="modal-text settings-key-note">
          The app's server-side Gemini and Groq keys are used by default. Add a personal key here to override the app key for this page session; personal keys stay in memory and clear when the page reloads or closes. Gemini is used for Gemini Transcribe 1 transcription and coaching feedback. Groq is used for Groq Whisper transcription. Neither personal key is saved to your account.
        </p>
        {saved && <p className="settings-saved" role="status">API key updated for this page session.</p>}
        <div className="settings-actions">
          <button type="button" className="btn-ghost" onClick={onClose}>Close</button>
          {(geminiApiKey || groqApiKey) && (
            <button type="button" className="btn-ghost" onClick={() => {
              setGeminiDraft("");
              setGroqDraft("");
              onSaveGeminiApiKey("");
              onSaveGroqApiKey("");
              setSaved(true);
            }}>
              Remove keys
            </button>
          )}
          <button type="submit" className="btn-primary">Save key</button>
        </div>
      </form>
    </Modal>
  );
}
