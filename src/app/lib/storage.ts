/**
 * Safe localStorage wrapper.
 *
 * - Works in environments where storage is unavailable (private mode, the Expo
 *   WebView, SSR) by silently degrading to no-ops.
 * - Namespaces every key under `mesh:` and includes a schema version so we can
 *   invalidate stale shapes without collisions.
 */

const NAMESPACE = 'mesh';
const SCHEMA_VERSION = 1;

function buildKey(key: string): string {
  return `${NAMESPACE}:v${SCHEMA_VERSION}:${key}`;
}

function getStore(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    // Touch the store to surface Safari private-mode quota errors early.
    const probe = '__mesh_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

export const storage = {
  getRaw(key: string): string | null {
    const store = getStore();
    if (!store) return null;
    try {
      return store.getItem(buildKey(key));
    } catch {
      return null;
    }
  },

  setRaw(key: string, value: string): void {
    const store = getStore();
    if (!store) return;
    try {
      store.setItem(buildKey(key), value);
    } catch {
      // Quota exceeded or unavailable — ignore, state still lives in memory.
    }
  },

  get<T>(key: string, fallback: T): T {
    const raw = this.getRaw(key);
    if (raw == null) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      this.setRaw(key, JSON.stringify(value));
    } catch {
      // Value not serializable — ignore.
    }
  },

  remove(key: string): void {
    const store = getStore();
    if (!store) return;
    try {
      store.removeItem(buildKey(key));
    } catch {
      // ignore
    }
  },

  isAvailable(): boolean {
    return getStore() !== null;
  },
};

/** Well-known persistence keys, centralized to avoid typos across the app. */
export const StorageKeys = {
  userGroups: 'user-groups',
  userProfile: 'user-profile',
  homeFilters: 'home-filters',
  homeCurrentGroupIndex: 'home-current-group-index',
  seenGroupTitles: 'home-seen-group-titles',
  meshedChats: 'meshed-chats',
  onboarded: 'onboarded',
} as const;
