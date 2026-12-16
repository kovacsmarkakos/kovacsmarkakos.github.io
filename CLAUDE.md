# Portfolio project instructions

- Read `README.md` first. The site is static Astro + Tailwind 4: pages in `src/pages/`, shared parts in `src/components/` (case-study parts in `src/components/case/`), tokens and utilities in `src/styles/global.css`. Source images live in `src/assets/images/` and are turned into AVIF at build time; never reference images from `public/`.
- Keep the same visual design, case-study copy, image placement and crops, local fonts, and original routes. Preserve section deep links, keyboard navigation, focus, mobile menu behaviour, back-to-top, hover states and reduced-motion handling.
- Keep the page as one responsive DOM: use the `tablet:` and `desktop:` variants, not separate markup per breakpoint. Avoid adding client-side JavaScript unless a behaviour needs it.
- This is a frontend-only site. Do not add an API, a CMS, secrets or remote replacements for local assets unless explicitly requested.
- Use the 375, 800 and 1280 CSS pixel reference PNGs and layout JSON files in `reference/` for design intent. Never implement a screenshot as the page. Preserve flexible layout between those widths.
- Run `pnpm check && pnpm build` after changes. Check case-study routes by direct load as well as navigation. For visual changes, compare before and after with `scripts/visual-diff.mjs`. Report what was checked and any remaining gaps; do not call the site pixel-perfect without a screenshot diff.
