# 10 — Implementation plan

## Done

- Monorepo scaffold: workspace, turbo, hooks, CI, branding assets
- Data package: schema, parser, validator, JSON/SQLite/README exporters
- Landing: searchable directory, resource detail pages, collection routes,
  static export
- 25 DSA references and three field-guide collections generated from the
  bibliographies of the interactive theory notes
- DSA module migrated into `packages/landing`: routes, visualisers, notes,
  components and tests, with `/games/engineering` paths preserved
- Separate desktop/Tauri package removed in favour of the single static web app

## Next

1. Expand subject/access/license metadata only where authoritative evidence
   exists
2. Health-check automation — triage `check:health` reports into issues
3. Enrich interactive cross-links between theory topics and directory resources
