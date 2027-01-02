import { describe, expect, it } from 'vitest';
import {
  NODE_HEIGHT,
  NODE_WIDTH,
  ROADMAP_NODES,
  ROADMAP_STAGES,
  layoutRoadmap,
} from '../data';

describe('ROADMAP_NODES', () => {
  it('references only existing nodes in deps', () => {
    const ids = new Set(ROADMAP_NODES.map((node) => node.id));
    for (const node of ROADMAP_NODES) {
      for (const dep of node.deps) {
        expect(ids.has(dep), `${node.id} depends on missing ${dep}`).toBe(true);
      }
    }
  });

  it('never depends on a node in a later stage or on itself', () => {
    const byId = new Map(ROADMAP_NODES.map((node) => [node.id, node]));
    for (const node of ROADMAP_NODES) {
      for (const dep of node.deps) {
        expect(dep, `${node.id} must not depend on itself`).not.toBe(node.id);
        const source = byId.get(dep);
        expect(
          source && source.stage <= node.stage,
          `${node.id} dep ${dep} must not be in a later stage`
        ).toBe(true);
      }
    }
  });

  it('assigns every node to a defined stage', () => {
    for (const node of ROADMAP_NODES) {
      expect(node.stage).toBeGreaterThanOrEqual(0);
      expect(node.stage).toBeLessThan(ROADMAP_STAGES.length);
    }
  });

  it('gives every node at least one link', () => {
    for (const node of ROADMAP_NODES) {
      expect(node.links.length).toBeGreaterThan(0);
    }
  });

  it('has unique ids', () => {
    const ids = ROADMAP_NODES.map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('layoutRoadmap', () => {
  const layout = layoutRoadmap();

  it('positions nodes in columns ordered by stage', () => {
    for (const node of layout.nodes) {
      const expected = node.x;
      const stage = node.stage;
      // columns strictly increase with stage
      for (const other of layout.nodes) {
        if (other.stage > stage) expect(other.x).toBeGreaterThan(expected);
        if (other.stage < stage) expect(other.x).toBeLessThan(expected);
      }
    }
  });

  it('creates an edge per dependency with endpoints at node boundaries', () => {
    const byId = new Map(layout.nodes.map((node) => [node.id, node]));
    for (const edge of layout.edges) {
      const source = byId.get(edge.from);
      const target = byId.get(edge.to);
      expect(edge.x1).toBe((source?.x ?? 0) + NODE_WIDTH);
      expect(edge.y1).toBe((source?.y ?? 0) + NODE_HEIGHT / 2);
      expect(edge.x2).toBe(
        edge.loop ? (target?.x ?? 0) + NODE_WIDTH : target?.x
      );
      expect(edge.y2).toBe((target?.y ?? 0) + NODE_HEIGHT / 2);
    }
  });

  it('counts one edge per dependency entry', () => {
    const totalDeps = ROADMAP_NODES.reduce(
      (count, node) => count + node.deps.length,
      0
    );
    expect(layout.edges).toHaveLength(totalDeps);
  });

  it('provides positive canvas dimensions and one column x per stage', () => {
    expect(layout.width).toBeGreaterThan(0);
    expect(layout.height).toBeGreaterThan(0);
    expect(layout.columnX).toHaveLength(ROADMAP_STAGES.length);
  });

  it('never overlaps two nodes in the same column', () => {
    for (const node of layout.nodes) {
      for (const other of layout.nodes) {
        if (node === other || node.stage !== other.stage) continue;
        const overlap =
          node.y < other.y + NODE_HEIGHT && other.y < node.y + NODE_HEIGHT;
        expect(overlap).toBe(false);
      }
    }
  });
});
