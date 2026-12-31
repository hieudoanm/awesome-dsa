# 05 — Data model

## Resource

One row per resource in `resources.csv`:

- `id` — stable lowercase-hyphen slug, never renamed or reused
- `name`, `description`, `url` — required; `url` unique across rows
- `category`, `subcategory` — required; categories are the broad DSA
  fields and subcategories describe the reference format
- `city`, `country` — headquarters of the maintainer or institution when
  applicable; usually empty for references
- `status` — active|archived|discontinued|unknown; `last_verified` as YYYY-MM-DD
  only when actually verified
- optional socials: `github_url`, `linkedin_url`, `instagram_url`,
  `twitter_url`, `youtube_url`
- decision metadata: `access` (free|freemium|paid|mixed), `license`
  (SPDX-style), `modality` (controlled DSA subject/method tags),
  `platform` (lowercase-hyphen format/delivery tags); semicolon-separated
  multiples

`type` and `slug` are derived in `parseResources` — never CSV columns.

## Collection

Named grouping in `collections.json` referencing resource ids. Every collection
has a `series`; current series are field guides for algorithms,
data structures, and visualisations/practice.
Collections are rendered at `/collections` and `/collections/[slug]` and also
exported as open data.

## Invariants

- `schema.json` is the versioned contract; validator enforces sync with the
  parser and controlled vocabularies
- empty metadata means unknown — never `-`, `N/A` or guesses
