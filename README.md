# Mark Kovacs Design — portable portfolio

This is the working React 19, Vite 8, TypeScript and Tailwind CSS 4 rebuild of the Figma Sites portfolio. It runs independently of Figma Make. Assets and fonts are local in `public/assets/`; there are no secrets, backend services or CMS dependencies. The files in `reference/` are for comparison only and are not served by the production build. `reference/AGENTS.md` applies to the original archive, not to everyday development in this portable repo.

## Get started

Use Node.js 22.12 or newer within Node 22 and pnpm 10.34.3 (also listed in `.mise.toml`). From this folder:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite. For Claude Code, run `claude` from this folder and paste `START-HERE-PROMPT.md`. Claude Code also reads `CLAUDE.md` automatically.

```bash
pnpm exec tsc --noEmit
pnpm build
pnpm preview
```

## Images

The original full-size PNGs live in `source-images/` and are not served. The site serves an AVIF copy of each (`public/assets/<name>.avif`, colour kept at full resolution so UI edges stay crisp), at most 1600 px wide (2560 px for the case-study heroes), the same file on every screen size. Images below the hero load lazily. To add or replace an image, put the PNG in `source-images/` and regenerate (needs [uv](https://docs.astral.sh/uv/)):

```bash
uv run --no-project --with pillow python scripts/optimize-images.py
```

Then reference it in the page as `/assets/<name>.avif` with `loading="lazy" decoding="async"`.

## Deploy

Deploy `dist/` at the origin root. Configure the static host to serve `index.html` for non-file paths, so a fresh visit to a case-study URL works. The source preserves the original `noindex, nofollow`; change that only if you intend the public site to be indexed.

| Page | Route | Desktop / tablet / mobile reference nodes |
| --- | --- | --- |
| Home | `/` | `1:323` / `1:637` / `1:951` |
| Ormonde Jayne | `/ormondejayne` | `12:139` / `12:451` / `12:763` |
| BMW Excellence Club | `/bmwexcellenceclub` | `73:298` / `73:391` / `73:484` |
| Bramley | `/bramley` | `2017:3831` / `2017:3914` / `2017:3997` |

Use the PNG and layout JSON paths in `reference/manifest.json` (relative to `reference/`). That manifest describes the source archive; only the design references and original guidance are included here, not the original generated TSX or CMS/site serialization. The working implementation is under `src/`. Keep the original archive separately if you need the raw Sites data later.
