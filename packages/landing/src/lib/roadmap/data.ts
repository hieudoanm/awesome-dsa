/**
 * The DSA learning roadmap graph.
 *
 * Stages run left to right; nodes inside a stage stack vertically. Edges are
 * derived from each node's `deps`, so the layout is fully computed — no hand
 * placed coordinates anywhere.
 */

export interface RoadmapLink {
  label: string;
  href: string;
  kind: 'theory' | 'interactive' | 'reference' | 'resource';
}

export interface RoadmapNode {
  id: string;
  title: string;
  blurb: string;
  stage: number;
  /** Node ids that should be understood before this one. */
  deps: string[];
  links: RoadmapLink[];
}

export interface RoadmapStage {
  title: string;
  subtitle: string;
}

export const ROADMAP_STAGES: RoadmapStage[] = [
  { title: 'Foundations', subtitle: 'The vocabulary of cost' },
  { title: 'Basic structures', subtitle: 'How data is laid out' },
  { title: 'Searching', subtitle: 'Finding one value' },
  { title: 'Elementary sorting', subtitle: 'Quadratic, but instructive' },
  { title: 'Efficient sorting', subtitle: 'Divide and conquer' },
  { title: 'Hashing & prefixes', subtitle: 'Lookup without scanning' },
  { title: 'Advanced structures', subtitle: 'Aggregates and sets' },
  { title: 'Beyond', subtitle: 'Where to go next' },
];

const theory = (topic: string, label: string): RoadmapLink => ({
  label,
  href: `/games/engineering/${topic}/`,
  kind: 'theory',
});

const interactive = (topic: string, label: string): RoadmapLink => ({
  label,
  href: `/games/engineering/${topic}/interactive/`,
  kind: 'interactive',
});

const reference = (label: string, href: string): RoadmapLink => ({
  label,
  href,
  kind: 'reference',
});

const resource = (label: string, slug: string): RoadmapLink => ({
  label,
  href: `/resources/${slug}/`,
  kind: 'resource',
});

const topic = (
  id: string,
  title: string,
  blurb: string,
  stage: number,
  deps: string[],
  visualiser: string
): RoadmapNode => ({
  id,
  title,
  blurb,
  stage,
  deps,
  links: [theory(id, `Theory: ${title}`), interactive(id, visualiser)],
});

