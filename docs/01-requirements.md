# 01 — Requirements

## Functional

- Maintain every directory resource as one row in `packages/data/resources.csv`
- Validate the dataset in CI (schema, controlled vocabularies, duplicates)
- Generate README.md, JSON and SQLite exports from the dataset; CI fails when
  committed output is stale
- Render the dataset as a searchable, filterable static website at `/`
- Preserve the DSA theory and visualiser routes under `/games/engineering`
- Pass `awesome-lint` on the generated README

## Non-functional

- Fully static web artifacts — no server runtime anywhere
- Reproducible: generated data artifacts regenerate byte-identically from the
  canonical data
- Node 26 native TypeScript (type stripping) for data scripts — no build step
- Fast gates: typecheck, lint, test and build all run locally

## Constraints

- `id` values are stable identifiers — never renamed once assigned
- Metadata fields are evidence-based: empty means unknown, never inferred
- Game logic stays separated from route and rendering code
