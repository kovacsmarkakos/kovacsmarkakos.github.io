# Mark Kovacs Design — portfolio

A static portfolio site built with [Astro](https://astro.build) and [Tailwind CSS 4](https://tailwindcss.com). Every page is plain HTML and CSS with one responsive layout; the only JavaScript is two small inline scripts (the mobile menu and the scroll-in animation). There is no backend, CMS or secret.

## Get started

Use Node.js 22 (22.23.4 or newer) and pnpm 10.34.3, as listed in `.mise.toml`. From this folder:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Before committing, check types and build:

```bash
pnpm check && pnpm build
pnpm preview   # serves dist/ on http://localhost:4321
```

## Layout of the code

| Path | What it holds |
| --- | --- |
| `src/pages/` | One file per route: `index`, `ormondejayne`, `bmwexcellenceclub`, `bramley`, plus `404`. |
| `src/layouts/Base.astro` | `<head>`, skip link, header, footer and the scroll-in script. |
| `src/components/` | Header (with the mobile menu), footer, contact links, home sections and project cards. |
| `src/components/case/` | The shared case-study parts: hero, intro, contents, numbered chapters, galleries, panels and screenshots. |
| `src/data/site.ts` | Links (CV, LinkedIn, email), home section ids and case-study chapter ids. |
| `src/styles/global.css` | Tailwind import, design tokens (colours, breakpoints, font) and a few utilities. |
| `src/scripts/appear.ts` | Scroll-in animation; skipped for visitors who prefer reduced motion. |
| `src/assets/` | Source images and the subset web fonts. |

Breakpoints are `tablet` (800 px) and `desktop` (1280 px); below 800 px is the phone layout. A few utilities in `global.css` keep the original design's details:

- `lh-110` / `lh-120`: line heights of 1.1 / 1.2, rounded to whole pixels.
- `rule-t`, `rule-b`, `rule-l`: 1 px dividers drawn inside the box, so they never move the layout. To drop one at a breakpoint, reset its variable, for example `tablet:[--rule-b:0_0_#0000]`.
- `copy`: body text (16 px grey, 18 px on desktop).

## Images

Put the original PNG in `src/assets/images/<page>/` and import it in the page. At build time Astro writes one AVIF per image (quality 80, full colour resolution so UI edges stay crisp), at most 1600 px wide or 2560 px for case-study heroes. `src/components/Img.astro` sets these limits. Images below the hero load lazily.

## Fonts

Only Rethink Sans is used, plus two arrow glyphs (⇗ ⇑) from Noto Sans Math. Both are subset to WOFF2 from the originals in `source-fonts/`. If the copy gains characters outside Latin-1 and the usual quotes and dashes, add them to `scripts/subset-fonts.py` and re-run it:

```bash
uv run --no-project --with fonttools --with brotli python scripts/subset-fonts.py
```

## Visual diff

`scripts/visual-diff.mjs` screenshots every page at 375, 600, 800, 1024, 1280 and 1440 px in the installed Microsoft Edge, and compares two runs pixel by pixel, along with the visible text, links and ids:

```bash
node scripts/visual-diff.mjs capture http://localhost:4321 ../shots/before
# make changes, rebuild, preview
node scripts/visual-diff.mjs capture http://localhost:4321 ../shots/after
node scripts/visual-diff.mjs compare ../shots/before ../shots/after ../shots/diff
```

Set `PAGES=home,bramley` to capture only some pages. Keep the screenshots outside the repository.

## Deploy

Deploy `dist/` at the origin root on any static host. Each route is its own HTML file (`/bramley` is `bramley.html`), so direct visits work without a single-page-app fallback; the host should serve `404.html` for unknown paths. The pages keep the original `noindex, nofollow`; change that only if you want the site indexed.

Live at https://kovacsmarkakos.github.io. Every push to `main` builds and deploys through `.github/workflows/deploy.yml` (GitHub Pages, source: GitHub Actions).

## Design references

`reference/designs/` holds the original Figma Sites screenshots and layout trees at 375, 800 and 1280 px, and `reference/manifest.json` maps them to pages. They are for comparison only and are not served.