export const ROADMAP_NODES: RoadmapNode[] = [
  {
    id: 'complexity-analysis',
    title: 'Complexity Analysis',
    blurb: 'Big-O, growth rates, and why constants drop out.',
    stage: 0,
    deps: [],
    links: [
      resource('Big O notation (Wikipedia)', 'big-o-notation-wikipedia'),
      reference('MIT 6.006 — Introduction to Algorithms', 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/'),
    ],
  },
  {
    id: 'recursion',
    title: 'Recursion',
    blurb: 'Self-similar decomposition — the engine of divide and conquer.',
    stage: 0,
    deps: [],
    links: [
      reference('Recursion (Wikipedia)', 'https://en.wikipedia.org/wiki/Recursion_(computer_science)'),
      resource('Introduction to Algorithms — CLRS', 'introduction-to-algorithms-clrs-mit-press'),
    ],
  },

  topic('array', 'Array', 'Contiguous storage, constant-time indexing.', 1, ['complexity-analysis'], 'Array Playground'),
  topic('linked-lists', 'Linked Lists', 'Pointer-chained nodes, O(1) splicing.', 1, ['array'], 'Linked List Lab'),
  topic('stacks', 'Stacks', 'LIFO — the discipline behind recursion.', 1, ['array'], 'Stack Playground'),
  topic('queues', 'Queues', 'FIFO and the ring buffer that makes it O(1).', 1, ['array'], 'Queue Playground'),

  topic('linear-search', 'Linear Search', 'Scan everything; the honest baseline.', 2, ['array'], 'Linear Search Tracer'),
  topic('binary-search', 'Binary Search', 'Halve a sorted window each probe.', 2, ['linear-search'], 'Binary Search Tracer'),

  topic('bubble-sort', 'Bubble Sort', 'Adjacent swaps float the max rightward.', 3, ['array'], 'Bubble Sort Visualiser'),
  topic('insertion-sort', 'Insertion Sort', 'Grow a sorted prefix, adaptive in practice.', 3, ['array'], 'Insertion Sort Visualiser'),
  topic('selection-sort', 'Selection Sort', 'Minimal writes, quadratic comparisons.', 3, ['array'], 'Selection Sort Visualiser'),

  topic('merge-sort', 'Merge Sort', 'Split, then merge sorted runs.', 4, ['recursion', 'insertion-sort'], 'Merge Sort Visualiser'),
  topic('quick-sort', 'Quick Sort', 'Partition around a pivot, recurse.', 4, ['recursion', 'insertion-sort'], 'Quick Sort Visualiser'),
  topic('heap-sort', 'Heap Sort', 'Max-heap extraction, in place.', 4, ['selection-sort'], 'Heap Sort Visualiser'),

  topic('hash-tables', 'Hash Tables', 'Key-to-bucket mapping kills the scan.', 5, ['array'], 'Hash Table Lab'),
  topic('trie', 'Trie', 'A tree of shared prefixes.', 5, ['linked-lists'], 'Trie Playground'),

  topic('segment-trees', 'Segment Trees', 'Logarithmic range aggregates.', 6, ['recursion', 'array'], 'Segment Tree Visualiser'),
  topic('fenwick-trees', 'Fenwick Trees', 'Lowbit blocks for prefix sums.', 6, ['segment-trees'], 'Fenwick Tree Visualiser'),
  topic('disjoint-set', 'Disjoint Set', 'Union-find, nearly constant time.', 6, ['array'], 'Union-Find Visualiser'),
  topic('suffix-arrays', 'Suffix Arrays', 'Sorted suffixes for substring queries.', 6, ['binary-search', 'merge-sort'], 'Suffix Array Visualiser'),

  {
    id: 'graphs',
    title: 'Graphs',
    blurb: 'BFS, DFS, shortest paths — the next frontier.',
    stage: 7,
    deps: ['queues', 'stacks', 'hash-tables'],
    links: [
      resource('VisuAlgo', 'visualgo'),
      resource('CP-Algorithms', 'cp-algorithms'),
    ],
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    blurb: 'Overlapping subproblems, memoised or tabulated.',
    stage: 7,
    deps: ['recursion', 'merge-sort'],
    links: [
      resource('CP-Algorithms', 'cp-algorithms'),
      resource('Introduction to Algorithms — CLRS', 'introduction-to-algorithms-clrs-mit-press'),
    ],
  },
  {
    id: 'greedy-algorithms',
    title: 'Greedy Algorithms',
    blurb: 'Locally optimal choices that stay optimal.',
    stage: 7,
    deps: ['complexity-analysis'],
    links: [
      resource('CP-Algorithms', 'cp-algorithms'),
      resource('The Algorithm Design Manual', 'the-algorithm-design-manual-skiena-algorist'),
    ],
  },
];

/* ---- layout ---- */

export const NODE_WIDTH = 176;
export const NODE_HEIGHT = 64;
export const COLUMN_GAP = 88;
export const ROW_GAP = 24;
export const CANVAS_PADDING = 24;
export const STAGE_HEADER_HEIGHT = 56;

export interface PositionedNode extends RoadmapNode {
  x: number;
  y: number;
  column: number;
  row: number;
}

export interface RoadmapEdge {
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Same-column dependency: rendered as a loop out the right gutter. */
  loop: boolean;
}

export interface RoadmapLayout {
  nodes: PositionedNode[];
  edges: RoadmapEdge[];
  width: number;
  height: number;
  /** stage index -> centre x of its column, for headers. */
  columnX: number[];
  maxRows: number;
}

export const layoutRoadmap = (
  nodes: RoadmapNode[] = ROADMAP_NODES
): RoadmapLayout => {
  const columns = new Map<number, RoadmapNode[]>();
  for (const node of nodes) {
    const column = columns.get(node.stage) ?? [];
    column.push(node);
    columns.set(node.stage, column);
  }

  const stageCount = Math.max(...nodes.map((node) => node.stage)) + 1;
  const maxRows = Math.max(
    ...[...columns.values()].map((column) => column.length)
  );

  const positioned: PositionedNode[] = [];
  for (const [stage, column] of columns) {
    column.forEach((node, row) => {
      positioned.push({
        ...node,
        column: stage,
        row,
        x: CANVAS_PADDING + stage * (NODE_WIDTH + COLUMN_GAP),
        y:
          CANVAS_PADDING +
          STAGE_HEADER_HEIGHT +
          row * (NODE_HEIGHT + ROW_GAP),
      });
    });
  }

  const byId = new Map(positioned.map((node) => [node.id, node]));
  const edges: RoadmapEdge[] = [];
  for (const node of positioned) {
    for (const dep of node.deps) {
      const source = byId.get(dep);
      if (!source) continue;
      const loop = source.column === node.column;
      edges.push({
        from: dep,
        to: node.id,
        x1: source.x + NODE_WIDTH,
        y1: source.y + NODE_HEIGHT / 2,
        x2: loop ? node.x + NODE_WIDTH : node.x,
        y2: node.y + NODE_HEIGHT / 2,
        loop,
      });
    }
  }

  const width =
    CANVAS_PADDING * 2 +
    stageCount * NODE_WIDTH +
    (stageCount - 1) * COLUMN_GAP;
  const height =
    CANVAS_PADDING * 2 +
    STAGE_HEADER_HEIGHT +
    maxRows * NODE_HEIGHT +
    (maxRows - 1) * ROW_GAP;

  const columnX = Array.from(
    { length: stageCount },
    (_, stage) =>
      CANVAS_PADDING + stage * (NODE_WIDTH + COLUMN_GAP) + NODE_WIDTH / 2
  );

  return { nodes: positioned, edges, width, height, columnX, maxRows };
};
