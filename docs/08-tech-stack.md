# 08 — Tech stack

## Data

- Node 26 native TypeScript (type stripping) — erasable syntax only
- `node:sqlite` for the SQLite export — no native dependencies
- No runtime dependencies in `packages/data`

## Landing

- Next.js 16 App Router, `output: "export"`, Turbopack
- React 19, TypeScript strict
- Tailwind CSS v4 + DaisyUI v5
- Vitest + Testing Library
- Playwright for interactive-route smoke tests
- `marked` + `yaml` for Markdown notes and frontmatter

## Workspace

- pnpm 12 + Turborepo
- prettier + eslint; husky + lint-staged + commitlint
- GitHub Actions: `ci-landing.yaml` and `resource-health.yaml`
