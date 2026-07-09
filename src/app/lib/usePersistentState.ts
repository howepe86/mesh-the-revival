import { useEffect, useRef, useState } from 'react';
import { storage } from './storage';

interface PersistOptions<T> {
  /** Custom serializer (defaults to JSON.stringify). Needed for Set/Map. */
  serialize?: (value: T) => string;
  /** Custom deserializer (defaults to JSON.parse). */
  deserialize?: (raw: string) => T;
}

/**
 * useState that transparently persists to localStorage.
 *
 * Drop-in replacement for useState — same tuple API — but the value survives
 * page refreshes. This is the first step toward a real backend: today it writes
 * to localStorage, later the same call sites can be swapped for repository
 * reads/writes without changing component code.
 */
export function usePersistentState<T>(
  key: string,
  initialValue: T | (() => T),
  options?: PersistOptions<T>,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const [state, setState] = useState<T>(() => {
    const raw = storage.getRaw(key);
    if (raw == null) {
      return typeof initialValue === 'function'
        ? (initialValue as () => T)()
        : initialValue;
    }
    try {
      return options?.deserialize
        ? options.deserialize(raw)
        : (JSON.parse(raw) as T);
    } catch {
      return typeof initialValue === 'function'
        ? (initialValue as () => T)()
        : initialValue;
    }
  });

  useEffect(() => {
    try {
      const serialized = optionsRef.current?.serialize
        ? optionsRef.current.serialize(state)
        : JSON.stringify(state);
      storage.setRaw(key, serialized);
    } catch {
      // Non-serializable value — skip persistence for this update.
    }
  }, [key, state]);

  return [state, setState];
}

/** Serializer helpers for common non-JSON-native types. */
export const setSerializer = {
  serialize: (value: Set<string>) => JSON.stringify([...value]),
  deserialize: (raw: string) => new Set<string>(JSON.parse(raw) as string[]),
};
