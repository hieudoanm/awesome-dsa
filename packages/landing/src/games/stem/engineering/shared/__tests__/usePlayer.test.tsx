import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDebounced, usePlayer } from '../usePlayer';
import { uniformFrame } from '../types';
import type { Frame } from '../types';

const frames = (count: number): Frame[] =>
  Array.from({ length: count }, (_, i) =>
    uniformFrame([i + 1], 'idle', `frame ${i}`)
  );

describe('usePlayer', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const player = (count: number) => {
    const list = frames(count);
    return renderHook(() => usePlayer(list, 100));
  };

  it('starts paused at the first frame', () => {
    const { result } = player(5);
    expect(result.current.index).toBe(0);
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.total).toBe(5);
  });

  it('advances one frame per tick while playing', () => {
    const { result } = player(4);
    act(() => result.current.play());
    act(() => vi.advanceTimersByTime(100));
    act(() => vi.advanceTimersByTime(100));
    expect(result.current.index).toBe(2);
  });

  it('stops advancing after pause', () => {
    const { result } = player(4);
    act(() => result.current.play());
    act(() => vi.advanceTimersByTime(100));
    act(() => result.current.pause());
    act(() => vi.advanceTimersByTime(500));
    expect(result.current.index).toBe(1);
    expect(result.current.isPlaying).toBe(false);
  });

  it('stops playing at the final frame', () => {
    const { result } = player(3);
    act(() => result.current.play());
    for (let i = 0; i < 5; i++) act(() => vi.advanceTimersByTime(100));
    expect(result.current.isFinished).toBe(true);
    expect(result.current.isPlaying).toBe(false);
  });

  it('toggle flips playback but never restarts a finished list', () => {
    const { result } = player(2);
    act(() => result.current.toggle());
    expect(result.current.isPlaying).toBe(true);
    act(() => result.current.toggle());
    expect(result.current.isPlaying).toBe(false);
    act(() => result.current.goTo(1));
    act(() => result.current.toggle());
    expect(result.current.isPlaying).toBe(false);
  });

  it('forward and back clamp at the ends', () => {
    const { result } = player(3);
    act(() => result.current.back());
    expect(result.current.index).toBe(0);
    act(() => result.current.forward());
    act(() => result.current.forward());
    act(() => result.current.forward());
    expect(result.current.index).toBe(2);
  });

  it('reset returns to the first frame and pauses', () => {
    const { result } = player(3);
    act(() => result.current.goTo(2));
    act(() => result.current.reset());
    expect(result.current.index).toBe(0);
    expect(result.current.isPlaying).toBe(false);
  });

  it('restarts when the frame list identity changes', () => {
    const first = frames(3);
    const { result, rerender } = renderHook(
      ({ list }) => usePlayer(list, 100),
      { initialProps: { list: first } }
    );
    act(() => result.current.goTo(2));
    act(() => result.current.play());
    rerender({ list: frames(3) });
    expect(result.current.index).toBe(0);
    expect(result.current.isPlaying).toBe(false);
  });
});

describe('useDebounced', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('settles to the latest value after the delay', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounced(value, 200),
      { initialProps: { value: 1 } }
    );
    expect(result.current).toBe(1);
    rerender({ value: 2 });
    expect(result.current).toBe(1);
    act(() => vi.advanceTimersByTime(250));
    expect(result.current).toBe(2);
  });
});
