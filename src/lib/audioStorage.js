// On-device IndexedDB store for recent session audio blobs and synced word
// timelines so saved sessions in HistoryModal can be replayed locally without
// uploading voice recordings to any backend.

const DB_NAME = "vocabSpeak.audioCache";
const STORE_NAME = "recordings";
const DB_VERSION = 1;
const MAX_CACHED_SESSIONS = 15;

export function isAudioCacheSupported() {
  return typeof indexedDB !== "undefined";
}

function openCacheDb() {
  if (!isAudioCacheSupported()) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
          store.createIndex("createdAt", "createdAt", { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function pruneOldRecordings(store, maxCount = MAX_CACHED_SESSIONS) {
  try {
    const index = store.index("createdAt");
    const keys = [];
    const req = index.openCursor(null, "prev");
    req.onsuccess = () => {
      const cursor = req.result;
      if (cursor) {
        keys.push(cursor.primaryKey);
        cursor.continue();
      } else if (keys.length > maxCount) {
        for (const staleKey of keys.slice(maxCount)) {
          store.delete(staleKey);
        }
      }
    };
  } catch { /* ignore pruning errors */ }
}

export async function saveSessionAudio(entry) {
  if (!entry?.id || !entry?.blob?.size) return false;
  const db = await openCacheDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.put({
        id: entry.id,
        blob: entry.blob,
        durationSeconds: entry.durationSeconds ?? 0,
        offsetSeconds: entry.offsetSeconds ?? 0,
        tokens: Array.isArray(entry.tokens) ? entry.tokens : null,
        transcript: entry.transcript ?? "",
        createdAt: entry.createdAt ?? Date.now(),
      });
      pruneOldRecordings(store);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

export async function getSessionAudio(id) {
  if (!id) return null;
  const db = await openCacheDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => {
        db.close();
        resolve(req.result ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function getCachedAudioIds(ids) {
  const unique = [...new Set((ids ?? []).filter(Boolean))];
  if (!unique.length) return new Set();
  const db = await openCacheDb();
  if (!db) return new Set();
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const found = new Set();
      let remaining = unique.length;
      for (const id of unique) {
        const req = store.count(id);
        req.onsuccess = () => {
          if (req.result > 0) found.add(id);
          if (--remaining === 0) {
            db.close();
            resolve(found);
          }
        };
        req.onerror = () => {
          if (--remaining === 0) {
            db.close();
            resolve(found);
          }
        };
      }
    } catch {
      db.close();
      resolve(new Set());
    }
  });
}

export async function deleteSessionAudio(id) {
  if (!id) return;
  const db = await openCacheDb();
  if (!db) return;
  await new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); resolve(); };
    } catch {
      db.close();
      resolve();
    }
  });
}
