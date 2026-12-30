#!/usr/bin/env python3
"""Generate PNG favicons for the Malik academic site.

Renders the site's brandmark (7 skewed rounded bars, teal to navy) onto a
soft rounded square, matching dist/favicon.svg. Produces:
  - favicon-32.png       (32x32, browser tab)
  - apple-touch-icon.png (180x180, iOS home screen)
"""
import math
from PIL import Image, ImageDraw

TEAL = (8, 126, 128, 255)
NAVY = (18, 58, 85, 255)
BG = (244, 250, 251, 255)

# Bar heights in a 64-unit viewBox, matching favicon.svg (bar 0 at left).
HEIGHTS = [12, 24, 36, 44, 28, 18, 12]
COLORS = [TEAL, TEAL, TEAL, TEAL, NAVY, NAVY, NAVY]
BAR_W = 4.5
GAP = 3.5
SHEAR = math.tan(math.radians(8))


def render(size: int) -> Image.Image:
    scale = size / 64.0
    # Oversample 4x for smooth edges, downsample at the end.
    s = size * 4
    sc = s / 64.0
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=14 * sc, fill=BG)

    bars = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    bd = ImageDraw.Draw(bars)
    total = len(HEIGHTS) * BAR_W + (len(HEIGHTS) - 1) * GAP
    x = (64 - total) / 2
    for h, color in zip(HEIGHTS, COLORS):
        y0 = (64 - h) / 2
        bd.rounded_rectangle(
            [x * sc, y0 * sc, (x + BAR_W) * sc, (y0 + h) * sc],
            radius=2.2 * sc, fill=color,
        )
        x += BAR_W + GAP

    # Horizontal shear about the vertical centre, output -> input mapping.
    cx_offset = SHEAR * (s / 2)
    bars = bars.transform(
        (s, s), Image.AFFINE,
        (1, -SHEAR, cx_offset, 0, 1, 0),
        resample=Image.BICUBIC,
    )
    img.alpha_composite(bars)
    return img.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    import sys
    out_dir = sys.argv[1] if len(sys.argv) > 1 else "."
    render(32).save(f"{out_dir}/favicon-32.png", optimize=True)
    render(180).save(f"{out_dir}/apple-touch-icon.png", optimize=True)
    print("wrote favicon-32.png and apple-touch-icon.png")
