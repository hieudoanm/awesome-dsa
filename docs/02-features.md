# 02 — Features

## Current

- Canonical CSV dataset with schema validation (`pnpm validate`)
- Generated README.md passing awesome-lint (`export:readme`)
- JSON + SQLite exports (`export:json`, `export:sqlite`)
- `llms.txt` dataset summary for LLM consumers
- Static website at `/`: hero, field grid, foundational reading and a full
  directory with search and filters
- Static detail routes for every resource (`/resources/[slug]`) and curated
  field-guide collections (`/collections` + `/collections/[slug]`)
- Public open-data mirrors under `public/data/`
- Integrated interactive DSA tree with 18 theory topics, visualisers,
  simulations, experiments and laboratories
- GitHub enrichment dry-run (`enrich:github`) and URL health report
  (`check:health`)

## Deliberately absent

- Investment advice, rankings or opinionated comparison scores
- A runtime API or server-rendered backend

## Planned

- Dataset expansion by contributing agents against the documented schema
- Richer subject/format metadata as sources are verified
