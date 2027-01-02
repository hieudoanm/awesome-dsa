'use client';

import type { FC } from 'react';
import {
  NODE_HEIGHT,
  NODE_WIDTH,
  ROADMAP_STAGES,
  layoutRoadmap,
} from '@/lib/roadmap/data';
import type { PositionedNode } from '@/lib/roadmap/data';
import type { ProgressMap } from '@/lib/roadmap/progress';

const edgePath = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  loop: boolean
): string => {
  if (loop) {
    const bulge = 40;
    return `M ${x1} ${y1} C ${x1 + bulge} ${y1}, ${x2 + bulge} ${y2}, ${x2} ${y2}`;
  }
  const bend = Math.max(32, (x2 - x1) / 2);
  return `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
};

const nodeClasses = (
  status: string | undefined,
  selected: boolean
): string => {
  const base =
    'absolute flex flex-col items-start justify-center gap-0.5 rounded-lg border px-3 text-left transition-colors cursor-pointer select-none';
  const tone =
    status === 'done'
      ? 'border-success/60 bg-success/15 text-base-content'
      : status === 'in-progress'
        ? 'border-warning/60 bg-warning/15 text-base-content'
        : 'border-base-content/15 bg-base-100 hover:border-primary/50 text-base-content';
  const ring = selected ? 'ring-2 ring-primary ring-offset-1 ring-offset-base-100' : '';
  return `${base} ${tone} ${ring}`;
};

export interface RoadmapDiagramProps {
  progress: ProgressMap;
  selectedId: string | undefined;
  onSelect: (node: PositionedNode) => void;
}

export const RoadmapDiagram: FC<RoadmapDiagramProps> = ({
  progress,
  selectedId,
  onSelect,
}) => {
  const layout = layoutRoadmap();

  return (
    <div className="overflow-x-auto" data-testid="roadmap-canvas">
      <div
        className="relative"
        style={{ width: layout.width, height: layout.height }}>
        <svg
          className="text-base-content/20 absolute inset-0"
          width={layout.width}
          height={layout.height}
          aria-hidden="true">
          <defs>
            <marker
              id="roadmap-arrow"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse">
              <path d="M 0 0 L 8 4 L 0 8 z" fill="currentColor" />
            </marker>
          </defs>
          {layout.edges.map((edge) => (
            <path
              key={`${edge.from}->${edge.to}`}
              d={edgePath(edge.x1, edge.y1, edge.x2, edge.y2, edge.loop)}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              markerEnd="url(#roadmap-arrow)"
            />
          ))}
        </svg>

        {ROADMAP_STAGES.map((stage, index) => (
          <div
            key={stage.title}
            className="absolute flex flex-col items-center"
            style={{
              left: layout.columnX[index] - NODE_WIDTH / 2,
              top: 8,
              width: NODE_WIDTH,
            }}>
            <span className="text-primary text-xs font-bold tracking-wide uppercase">
              {stage.title}
            </span>
            <span className="text-base-content/40 text-center text-[10px]">
              {stage.subtitle}
            </span>
          </div>
        ))}

        {layout.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            data-testid={`roadmap-node-${node.id}`}
            data-status={progress[node.id] ?? 'none'}
            className={nodeClasses(progress[node.id], selectedId === node.id)}
            style={{
              left: node.x,
              top: node.y,
              width: NODE_WIDTH,
              height: NODE_HEIGHT,
            }}
            onClick={() => onSelect(node)}>
            <span className="text-sm leading-tight font-semibold">
              {node.title}
            </span>
            <span className="text-base-content/50 line-clamp-2 text-[10px] leading-tight">
              {progress[node.id] === 'done'
                ? 'Done'
                : progress[node.id] === 'in-progress'
                  ? 'In progress'
                  : node.blurb}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
