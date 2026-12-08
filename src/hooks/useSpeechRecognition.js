import { useCallback, useEffect, useRef, useState } from "react";
import { diffStrippedFillers } from "../lib/analyzeSpeech.js";

const STOP_TIMEOUT_MS = 1500;

function addCounts(target, source) {
  for (const [word, count] of Object.entries(source)) {
    target[word] = (target[word] ?? 0) + count;
  }
}

export function useSpeechRecognition() {
  const [supported] = useState(
    typeof window !== "undefined" && !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  );
  const [listening, setListening] = useState(false);
  const [finalTranscript, setFinalTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [error, setError] = useState(null);
  const recognitionRef = useRef(null);
  const segmentsRef = useRef([]);
  const finalTextRef = useRef("");
  const interimTextRef = useRef("");
  const interimByResultRef = useRef(new Map());
  const strippedFillersRef = useRef({});
  const startedAtRef = useRef(0);
  const stopRequestedRef = useRef(false);
  const stopWaiterRef = useRef(null);

  const snapshot = useCallback(() => ({
    transcript: `${finalTextRef.current} ${interimTextRef.current}`.trim(),
    segments: segmentsRef.current.slice(),
    strippedFillers: { ...strippedFillersRef.current },
  }), []);

  const start = useCallback((startTime, { preserve = false } = {}) => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return false;

    const previous = recognitionRef.current;
    recognitionRef.current = null;
    previous?.abort();

    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;
    startedAtRef.current = startTime ?? performance.now();
    stopRequestedRef.current = false;
    if (!preserve) {
      segmentsRef.current = [];
      finalTextRef.current = "";
      interimTextRef.current = "";
      interimByResultRef.current.clear();
      strippedFillersRef.current = {};
      setFinalTranscript("");
      setInterimTranscript("");
    } else if (interimTextRef.current) {
      // Preserve unfinished text before a reconnect uses a new result index.
      segmentsRef.current.push({
        text: interimTextRef.current,
        endedAt: (performance.now() - startedAtRef.current) / 1000,
      });
      finalTextRef.current = segmentsRef.current.map((part) => part.text).join(" ");
      interimTextRef.current = "";
      setFinalTranscript(finalTextRef.current);
      setInterimTranscript("");
    }
    interimByResultRef.current.clear();
    const finalizedResults = new Set();
    setError(null);

    recognition.onresult = (event) => {
      if (recognitionRef.current !== recognition) return;
      const interim = [];
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const item = event.results[i];
        const text = item[0]?.transcript?.trim();
        if (!text) continue;
        if (item.isFinal) {
          if (finalizedResults.has(i)) continue;
          finalizedResults.add(i);
          addCounts(
            strippedFillersRef.current,
            diffStrippedFillers(interimByResultRef.current.get(i) ?? "", text)
          );
          interimByResultRef.current.delete(i);
          segmentsRef.current.push({
            text,
            endedAt: (performance.now() - startedAtRef.current) / 1000,
          });
        } else {
          interimByResultRef.current.set(i, text);
          interim.push(text);
        }
      }
      finalTextRef.current = segmentsRef.current.map((part) => part.text).join(" ");
      interimTextRef.current = interim.join(" ");
      setFinalTranscript(finalTextRef.current);
      setInterimTranscript(interimTextRef.current);
    };

    recognition.onerror = (event) => {
      if (recognitionRef.current !== recognition) return;
      if (event.error !== "aborted") setError(event.error || "recognition-failed");
      setListening(false);
    };

    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return;
      setListening(false);
      if (stopRequestedRef.current) {
        recognitionRef.current = null;
        const waiter = stopWaiterRef.current;
        stopWaiterRef.current = null;
        waiter?.();
      } else {
        setError((current) => current || "recognition-ended");
      }
    };

    try {
      recognition.start();
      setListening(true);
      return true;
    } catch {
      recognitionRef.current = null;
      setListening(false);
      setError("recognition-start-failed");
      return false;
    }
  }, []);

  const stop = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) {
      setListening(false);
      return Promise.resolve(snapshot());
    }

    stopRequestedRef.current = true;
    setListening(false);
    return new Promise((resolve) => {
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        if (recognitionRef.current === recognition) recognitionRef.current = null;
        stopWaiterRef.current = null;
        resolve(snapshot());
      };
      const timeout = setTimeout(() => {
        try { recognition.abort(); } catch { /* already stopped */ }
        settle();
      }, STOP_TIMEOUT_MS);
      stopWaiterRef.current = settle;
      try {
        recognition.stop();
      } catch {
        settle();
      }
    });
  }, [snapshot]);

  useEffect(() => () => {
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    try { recognition?.abort(); } catch { /* already stopped */ }
    const waiter = stopWaiterRef.current;
    stopWaiterRef.current = null;
    waiter?.();
  }, []);

  const reset = useCallback(() => {
    segmentsRef.current = [];
    finalTextRef.current = "";
    interimTextRef.current = "";
    interimByResultRef.current.clear();
    strippedFillersRef.current = {};
    setFinalTranscript("");
    setInterimTranscript("");
    setError(null);
  }, []);
  const getSegments = useCallback(() => segmentsRef.current.slice(), []);
  const getStrippedFillers = useCallback(() => ({ ...strippedFillersRef.current }), []);
  const getFullTranscript = useCallback(() => snapshot().transcript, [snapshot]);

  return {
    supported,
    listening,
    finalTranscript,
    interimTranscript,
    fullTranscript: `${finalTranscript} ${interimTranscript}`.trim(),
    error,
    connectionState: listening ? "receiving-audio" : error ? "error" : "idle",
    prepare: () => {},
    start,
    stop,
    reset,
    getSegments,
    getStrippedFillers,
    getFullTranscript,
  };
}
