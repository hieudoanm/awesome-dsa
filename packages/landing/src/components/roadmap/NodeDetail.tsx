'use client';

import Link from 'next/link';
import type { FC } from 'react';
import type { RoadmapNode } from '@/lib/roadmap/data';
import type { ProgressStatus } from '@/lib/roadmap/progress';

const kindBadge: Record<string, string> = {
  theory: 'badge-primary',
  interactive: 'badge-secondary',
  resource: 'badge-accent',
  reference: 'badge-neutral',
};

const kindLabel: Record<string, string> = {
  theory: 'theory',
  interactive: 'interactive',
  resource: 'directory',
  reference: 'external',
};

export interface NodeDetailProps {
  node: RoadmapNode | undefined;
  status: ProgressStatus | undefined;
  onStatus: (status: ProgressStatus | undefined) => void;
}

export const NodeDetail: FC<NodeDetailProps> = ({
  node,
  status,
  onStatus,
}) => {
  if (!node) {
    return (
      <div
        className="card border-base-content/10 bg-base-100 border"
        data-testid="node-detail-empty">
        <div className="card-body p-6">
          <h2 className="card-title text-lg">Pick a node</h2>
          <p className="text-base-content/60 text-sm">
            Select any topic on the roadmap to see what to learn, where to
            practise it, and to track your progress.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="card border-base-content/10 bg-base-100 border"
      data-testid="node-detail">
      <div className="card-body gap-4 p-6">
        <div>
          <h2 className="card-title text-lg">{node.title}</h2>
          <p className="text-base-content/60 mt-1 text-sm">{node.blurb}</p>
        </div>

        <ul className="flex flex-col gap-2">
          {node.links.map((link) => {
            const external = link.href.startsWith('http');
            const content = (
              <span className="flex w-full items-center justify-between gap-2">
                <span className="link link-hover text-sm">{link.label}</span>
                <span className={`badge badge-sm ${kindBadge[link.kind]}`}>
                  {kindLabel[link.kind]}
                </span>
              </span>
            );
            return (
              <li key={link.href + link.label}>
                {external ? (
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <Link href={link.href}>{content}</Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            data-testid="mark-in-progress"
            className={`btn btn-sm btn-warning ${status === 'in-progress' ? '' : 'btn-outline'}`}
            onClick={() =>
              onStatus(status === 'in-progress' ? undefined : 'in-progress')
            }>
            In progress
          </button>
          <button
            type="button"
            data-testid="mark-done"
            className={`btn btn-sm btn-success ${status === 'done' ? '' : 'btn-outline'}`}
            onClick={() => onStatus(status === 'done' ? undefined : 'done')}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
