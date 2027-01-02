import { describe, expect, it } from 'vitest';
import {
  ROADMAP_PROGRESS_KEY,
  loadProgress,
  parseProgress,
  saveProgress,
} from '../progress';

const memoryStorage = (initial: Record<string, string> = {}) => {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    dump: () => Object.fromEntries(data),
  };
};

describe('parseProgress', () => {
  it('returns empty for null input', () => {
    expect(parseProgress(null)).toEqual({});
  });

  it('returns empty for malformed JSON', () => {
    expect(parseProgress('{oops')).toEqual({});
  });

  it('drops unknown statuses', () => {
    const parsed = parseProgress(
      JSON.stringify({ a: 'done', b: 'in-progress', c: 'bogus', d: 3 })
    );
    expect(parsed).toEqual({ a: 'done', b: 'in-progress' });
  });
});

describe('loadProgress / saveProgress', () => {
  it('round-trips through storage', () => {
    const storage = memoryStorage();
    saveProgress({ array: 'done' }, storage);
    expect(loadProgress(storage)).toEqual({ array: 'done' });
    expect(storage.dump()[ROADMAP_PROGRESS_KEY]).toBeDefined();
  });

  it('returns empty when storage is null', () => {
    expect(loadProgress(null)).toEqual({});
  });

  it('save with null storage does not throw', () => {
    expect(() => saveProgress({ array: 'done' }, null)).not.toThrow();
  });
});
