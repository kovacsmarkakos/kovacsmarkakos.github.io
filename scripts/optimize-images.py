"""Generate the AVIF images the site serves.

Reads every PNG in source-images/ and writes <name>.avif to public/assets/,
scaled down to at most MAX_WIDTH pixels wide (WIDE images get more room).
Aspect ratios are kept exactly, so crops on the page don't change.
Colour is stored at full resolution (4:4:4). Lossy WebP and 4:2:0 AVIF halve
it, which smears sharp edges between saturated UI colours and photos.

Run from the repository root:
    uv run --no-project --with pillow python scripts/optimize-images.py
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "source-images"
OUTPUT = ROOT / "public" / "assets"

# Body images render at most ~750 CSS px wide, so 1600 px stays sharp on 2x screens.
MAX_WIDTH = 1600
# Full-width case-study heroes span the viewport beside the sidebar.
WIDE = {
    "0594ccf972d6aa74f238c831c727c0472226327c": 2560,  # Ormonde Jayne hero
    "06381d7dde29ef80261acbc92b27f428e296b3fc": 2560,  # BMW Excellence Club hero
    "b46cf0850a4237d7f5d3750fa12c8835f6743034": 2560,  # Bramley hero
}
QUALITY = 80


def main() -> None:
    for path in sorted(SOURCE.glob("*.png")):
        with Image.open(path) as image:
            image.load()
            has_alpha = image.mode in ("RGBA", "LA", "P") and image.convert("RGBA").getchannel("A").getextrema()[0] < 255
            image = image.convert("RGBA" if has_alpha else "RGB")
            width = min(image.width, WIDE.get(path.stem, MAX_WIDTH))
            if width != image.width:
                image = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
            image.save(OUTPUT / f"{path.stem}.avif", "AVIF", quality=QUALITY, subsampling="4:4:4", speed=4)
            print(f"{path.stem[:8]}  ->  {image.width}x{image.height}")


if __name__ == "__main__":
    main()
