# Awesome DSA [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

![resources](https://img.shields.io/badge/resources-25-2dd4bf) ![categories](https://img.shields.io/badge/categories-7-7c6cf0) [![Contributors](https://img.shields.io/github/contributors/hieudoanm/awesome-dsa)](https://github.com/hieudoanm/awesome-dsa/graphs/contributors) [![Stars](https://img.shields.io/github/stars/hieudoanm/awesome-dsa?style=flat)](https://github.com/hieudoanm/awesome-dsa)

![Awesome DSA — interactive data structures and algorithms, with a structured resource directory](assets/branding/svg/og.svg)

A curated, machine-readable directory of data-structures and algorithms references — encyclopedia entries, courses, textbooks, interactive visualisations and foundational reading across sorting, searching and the core data structures.

The repository also contains the interactive Awesome DSA learning app: theory notes, games and simulations migrated from `companion.duolingo.com`.

## Contents

- [Overview](#overview)
- [At a glance](#at-a-glance)
- [Explore categories](#explore-categories)
- [Resource directory](#resource-directory)
- [Algorithms](#algorithms)
- [Courses](#courses)
- [Data Structures](#data-structures)
- [Searching](#searching)
- [Sorting](#sorting)
- [Textbooks](#textbooks)
- [Visualisations](#visualisations)
- [Inclusion criteria](#inclusion-criteria)
- [About](#about)

## Overview

Awesome DSA combines two complementary artifacts. **The directory** contains 25 curated external references, maintained as structured data in `packages/data/resources.csv` and rendered as a searchable static site. **The interactive app** contains 18 Markdown-authored theory topics and their companion visualisers in `packages/landing`.

The catalogue covers sorting, searching, data structures, complexity theory, and the textbooks, courses and visualisations that teach them. [Collections](https://hieudoanm.github.io/awesome-dsa/collections) group foundational reading by field. The same canonical data powers CSV, JSON and SQLite exports, making the project reusable as a dataset rather than only readable as a list.

## At a glance

|                  |              |                       |                   |
| ---------------- | ------------ | --------------------- | ----------------- |
| **25** resources | **7** fields | **3** reference types | **3** collections |

## Explore categories

| Field           | Resources |
| --------------- | --------: |
| Algorithms      |         1 |
| Courses         |         2 |
| Data Structures |        10 |
| Searching       |         2 |
| Sorting         |         6 |
| Textbooks       |         2 |
| Visualisations  |         2 |

## Resource directory

The full catalogue below is generated from `packages/data/resources.csv`. The [website](https://hieudoanm.github.io/awesome-dsa) adds full-text search and filtering by field, reference type and metadata.

## Algorithms

### Encyclopedia

- [Big O notation (Wikipedia)](https://en.wikipedia.org/wiki/Big_O_notation) - How asymptotic growth classes are defined, and why constants and lower-order terms drop out. Reference for every complexity claim in the notes.

## Courses

### Course

- [MIT 6.006 — Introduction to Algorithms (MIT OpenCourseWare)](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/) - Lecture notes covering asymptotics, sorting lower bounds, and hash-based lookup. Reference across the algorithm notes.
- [Algorithms, 4th Edition — Sedgewick & Wayne (algs4)](https://algs4.cs.princeton.edu/home/) - The Princeton algorithms course companion site: chapters, code and lecture slides for sorting, searching and data structures. Reference for Hash Tables.

## Data Structures

### Encyclopedia

- [Array data structure (Wikipedia)](https://en.wikipedia.org/wiki/Array_data_structure) - Contiguous storage, amortised growth, and the shift cost of mid-array edits. Reference for Array.
- [Linked list (Wikipedia)](https://en.wikipedia.org/wiki/Linked_list) - Pointer-chained nodes, O(1) splicing, and the cache-cost trade against arrays. Reference for Linked Lists.
- [Queue (abstract data type) (Wikipedia)](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)) - FIFO ordering and the ring-buffer implementation that makes both ends O(1). Reference for Queues.
- [Stack (abstract data type) (Wikipedia)](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)) - LIFO ordering and the call-stack discipline behind recursion. Reference for Stacks.
- [Hash table (Wikipedia)](https://en.wikipedia.org/wiki/Hash_table) - Key-to-bucket mapping, collision strategies, and the load-factor trade-off. Reference for Hash Tables.
- [Trie (Wikipedia)](https://en.wikipedia.org/wiki/Trie) - A tree of shared prefixes with lookup cost independent of the number of keys. Reference for Trie.
- [Segment tree (Wikipedia)](https://en.wikipedia.org/wiki/Segment_tree) - Disjoint partial aggregates enabling logarithmic range queries and updates. Reference for Segment Trees.
- [Fenwick tree (Wikipedia)](https://en.wikipedia.org/wiki/Fenwick_tree) - Lowbit block decomposition and the shared update/query walk. Reference for Fenwick Trees.
- [Disjoint-set data structure (Wikipedia)](https://en.wikipedia.org/wiki/Disjoint-set_data_structure) - Union by rank, path compression, and the inverse Ackermann bound. Reference for Disjoint Set.
- [Suffix array (Wikipedia)](https://en.wikipedia.org/wiki/Suffix_array) - Sorted suffixes built by doubling, powering substring and repeated-pattern queries. Reference for Suffix Arrays.

## Searching

### Encyclopedia

- [Binary search algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Binary_search_algorithm) - The halving argument, the exact iteration count, and the preconditions that make it correct. Reference for Binary Search.
- [Linear search (Wikipedia)](https://en.wikipedia.org/wiki/Linear_search) - The scan-every-element baseline and its linear-time guarantee. Reference for Linear Search.

## Sorting

### Encyclopedia

- [Bubble sort (Wikipedia)](https://en.wikipedia.org/wiki/Bubble_sort) - Adjacent-swap passes, early-exit optimisation, and the quadratic worst case. Reference for Bubble Sort.
- [Heapsort (Wikipedia)](https://en.wikipedia.org/wiki/Heapsort) - In-place selection via a max-heap: sift-down, heapify, and the extraction loop. Reference for Heapsort.
- [Insertion sort (Wikipedia)](https://en.wikipedia.org/wiki/Insertion_sort) - Growing a sorted prefix one element at a time; adaptive on nearly sorted input. Reference for Insertion Sort.
- [Merge sort (Wikipedia)](https://en.wikipedia.org/wiki/Merge_sort) - Divide to single elements, then merge sorted runs in linear passes. Reference for Merge Sort.
- [Quicksort (Wikipedia)](https://en.wikipedia.org/wiki/Quicksort) - Partition around a pivot and recurse; the average-case analysis behind its speed. Reference for Quicksort.
- [Selection sort (Wikipedia)](https://en.wikipedia.org/wiki/Selection_sort) - Repeatedly selecting the smallest remaining value; minimal writes at quadratic comparisons. Reference for Selection Sort.

## Textbooks

### Reference

- [Introduction to Algorithms — Cormen, Leiserson, Rivest & Stein (MIT Press)](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/) - CLRS, the standard algorithms textbook: rigorous treatment of sorting, data structures and analysis.
- [The Algorithm Design Manual — Skiena (algorist)](https://www.algorist.com/) - Practical algorithm design with a catalogue of problem-solving techniques and war stories.

## Visualisations

### Reference

- [VisuAlgo](https://visualgo.net/en) - Animated visualisations of sorting, searching and data-structure operations, built as a teaching aid at NUS.
- [CP-Algorithms](https://cp-algorithms.com/) - Community-maintained translations of e-maxx: concise algorithm and data-structure write-ups with competitive-programming implementations.

---

## Contributing

Help grow the DSA directory. Contributions of useful textbooks, encyclopedia entries, courses, visualisations, practice platforms and corrections are welcome — use the resource-specific issue forms or edit `packages/data/resources.csv` directly in a pull request.

- Entries live in `packages/data/resources.csv` — one row per resource, see [CONTRIBUTING.md](CONTRIBUTING.md) for the format.
- Curated collections live in `packages/data/collections.json`.
- The README is generated by `packages/data/scripts/to-readme.ts` — edit the data files, not this file.

## Inclusion criteria

A resource belongs in the directory when it:

- Is relevant to data-structures or algorithms education, theory, implementation or practice.
- Has a clear, publicly accessible primary source (website, repository, paper or DOI).
- Is useful for learning, teaching, interviewing or evaluating algorithmic arguments.
- Has an accurate, concise description — no marketing copy.
- Is not already listed (check the `url` column for duplicates).

## About

Awesome DSA exists to make data structures and algorithms navigable and computable: a single, structured, openly licensed map of high-quality references, paired with interactive explanations and visualisations. The project is maintained by [@hieudoanm](https://github.com/hieudoanm) and the community.

Data sources: `packages/data/resources.csv` (resources), `packages/data/collections.json` (collections). Exports are generated into the landing site, this README and `resources.db` — all reproducible via the scripts in `packages/data/scripts/`.
