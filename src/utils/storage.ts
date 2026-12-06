import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

export function loadStored<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveStored(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or a full quota — keep the in-memory value.
  }
}

/** File records stay current. Saved likes are kept. Old copies with other ids are dropped. */
export function mergeFileContent<T extends { id: string }>(
  source: T[],
  stored: T[],
  overlay?: (saved: T, sourceItem: T) => T,
): T[] {
  const byId = new Map(stored.map((item) => [item.id, item]));
  const sourceIds = new Set(source.map((item) => item.id));
  const seeded = source.map((item) => {
    const saved = byId.get(item.id);
    return saved && overlay ? overlay(saved, item) : item;
  });
  const extras = stored.filter((item) => {
    if (sourceIds.has(item.id)) return false;
    return 'isGuestUpload' in item && Boolean((item as { isGuestUpload?: boolean }).isGuestUpload);
  });
  return [...extras, ...seeded];
}

/** Seed lists follow the data file. Matching saved fields can overlay them. */
export function useLiveList<T extends { id: string }>(
  source: T[],
  key: string,
  overlay?: (saved: T, sourceItem: T) => T,
): [T[], Dispatch<SetStateAction<T[]>>] {
  const [value, setValue] = useState<T[]>(() => {
    const stored = loadStored<T[] | null>(key, null);
    if (!stored) return source;
    if (import.meta.env.DEV) return mergeFileContent(source, stored, overlay);
    return stored;
  });

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    setValue((current) => mergeFileContent(source, current, overlay));
  }, [source, overlay]);

  useEffect(() => {
    saveStored(key, value);
  }, [key, value]);

  return [value, setValue];
}
