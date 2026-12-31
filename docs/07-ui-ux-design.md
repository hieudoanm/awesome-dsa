# 07 — UI/UX design

Static multi-route directory site plus a game-like learning app.

## Landing layout

- Hero: logo, one-line pitch, search input, dataset statistics
- Field grid: one card per DSA field with entry counts, deep-linking to
  the filtered directory (`/?category=…`)
- Foundational reading: curated cards for core references
- Directory: full catalogue grouped by field with text search and
  field/type/subject/format filters
- Collections: searchable index plus one static page per field guide
- Footer: pointer to `resources.csv` and CONTRIBUTING.md

## Interactive app

- Routes remain under `/games/engineering`
- Theory pages render Markdown notes; lab and game pages render interactive
  implementations
- Shared game components handle payoff matrices, round history, score and
  result states

## Conventions

- Tailwind CSS v4 + DaisyUI v5; repo-specific `awesome-dsa-*` themes
- Phosphor icons (`react-icons/pi`) only
- Resource names link to internal detail pages; external icons link to the
  resource website and socials
