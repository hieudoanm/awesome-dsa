# @awesome-dsa/data

The canonical DSA directory dataset for awesome-dsa: `resources.csv`, one row
per curated reference.

## Schema

| Column          | Required | Description                                  |
| --------------- | -------- | -------------------------------------------- |
| `name`          | yes      | Display name                                 |
| `id`            | yes      | Stable lowercase-hyphen identifier           |
| `description`   | yes      | One-line summary                             |
| `city`          | no       | Headquarters city                            |
| `country`       | no       | Headquarters country                         |
| `category`      | yes      | Broad DSA field                              |
| `subcategory`   | yes      | Reference format within the field            |
| `status`        | yes      | `active`/`archived`/`discontinued`/`unknown` |
| `last_verified` | no       | Verification date (`YYYY-MM-DD`)             |
| `url`           | yes      | Primary link (http/https)                    |
| `github_url`    | no       | GitHub repo/org                              |
| `linkedin_url`  | no       | LinkedIn profile                             |
| `instagram_url` | no       | Instagram profile                            |
| `twitter_url`   | no       | X/Twitter profile                            |
| `youtube_url`   | no       | YouTube channel                              |
| `access`        | no       | `free`/`freemium`/`paid`/`mixed`             |
| `license`       | no       | SPDX-style license identifier                |
| `modality`      | no       | Semicolon-separated DSA subject/method tags  |
| `platform`      | no       | Semicolon-separated format/delivery tags     |

## Commands

```bash
pnpm validate      # check schema, required fields, URL format, duplicates
pnpm export:json   # resources.json + landing public mirrors/llms.txt
pnpm export:sqlite # resources.db
pnpm export:readme # root README.md
pnpm typecheck     # tsc --noEmit
```

`collections.json` groups resources into field-guide collections. Collections
reference resources by stable `id` and require a nonempty `series`.

`pnpm export:json` regenerates `packages/landing/src/data/resources.json`;
`pnpm export:sqlite` writes `resources.db`; `pnpm export:readme` regenerates the
root `README.md`. `pnpm build` runs the json+sqlite exports — turbo's `^build`
ordering keeps `resources.json` fresh before the landing builds.
