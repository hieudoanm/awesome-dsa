import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useRoadmapProgress } from '../progress';

describe('useRoadmapProgress', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('hydrates from empty storage with zero done count', () => {
    const { result } = renderHook(() => useRoadmapProgress());
    expect(result.current.doneCount).toBe(0);
    expect(result.current.hydrated).toBe(true);
  });

  it('marks a node in progress and persists it', () => {
    const { result } = renderHook(() => useRoadmapProgress());
    act(() => result.current.setStatus('array', 'in-progress'));
    expect(result.current.statusOf('array')).toBe('in-progress');
    expect(window.localStorage.length).toBeGreaterThan(0);
  });

  it('marks done and counts it', () => {
    const { result } = renderHook(() => useRoadmapProgress());
    act(() => result.current.setStatus('array', 'done'));
    act(() => result.current.setStatus('stacks', 'done'));
    act(() => result.current.setStatus('queues', 'in-progress'));
    expect(result.current.doneCount).toBe(2);
  });

  it('clears a status when set to undefined', () => {
    const { result } = renderHook(() => useRoadmapProgress());
    act(() => result.current.setStatus('array', 'done'));
    act(() => result.current.setStatus('array', undefined));
    expect(result.current.statusOf('array')).toBeUndefined();
    expect(result.current.doneCount).toBe(0);
  });

  it('clear removes every entry', () => {
    const { result } = renderHook(() => useRoadmapProgress());
    act(() => result.current.setStatus('array', 'done'));
    act(() => result.current.clear());
    expect(result.current.doneCount).toBe(0);
    expect(result.current.progress).toEqual({});
  });
});
