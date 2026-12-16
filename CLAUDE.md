# Portfolio project instructions

- Read `README.md` and start with the existing implementation. `src/App.tsx` maps the four routes; `src/sites/` contains the breakpoint layouts and shared mobile navigation/contents links. `src/index.css` contains shared rules. All runtime assets are in `public/assets/`. Photos are served as AVIF generated from `source-images/` by `scripts/optimize-images.py` (see README "Images"); never reference the source PNGs directly.
- Keep the same visual design, case-study copy, image placement and crops, local fonts, and original routes. Preserve section deep links, keyboard navigation, focus, mobile menu behavior, back-to-top, hover states and reduced-motion handling.
- This is a frontend-only site. Do not add an API, a CMS, secrets, remote replacements for local assets or a new framework unless explicitly requested.
- Use the 375, 800, and 1280 CSS pixel reference PNGs and their corresponding layout JSON files in `reference/`. Never implement a screenshot as the page. Preserve flexible layout between those widths.
- Run `pnpm exec tsc --noEmit && pnpm build` after changes. Check case-study routes by direct load as well as navigation. Report what was checked and any remaining gaps; do not call the site pixel-perfect without a screenshot diff.
