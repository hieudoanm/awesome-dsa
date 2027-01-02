'use client';

import { type FC, useState } from 'react';
import { ROADMAP_NODES } from '@/lib/roadmap/data';
import type { PositionedNode } from '@/lib/roadmap/data';
import { useRoadmapProgress } from '@/lib/roadmap/progress';
import { NodeDetail } from './NodeDetail';
import { RoadmapDiagram } from './RoadmapDiagram';

export const Roadmap: FC = () => {
  const { progress, statusOf, setStatus, clear, doneCount } =
    useRoadmapProgress();
  const [selected, setSelected] = useState<PositionedNode | undefined>();

  const total = ROADMAP_NODES.length;
  const percent = Math.round((doneCount / total) * 100);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <div
          className="flex flex-1 items-center gap-3"
          data-testid="roadmap-progress">
          <progress
            className="progress progress-primary w-full max-w-xs"
            value={doneCount}
            max={total}
          />
          <span className="text-base-content/60 text-sm whitespace-nowrap">
            {`${doneCount} / ${total} (${percent}%)`}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          data-testid="clear-progress"
          onClick={clear}>
          Reset progress
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <RoadmapDiagram
          progress={progress}
          selectedId={selected?.id}
          onSelect={setSelected}
        />
        <NodeDetail
          node={selected}
          status={selected ? statusOf(selected.id) : undefined}
          onStatus={(status) => selected && setStatus(selected.id, status)}
        />
      </div>

      <div className="text-base-content/50 flex flex-wrap gap-x-6 gap-y-1 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="border-base-content/20 bg-base-100 inline-block h-3 w-3 rounded-sm border" />
          not started
        </span>
        <span className="flex items-center gap-1.5">
          <span className="border-warning/60 bg-warning/25 inline-block h-3 w-3 rounded-sm border" />
          in progress
        </span>
        <span className="flex items-center gap-1.5">
          <span className="border-success/60 bg-success/25 inline-block h-3 w-3 rounded-sm border" />
          done
        </span>
      </div>
    </div>
  );
};
