# 09 — Testing strategy

## Data

- `validate` is the primary test: schema sync, controlled vocabularies,
  duplicate ids/urls, URL formats, date formats — errors fail CI
- `resources.test.ts` covers the parser (derived type/slug, tag splitting)

## Landing

- Per-file route tests in `src/app/**/__tests__/` (home, collections, resource
  detail pages, layout, error, loading, not-found, global-error, sitemap)
- Component behaviour tests in `src/components/__tests__/` — behaviour, not
  implementation

## Interactive DSA tree

- Pure game logic is tested with colocated Vitest specs
- Markdown parsing and catalog utilities have unit tests
- Playwright e2e covers the migrated game routes

## CI gates

- typecheck, lint, test, build, validate, export-freshness and awesome-lint
- unit coverage plus Playwright e2e for the unified landing package
