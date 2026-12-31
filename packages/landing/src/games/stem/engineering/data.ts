export interface EngineeringTopic {
  category: string;
  label: string;
  description: string;
  href: string;
  group: 'Sorting' | 'Searching' | 'Storage and indexing';
}

export const ENGINEERING_TOPICS: EngineeringTopic[] = [
  {
    category: 'bubble-sort',
    label: 'Bubble Sort',
    description:
      'Repeatedly swap adjacent pairs to float the largest value to the end.',
    href: '/games/engineering/bubble-sort/',
    group: 'Sorting',
  },
  {
    category: 'merge-sort',
    label: 'Merge Sort',
    description:
      'Split to single elements, then merge sorted runs in linear passes.',
    href: '/games/engineering/merge-sort/',
    group: 'Sorting',
  },
  {
    category: 'insertion-sort',
    label: 'Insertion Sort',
    description: 'Grow a sorted prefix one element at a time.',
    href: '/games/engineering/insertion-sort/',
    group: 'Sorting',
  },
  {
    category: 'quick-sort',
    label: 'Quick Sort',
    description: 'Partition around a pivot and recurse on both sides.',
    href: '/games/engineering/quick-sort/',
    group: 'Sorting',
  },
  {
    category: 'selection-sort',
    label: 'Selection Sort',
    description: 'Repeatedly select the smallest remaining value.',
    href: '/games/engineering/selection-sort/',
    group: 'Sorting',
  },
  {
    category: 'heap-sort',
    label: 'Heap Sort',
    description: 'Build a max-heap, then repeatedly move the root to the end.',
    href: '/games/engineering/heap-sort/',
    group: 'Sorting',
  },
  {
    category: 'binary-search',
    label: 'Binary Search',
    description: 'Halve the search interval at each step on a sorted array.',
    href: '/games/engineering/binary-search/',
    group: 'Searching',
  },
  {
    category: 'linear-search',
    label: 'Linear Search',
    description: 'Scan every element until the target turns up.',
    href: '/games/engineering/linear-search/',
    group: 'Searching',
  },
  {
    category: 'array',
    label: 'Array',
    description: 'Contiguous storage with constant-time index access.',
    href: '/games/engineering/array/',
    group: 'Storage and indexing',
  },
  {
    category: 'linked-lists',
    label: 'Linked Lists',
    description: 'Pointer-chained nodes with O(1) splicing and O(n) search.',
    href: '/games/engineering/linked-lists/',
    group: 'Storage and indexing',
  },
  {
    category: 'queues',
    label: 'Queues',
    description: 'First in, first out, and the ring buffer that makes it O(1).',
    href: '/games/engineering/queues/',
    group: 'Storage and indexing',
  },
  {
    category: 'stacks',
    label: 'Stacks',
    description: 'Last in, first out, and the discipline behind recursion.',
    href: '/games/engineering/stacks/',
    group: 'Storage and indexing',
  },
  {
    category: 'hash-tables',
    label: 'Hash Tables',
    description: 'Map a key to a bucket so lookup stops being a search.',
    href: '/games/engineering/hash-tables/',
    group: 'Storage and indexing',
  },
  {
    category: 'trie',
    label: 'Trie',
    description: 'A tree of prefixes with lookup cost independent of set size.',
    href: '/games/engineering/trie/',
    group: 'Storage and indexing',
  },
  {
    category: 'segment-trees',
    label: 'Segment Trees',
    description: 'Disjoint partial aggregates for logarithmic range queries.',
    href: '/games/engineering/segment-trees/',
    group: 'Storage and indexing',
  },
  {
    category: 'fenwick-trees',
    label: 'Fenwick Trees',
    description: 'Overlapping lowbit blocks for point update and prefix sum.',
    href: '/games/engineering/fenwick-trees/',
    group: 'Storage and indexing',
  },
  {
    category: 'disjoint-set',
    label: 'Disjoint Set',
    description:
      'Union by rank and path compression, effectively constant time.',
    href: '/games/engineering/disjoint-set/',
    group: 'Storage and indexing',
  },
  {
    category: 'suffix-arrays',
    label: 'Suffix Arrays',
    description: 'Sorted suffixes, built by doubling, for substring queries.',
    href: '/games/engineering/suffix-arrays/',
    group: 'Storage and indexing',
  },
];
