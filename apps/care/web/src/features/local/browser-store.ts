"use client";

import { useMemo, useSyncExternalStore } from "react";

/** Fictional local UI state only. No credentials or real clinical records belong here. */
export function createBrowserStore<T>(
  key: string,
  initial: T,
  decode: (value: unknown) => T,
) {
  const initialRaw = JSON.stringify(initial);
  let memory = initialRaw;
  let memoryOnly = false;
  const listeners = new Set<() => void>();
  const snapshot = () => {
    if (typeof window === "undefined") return initialRaw;
    if (memoryOnly) return memory;
    try {
      return localStorage.getItem(key) ?? memory;
    } catch {
      return memory;
    }
  };
  const read = () => {
    try {
      return decode(JSON.parse(snapshot()));
    } catch {
      return initial;
    }
  };
  const write = (next: T) => {
    memory = JSON.stringify(next);
    let persisted = false;
    try {
      localStorage.setItem(key, memory);
      persisted = true;
      memoryOnly = false;
    } catch {
      memoryOnly = true;
      /* Private/restricted browsers keep this session usable in memory. */
    }
    listeners.forEach((notify) => notify());
    return persisted;
  };
  const subscribe = (notify: () => void) => {
    listeners.add(notify);
    const changed = (event: StorageEvent) => {
      if (event.key === key || event.key === null) notify();
    };
    if (typeof window !== "undefined")
      window.addEventListener("storage", changed);
    return () => {
      listeners.delete(notify);
      if (typeof window !== "undefined")
        window.removeEventListener("storage", changed);
    };
  };
  return {
    read,
    write,
    subscribe,
    snapshot,
    serverSnapshot: () => initialRaw,
    update: (change: (current: T) => T) => write(change(read())),
    useHydrated() {
      return useSyncExternalStore(
        () => () => {},
        () => true,
        () => false,
      );
    },
    useValue() {
      const raw = useSyncExternalStore(subscribe, snapshot, () => initialRaw);
      return useMemo(() => {
        try {
          return decode(JSON.parse(raw));
        } catch {
          return initial;
        }
      }, [raw]);
    },
  };
}
