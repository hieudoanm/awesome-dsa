import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArrayBars, AuxRow } from '../ArrayBars';

describe('ArrayBars', () => {
  it('renders one bar per value with state attributes', () => {
    render(<ArrayBars values={[3, 1]} states={['compare', 'sorted']} />);
    expect(screen.getByTestId('bar-0').dataset.state).toBe('compare');
    expect(screen.getByTestId('bar-1').dataset.state).toBe('sorted');
  });

  it('falls back to idle when a state is missing', () => {
    render(<ArrayBars values={[3]} states={[]} />);
    expect(screen.getByTestId('bar-0').dataset.state).toBe('idle');
  });

  it('dims bars outside the active range', () => {
    render(
      <ArrayBars values={[1, 2, 3]} states={[]} range={[1, 2]} label="Win" />
    );
    expect(screen.getByTestId('bar-0').className).toContain('opacity-25');
    expect(screen.getByTestId('bar-1').className).not.toContain('opacity-25');
    expect(screen.getByText('Win')).toBeInTheDocument();
  });

  it('uses the default label when none is given', () => {
    render(<ArrayBars values={[1]} states={[]} />);
    expect(screen.getByText('Array')).toBeInTheDocument();
  });

  it('normalises heights against the largest magnitude', () => {
    render(<ArrayBars values={[0, -5]} states={[]} />);
    expect(screen.getByTestId('bar-1').style.height).toBe('100%');
  });
});

describe('AuxRow', () => {
  it('renders null cells as dashed placeholders', () => {
    render(<AuxRow buffer={{ label: 'buf', values: [null, 4] }} />);
    expect(screen.getByTestId('aux-0').className).toContain('border-dashed');
    expect(screen.getByTestId('aux-1').className).toContain('font-mono');
    expect(screen.getByTestId('aux-1').textContent).toBe('4');
  });

  it('applies state colouring when states are given', () => {
    render(
      <AuxRow buffer={{ label: 'buf', values: [1] }} states={['taken']} />
    );
    expect(screen.getByTestId('aux-0').className).toContain('bg-info/60');
  });
});
