'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type ProgressStatus = 'in-progress' | 'done';
export type ProgressMap = Record<string, ProgressStatus>;

export const ROADMAP_PROGRESS_KEY = 'awesome-dsa:roadmap-progress';

const VALID = new Set<ProgressStatus>(['in-progress', 'done']);

export const parseProgress = (raw: string | null): ProgressMap => {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return Object.fromEntries(
      Object.entries(parsed).filter(([, value]) =>
        VALID.has(value as ProgressStatus)
      )
    ) as ProgressMap;
  } catch {
    return {};
  }
};

export const loadProgress = (
  storage: Pick<Storage, 'getItem'> | null
): ProgressMap =>
  storage ? parseProgress(storage.getItem(ROADMAP_PROGRESS_KEY)) : {};

export const saveProgress = (
  progress: ProgressMap,
  storage: Pick<Storage, 'setItem'> | null
): void => {
  storage?.setItem(ROADMAP_PROGRESS_KEY, JSON.stringify(progress));
};

/* ---- external store over localStorage ---- */

const EMPTY: ProgressMap = {};

let cache: { raw: string | null; map: ProgressMap } = {
  raw: null,
  map: EMPTY,
};

const listeners = new Set<() => void>();

const notify = (): void => {
  for (const listener of listeners) listener();
};

const getSnapshot = (): ProgressMap => {
  const raw = window.localStorage.getItem(ROADMAP_PROGRESS_KEY);
  if (raw !== cache.raw) {
    cache = { raw, map: parseProgress(raw) };
  }
  return cache.map;
};

const getServerSnapshot = (): ProgressMap => EMPTY;

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
};

export interface RoadmapProgressApi {
  progress: ProgressMap;
  statusOf: (id: string) => ProgressStatus | undefined;
  setStatus: (id: string, status: ProgressStatus | undefined) => void;
  clear: () => void;
  doneCount: number;
  hydrated: boolean;
}

/** localStorage-backed progress for the roadmap, shared across components. */
export const useRoadmapProgress = (): RoadmapProgressApi => {
  const progress = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setStatus = useCallback(
    (id: string, status: ProgressStatus | undefined) => {
      const next = { ...getSnapshot() };
      if (status === undefined) {
        delete next[id];
      } else {
        next[id] = status;
      }
      saveProgress(next, window.localStorage);
      notify();
    },
    []
  );

  const clear = useCallback(() => {
    saveProgress({}, window.localStorage);
    notify();
  }, []);

  const statusOf = useCallback((id: string) => progress[id], [progress]);

  const doneCount = Object.values(progress).filter(
    (status) => status === 'done'
  ).length;

  return { progress, statusOf, setStatus, clear, doneCount, hydrated: true };
};
