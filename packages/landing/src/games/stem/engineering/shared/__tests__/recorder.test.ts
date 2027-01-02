import { describe, expect, it } from 'vitest';
import { Recorder } from '../recorder';

describe('Recorder', () => {
  it('reuses the previous note when pushed without one', () => {
    const r = new Recorder([2, 1]);
    r.push('first');
    r.push();
    expect(r.result[1].note).toBe('first');
  });

  it('clamps markAll to the array bounds', () => {
    const r = new Recorder([1, 2, 3]);
    r.markAll('sorted', -5, 99);
    r.push('x');
    expect(r.result[0].states).toEqual(['sorted', 'sorted', 'sorted']);
  });

  it('markAll with an explicit range only touches that range', () => {
    const r = new Recorder([1, 2, 3]);
    r.markAll('active', 1, 1);
    r.push('x');
    expect(r.result[0].states).toEqual(['idle', 'active', 'idle']);
  });

  it('clearMarks resets every cell to the given state', () => {
    const r = new Recorder([1, 2]);
    r.markAll('compare');
    r.clearMarks('taken');
    r.push('x');
    expect(r.result[0].states).toEqual(['taken', 'taken']);
  });

  it('clearMarks defaults to idle', () => {
    const r = new Recorder([1]);
    r.markAll('compare');
    r.clearMarks();
    r.push('x');
    expect(r.result[0].states).toEqual(['idle']);
  });

  it('omits the aux buffer when it has zero size', () => {
    const r = new Recorder([1, 2]);
    r.push('x');
    expect(r.result[0].aux).toBeUndefined();
  });

  it('records the aux buffer once initialised', () => {
    const r = new Recorder([1, 2], 2);
    r.push('x');
    expect(r.result[0].aux).toEqual({ label: '', values: [null, null] });
  });

  it('setAux replaces the buffer and label', () => {
    const r = new Recorder([1, 2]);
    r.setAux('left', 3);
    r.setAuxAt(1, 7);
    r.push('x');
    expect(r.result[0].aux?.label).toBe('left');
    expect(r.result[0].aux?.values).toEqual([null, 7, null]);
    expect(r.auxAt(1)).toBe(7);
    expect(r.auxAt(0)).toBeNull();
    expect(r.auxSize).toBe(3);
  });

  it('counts comparisons and writes cumulatively', () => {
    const r = new Recorder([2, 1, 3]);
    r.compare(0, 1);
    r.swap(0, 1);
    r.write(2, 9);
    r.countComparison();
    r.push('x');
    const frame = r.result[0];
    expect(frame.comparisons).toBe(2);
    expect(frame.writes).toBe(3);
    expect(r.counts).toEqual({ comparisons: 2, writes: 3 });
  });

  it('less and greater reflect the underlying values', () => {
    const r = new Recorder([1, 5]);
    expect(r.less(0, 1)).toBe(true);
    expect(r.less(1, 0)).toBe(false);
    expect(r.greater(1, 0)).toBe(true);
    expect(r.greater(0, 1)).toBe(false);
  });

  it('read and at return the live values', () => {
    const r = new Recorder([4, 2]);
    expect(r.read(0)).toBe(4);
    r.swap(0, 1);
    expect(r.at(0)).toBe(2);
    expect(r.length).toBe(2);
  });

  it('setAllSorted marks everything sorted', () => {
    const r = new Recorder([2, 1]);
    r.setAllSorted();
    r.push('x');
    expect(r.result[0].states).toEqual(['sorted', 'sorted']);
  });

  it('sorted returns the ascending ordering', () => {
    const r = new Recorder([3, 1, 2]);
    expect(r.sorted).toEqual([1, 2, 3]);
  });

  it('write replaces a value in place', () => {
    const r = new Recorder([1, 2]);
    r.write(0, 9);
    r.push('x');
    expect(r.result[0].values[0]).toBe(9);
    expect(r.result[0].states[0]).toBe('overwritten');
  });
});
