import { describe, expect, it } from 'vitest';
import { EMPTY_STATES, uniformFrame } from '../types';

describe('uniformFrame', () => {
  it('marks every cell with the same state', () => {
    const frame = uniformFrame([3, 1, 2], 'compare', 'note');
    expect(frame.states).toEqual(['compare', 'compare', 'compare']);
    expect(frame.values).toEqual([3, 1, 2]);
    expect(frame.note).toBe('note');
  });

  it('copies the input array rather than aliasing it', () => {
    const input = [1, 2];
    const frame = uniformFrame(input, 'idle', 'n');
    input.push(3);
    expect(frame.values).toHaveLength(2);
  });

  it('merges extra frame fields', () => {
    const frame = uniformFrame([1], 'idle', 'n', {
      comparisons: 4,
      writes: 2,
    });
    expect(frame.comparisons).toBe(4);
    expect(frame.writes).toBe(2);
  });
});

describe('EMPTY_STATES', () => {
  it('is empty', () => {
    expect(EMPTY_STATES).toEqual([]);
  });
});
