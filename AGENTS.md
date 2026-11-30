# AGENTS.md

## What this is
OddVectors org site, built with Astro 5 and deployed to GitHub Pages at https://oddvectors.github.io.

## Map
- `src/data/apps.ts`: one entry per app, which feeds the home page cards.
- `src/pages/<slug>.astro`: one product page per app.
- `src/components/`: Logo (arrow grid), ArrowField (hero canvas), Copy (command with copy button).
- `src/layouts/Base.astro`: nav, footer, global theme tokens.
- `public/<slug>/`: app icons and screenshots.

## Commands
- `npm run dev`, `npm run build`, `npm run preview`
- A push to main deploys through `.github/workflows/deploy.yml`.

## Gotchas
- Astro 5 is pinned because Astro 6 needs Node >= 22.23.4.
- Copy follows the home repo unslop rules: no em dashes.
