const DB_NAME = "si_export_cms_db";
const DB_VERSION = 1;
const STORE_NAME = "kv";
const SYNC_CHANNEL = "si_export_cms_sync";
const PING_KEY = "si_export_cms_ping";

let cachedDbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (cachedDbPromise) return cachedDbPromise;
  cachedDbPromise = new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      cachedDbPromise = null;
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onclose = () => {
        cachedDbPromise = null;
      };
      db.onversionchange = () => {
        db.close();
        cachedDbPromise = null;
      };
      resolve(db);
    };
    req.onerror = () => {
      cachedDbPromise = null;
      reject(req.error ?? new Error("Failed to open IndexedDB"));
    };
    req.onblocked = () => {
      cachedDbPromise = null;
      reject(new Error("IndexedDB blocked"));
    };
  });
  return cachedDbPromise;
}

async function idbGet<T>(key: string): Promise<T | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB get failed"));
  });
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("IndexedDB put failed"));
    tx.onabort = () => reject(tx.error ?? new Error("IndexedDB transaction aborted"));
  });
}

async function idbDelete(key: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("IndexedDB delete failed"));
  });
}

/**
 * Frees up browser localStorage by removing legacy si_export_cms_v* entries
 * that used to fill the 5 MB quota on mobile browsers.
 */
export function purgeLegacyLocalStorageKeys(preserveKey?: string) {
  if (typeof window === "undefined") return;
  try {
    const toRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith("si_export_cms_v") && k !== preserveKey) {
        toRemove.push(k);
      }
    }
    for (const k of toRemove) {
      window.localStorage.removeItem(k);
    }
  } catch {
    // ignore storage access errors
  }
}

function broadcastSyncPing(key: string) {
  if (typeof window === "undefined") return;
  const stamp = `${key}:${Date.now()}`;
  try {
    if ("BroadcastChannel" in window) {
      const ch = new BroadcastChannel(SYNC_CHANNEL);
      ch.postMessage(stamp);
      ch.close();
    }
  } catch {
    // ignore
  }
  try {
    window.localStorage.setItem(PING_KEY, stamp);
  } catch {
    // ignore
  }
}

/**
 * Loads CMS config from IndexedDB (large quota, hundreds of MB+), seamlessly
 * migrating any existing localStorage data and cleaning up legacy keys.
 */
export async function loadCmsConfig<T>(key: string): Promise<T | null> {
  purgeLegacyLocalStorageKeys(key);

  try {
    const fromIdb = await idbGet<T>(key);
    if (fromIdb) {
      // Remove duplicate copy from localStorage once safely in IndexedDB
      try {
        window.localStorage.removeItem(key);
      } catch {
        // ignore
      }
      return fromIdb;
    }
  } catch {
    // Fallback to localStorage below
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as T;
      try {
        await idbSet(key, parsed);
        window.localStorage.removeItem(key);
      } catch {
        // Keep in localStorage if IDB unavailable
      }
      return parsed;
    }
  } catch {
    // ignore
  }

  return null;
}

/**
 * Persists CMS config into IndexedDB (with automatic fallback to localStorage
 * only if IndexedDB is unavailable), then notifies other open tabs.
 */
export async function saveCmsConfig<T>(key: string, value: T): Promise<void> {
  purgeLegacyLocalStorageKeys();

  try {
    await idbSet(key, value);
    // Ensure old localStorage copy is cleared so it doesn't bloat the 5MB quota
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
    broadcastSyncPing(key);
    return;
  } catch {
    // Fallback to localStorage only if IndexedDB itself fails (e.g., private mode restriction)
    window.localStorage.setItem(key, JSON.stringify(value));
    broadcastSyncPing(key);
  }
}

export async function deleteCmsConfig(key: string): Promise<void> {
  purgeLegacyLocalStorageKeys();
  try {
    await idbDelete(key);
  } catch {
    // ignore
  }
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
  broadcastSyncPing(key);
}

/**
 * Subscribes to cross-tab CMS updates via BroadcastChannel + localStorage ping.
 */
export function subscribeCmsSync(key: string, onUpdate: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const onStorage = (e: StorageEvent) => {
    if (
      (e.key === PING_KEY && e.newValue?.startsWith(`${key}:`)) ||
      e.key === key
    ) {
      onUpdate();
    }
  };
  window.addEventListener("storage", onStorage);

  let channel: BroadcastChannel | null = null;
  try {
    if ("BroadcastChannel" in window) {
      channel = new BroadcastChannel(SYNC_CHANNEL);
      channel.onmessage = (ev) => {
        if (typeof ev.data === "string" && ev.data.startsWith(`${key}:`)) {
          onUpdate();
        }
      };
    }
  } catch {
    channel = null;
  }

  return () => {
    window.removeEventListener("storage", onStorage);
    if (channel) {
      try {
        channel.close();
      } catch {
        // ignore
      }
    }
  };
}
