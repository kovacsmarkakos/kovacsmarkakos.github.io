"""Rebuild the two web fonts in src/assets/fonts/ from the originals in source-fonts/.

Rethink Sans keeps Latin-1 plus typographic quotes, dashes and the ellipsis, with every OpenType
feature and the full weight axis. "Arrows" holds only the two Noto Sans Math glyphs the site uses
(U+21D7 ⇗ and U+21D1 ⇑), because Rethink Sans has no arrows.

Run from the repository root (needs uv):
    uv run --no-project --with fonttools --with brotli python scripts/subset-fonts.py
If the copy gains characters outside these ranges, add them to RETHINK_UNICODES and re-run.
"""

from fontTools import subset

RETHINK_UNICODES = "U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026"
ARROW_UNICODES = "U+21D1,U+21D7"

for source, output, unicodes in [
    ("source-fonts/RethinkSans[wght].ttf", "src/assets/fonts/rethink-sans.woff2", RETHINK_UNICODES),
    ("source-fonts/NotoSansMath-Regular.otf", "src/assets/fonts/arrows.woff2", ARROW_UNICODES),
]:
    subset.main([source, f"--unicodes={unicodes}", "--layout-features=*", "--flavor=woff2", f"--output-file={output}"])
    print(f"wrote {output}")
