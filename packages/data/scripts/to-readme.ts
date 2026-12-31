// Regenerate the root README.md as an awesome-list from resources.csv.
// Run: node scripts/to-readme.ts  (Node 26 strips types natively)
// The README is GENERATED — edit resources.csv / collections.json, not this file.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listCategories, listTypes, parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const COLLECTIONS_PATH = join(HERE, '..', 'collections.json');
const README_PATH = join(HERE, '..', '..', '..', 'README.md');

const REPO = 'https://github.com/hieudoanm/awesome-dsa';
const SITE = 'https://hieudoanm.github.io/awesome-dsa';

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
const categories = listCategories(items);
const types = listTypes(items);
const collections = (
  JSON.parse(readFileSync(COLLECTIONS_PATH, 'utf8')) as {
    collections: { title: string; series: string; ids: string[] }[];
  }
).collections;

const sentence = (text: string): string =>
  /[.!?]$/.test(text) ? text : `${text}.`;

const entryLine = (item: (typeof items)[number]): string => {
  const metadata = [
    item.access === '' ? '' : `access:${item.access}`,
    item.license === '' ? '' : `license:${item.license}`,
    item.platform === '' ? '' : `format:${item.platform.split(';').join('/')}`,
    item.modality === '' ? '' : `subject:${item.modality.split(';').join('/')}`,
  ]
    .filter(Boolean)
    .join(' · ');
  return sentence(
    [
      `- [${item.name}](${item.url}) - ${sentence(item.description)}`,
      metadata === '' ? '' : `(${metadata})`,
    ]
      .filter((part) => part !== '')
      .join(' · ')
  );
};

const groupBySubcategory = (
  categoryItems: (typeof items)[number][]
): [string, (typeof items)[number][]][] => {
  const groups = new Map<string, (typeof items)[number][]>();
  for (const item of categoryItems) {
    const key = item.subcategory || 'General';
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return [...groups.entries()];
};

const sections = categories
  .map((category) => {
    const categoryItems = items.filter((item) => item.category === category);
    const groups = groupBySubcategory(categoryItems)
      .map(
        ([subcategory, group]) =>
          `### ${subcategory}\n\n${group.map(entryLine).join('\n')}\n`
      )
      .join('\n');
    return `## ${category}\n\n${groups}`;
  })
  .join('\n');

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/ /g, '-');

const countByCategory = (name: string): number =>
  items.filter((item) => item.category === name).length;

const contents = [
  'Overview',
  'At a glance',
  'Explore categories',
  'Resource directory',
  ...categories,
  'Inclusion criteria',
  'About',
]
  .map((heading) => `- [${heading}](#${slugify(heading)})`)
  .join('\n');

const markdownTable = (
  headers: string[],
  rows: string[][],
  rightAlignedColumns: number[] = []
): string => {
  const widths = headers.map((header, index) =>
    Math.max(header.length, 3, ...rows.map((row) => row[index].length))
  );
  const renderRow = (row: string[]): string =>
    `| ${row
      .map((cell, index) =>
        rightAlignedColumns.includes(index)
          ? cell.padStart(widths[index])
          : cell.padEnd(widths[index])
      )
      .join(' | ')} |`;
  const separator = widths.map((width, index) =>
    rightAlignedColumns.includes(index)
      ? `${'-'.repeat(width - 1)}:`
      : '-'.repeat(width)
  );
  return [
    renderRow(headers),
    `| ${separator.join(' | ')} |`,
    ...rows.map(renderRow),
  ].join('\n');
};

const categoryNav = markdownTable(
  ['Field', 'Resources'],
  categories.map((category) => [category, String(countByCategory(category))]),
  [1]
);

const atAGlance = markdownTable(
  ['', '', '', ''],
  [
    [
      `**${items.length}** resources`,
      `**${categories.length}** fields`,
      `**${types.length}** reference types`,
      `**${collections.length}** collections`,
    ],
  ]
);

const badge = (label: string, value: string, color: string): string =>
  `![${label}](https://img.shields.io/badge/${label}-${value}-${color})`;

const markdown = `# Awesome DSA [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

${badge('resources', String(items.length), '2dd4bf')} ${badge('categories', String(categories.length), '7c6cf0')} [![Contributors](https://img.shields.io/github/contributors/${REPO.replace('https://github.com/', '')})](${REPO}/graphs/contributors) [![Stars](https://img.shields.io/github/stars/${REPO.replace('https://github.com/', '')}?style=flat)](${REPO})

![Awesome DSA — interactive data structures and algorithms, with a structured resource directory](assets/branding/svg/og.svg)

A curated, machine-readable directory of data-structures and algorithms references — encyclopedia entries, courses, textbooks, interactive visualisations and foundational reading across sorting, searching and the core data structures.

The repository also contains the interactive Awesome DSA learning app: theory notes, games and simulations migrated from \`companion.duolingo.com\`.

## Contents

${contents}

## Overview

Awesome DSA combines two complementary artifacts. **The directory** contains ${items.length} curated external references, maintained as structured data in \`packages/data/resources.csv\` and rendered as a searchable static site. **The interactive app** contains 18 Markdown-authored theory topics and their companion visualisers in \`packages/landing\`.

The catalogue covers sorting, searching, data structures, complexity theory, and the textbooks, courses and visualisations that teach them. [Collections](${SITE}/collections) group foundational reading by field. The same canonical data powers CSV, JSON and SQLite exports, making the project reusable as a dataset rather than only readable as a list.

## At a glance

${atAGlance}

## Explore categories

${categoryNav}

## Resource directory

The full catalogue below is generated from \`packages/data/resources.csv\`. The [website](${SITE}) adds full-text search and filtering by field, reference type and metadata.

${sections}
---

## Contributing

Help grow the DSA directory. Contributions of useful textbooks, encyclopedia entries, courses, visualisations, practice platforms and corrections are welcome — use the resource-specific issue forms or edit \`packages/data/resources.csv\` directly in a pull request.

- Entries live in \`packages/data/resources.csv\` — one row per resource, see [CONTRIBUTING.md](CONTRIBUTING.md) for the format.
- Curated collections live in \`packages/data/collections.json\`.
- The README is generated by \`packages/data/scripts/to-readme.ts\` — edit the data files, not this file.

## Inclusion criteria

A resource belongs in the directory when it:

- Is relevant to data-structures or algorithms education, theory, implementation or practice.
- Has a clear, publicly accessible primary source (website, repository, paper or DOI).
- Is useful for learning, teaching, interviewing or evaluating algorithmic arguments.
- Has an accurate, concise description — no marketing copy.
- Is not already listed (check the \`url\` column for duplicates).

## About

Awesome DSA exists to make data structures and algorithms navigable and computable: a single, structured, openly licensed map of high-quality references, paired with interactive explanations and visualisations. The project is maintained by [@hieudoanm](https://github.com/hieudoanm) and the community.

Data sources: \`packages/data/resources.csv\` (resources), \`packages/data/collections.json\` (collections). Exports are generated into the landing site, this README and \`resources.db\` — all reproducible via the scripts in \`packages/data/scripts/\`.
`;

writeFileSync(README_PATH, markdown);
console.log(
  `wrote README.md — ${items.length} entries across ${categories.length} categories`
);
