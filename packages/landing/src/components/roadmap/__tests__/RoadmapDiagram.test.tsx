import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ROADMAP_NODES } from '@/lib/roadmap/data';
import { RoadmapDiagram } from '../RoadmapDiagram';

describe('RoadmapDiagram', () => {
  it('renders one edge path per dependency', () => {
    const { container } = render(
      <RoadmapDiagram progress={{}} selectedId={undefined} onSelect={vi.fn()} />
    );
    const totalDeps = ROADMAP_NODES.reduce(
      (count, node) => count + node.deps.length,
      0
    );
    expect(container.querySelectorAll('svg > path')).toHaveLength(
      totalDeps
    );
  });

  it('applies status-driven data attributes', () => {
    render(
      <RoadmapDiagram
        progress={{ array: 'done', stacks: 'in-progress' }}
        selectedId={undefined}
        onSelect={vi.fn()}
      />
    );
  });
});
