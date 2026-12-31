# 04 — Architecture

pnpm/turbo monorepo.

## Packages

- `packages/data` — canonical dataset (`resources.csv`, `collections.json`,
  `schema.json`) plus validation/export scripts
- `packages/landing` — Next.js 16 static-export website rendering the dataset,
  interactive DSA notes and visualisers

## Data flow

```
packages/data/resources.csv ──► README.md (generated)
                          ├─► resources.db (SQLite)
                          ├─► landing/src/data/resources.json ──► static HTML
                          ├─► landing/public/data mirrors
                          └──► llms.txt
```

The directory dataset is the single source of truth; README and website are
views. Interactive DSA material is split by concern inside the landing:
routes under `src/app/games/(stem)/engineering`, implementations under
`src/games/stem/engineering`, and Markdown sources under
`src/notes/stem/engineering`.

## Conventions

- No server runtime anywhere: every web artifact is a static export
- Landing consumes JSON at build time — never hardcoded entries
- Validation runs in CI: schema checks, export freshness, site build, unit
  coverage and Playwright e2e
