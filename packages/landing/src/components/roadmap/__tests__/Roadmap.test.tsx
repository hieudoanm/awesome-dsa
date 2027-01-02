import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ROADMAP_NODES } from '@/lib/roadmap/data';
import { Roadmap } from '../Roadmap';

describe('Roadmap', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders every node as a button', () => {
    render(<Roadmap />);
    for (const node of ROADMAP_NODES) {
      expect(
        screen.getByTestId(`roadmap-node-${node.id}`)
      ).toBeInTheDocument();
    }
  });

  it('shows the empty detail state before selection', () => {
    render(<Roadmap />);
    expect(screen.getByTestId('node-detail-empty')).toBeInTheDocument();
  });

  it('selecting a node opens its detail with links', () => {
    render(<Roadmap />);
    fireEvent.click(screen.getByTestId('roadmap-node-array'));
    expect(screen.getByTestId('node-detail')).toBeInTheDocument();
    expect(screen.getByText('Theory: Array')).toBeInTheDocument();
    expect(screen.getByText('Array Playground')).toBeInTheDocument();
  });

  it('marking done updates progress bar count and node status', () => {
    render(<Roadmap />);
    fireEvent.click(screen.getByTestId('roadmap-node-array'));
    fireEvent.click(screen.getByTestId('mark-done'));
    expect(screen.getByTestId('roadmap-node-array').dataset.status).toBe('done');
    expect(screen.getByTestId('roadmap-progress')).toHaveTextContent(
      `1 / ${ROADMAP_NODES.length}`
    );
  });

  it('toggling done off clears the status', () => {
    render(<Roadmap />);
    fireEvent.click(screen.getByTestId('roadmap-node-array'));
    fireEvent.click(screen.getByTestId('mark-done'));
    fireEvent.click(screen.getByTestId('mark-done'));
    expect(screen.getByTestId('roadmap-node-array').dataset.status).toBe('none');
  });

  it('switching from in-progress to done replaces the status', () => {
    render(<Roadmap />);
    fireEvent.click(screen.getByTestId('roadmap-node-array'));
    fireEvent.click(screen.getByTestId('mark-in-progress'));
    expect(screen.getByTestId('roadmap-node-array').dataset.status).toBe(
      'in-progress'
    );
    fireEvent.click(screen.getByTestId('mark-done'));
    expect(screen.getByTestId('roadmap-node-array').dataset.status).toBe('done');
  });

  it('persists progress across a remount', () => {
    const { unmount } = render(<Roadmap />);
    fireEvent.click(screen.getByTestId('roadmap-node-array'));
    fireEvent.click(screen.getByTestId('mark-done'));
    unmount();
    render(<Roadmap />);
    expect(screen.getByTestId('roadmap-node-array').dataset.status).toBe('done');
  });

  it('reset progress clears every node', () => {
    render(<Roadmap />);
    fireEvent.click(screen.getByTestId('roadmap-node-array'));
    fireEvent.click(screen.getByTestId('mark-done'));
    fireEvent.click(screen.getByTestId('clear-progress'));
    expect(screen.getByTestId('roadmap-node-array').dataset.status).toBe('none');
    expect(screen.getByTestId('roadmap-progress')).toHaveTextContent(
      `0 / ${ROADMAP_NODES.length}`
    );
  });

  it('reference nodes show external resource links', () => {
    render(<Roadmap />);
    fireEvent.click(screen.getByTestId('roadmap-node-graphs'));
    expect(screen.getByText('VisuAlgo')).toBeInTheDocument();
  });
});
