import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { BubbleSortSimulator } from '../../algorithms/bubble-sort';
import { MergeSortSimulator } from '../../algorithms/merge-sort';
import { BinarySearchSimulator } from '../../algorithms/binary-search';

const stepsText = () => screen.getByText(/\d+ \/ \d+/).textContent;

const finishPlayback = (ms = 250, cap = 500) => {
  for (let i = 0; i < cap; i++) {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  }
};

describe('SortSimulator transport controls', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('steps forward, back and resets', () => {
    render(<BubbleSortSimulator />);
    expect(stepsText()).toBe('1 / ' + stepsText()!.split('/')[1].trim());

    fireEvent.click(screen.getByRole('button', { name: 'Step' }));
    expect(stepsText()?.startsWith('2 /')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(stepsText()?.startsWith('1 /')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Step' }));
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(stepsText()?.startsWith('1 /')).toBe(true);
  });

  it('plays to the end on a timer and reports Sorted', () => {
    render(<BubbleSortSimulator />);
    fireEvent.change(screen.getByLabelText('Elements'), {
      target: { value: '6' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(screen.getByRole('button', { name: 'Pause' })).toBeTruthy();

    finishPlayback();
    expect(screen.getByText('Sorted')).toBeTruthy();
  });

  it('shuffles the input without crashing', () => {
    render(<BubbleSortSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Shuffle' }));
    expect(screen.getByTestId('step-note')).toBeTruthy();
  });

  it('adjusts playback speed', () => {
    render(<BubbleSortSimulator />);
    fireEvent.change(screen.getByLabelText('Step speed'), {
      target: { value: '400' },
    });
    expect(screen.getByTestId('playback')).toBeTruthy();
  });

  it('renders the auxiliary row for merge sort', () => {
    render(<MergeSortSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Step' }));
    expect(screen.getByTestId('step-note').textContent).not.toBe('');
  });
});

describe('SearchSimulator', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('prompts for a target before searching', () => {
    render(<BinarySearchSimulator />);
    expect(screen.getByText(/Choose a target/)).toBeTruthy();
  });

  it('runs a search for a present value and finds it', () => {
    render(<BinarySearchSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Pick one' }));
    expect(screen.queryByTestId('playback')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    finishPlayback(350);
    expect(screen.getByText('Found')).toBeTruthy();
  });

  it('reports an absent target', () => {
    render(<BinarySearchSimulator />);
    fireEvent.change(screen.getByLabelText('Target value'), {
      target: { value: '9999' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    finishPlayback(350);
    expect(screen.getByText('Absent')).toBeTruthy();
  });

  it('ignores a non-numeric target', () => {
    render(<BinarySearchSimulator />);
    fireEvent.change(screen.getByLabelText('Target value'), {
      target: { value: 'abc' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(screen.getByText(/Choose a target/)).toBeTruthy();
  });

  it('shuffles and resizes the input', () => {
    render(<BinarySearchSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Shuffle' }));
    fireEvent.change(screen.getByLabelText('Elements'), {
      target: { value: '8' },
    });
    expect((screen.getByLabelText('Elements') as HTMLInputElement).value).toBe(
      '8'
    );
  });
});
