#!/usr/bin/env python3
"""Generate Hexly PNG icons (16/32/48/128) from a vector-style droplet design.

Renders a high-resolution master (gradient droplet + highlight) with Pillow and
downsamples with LANCZOS for crisp small icons. No external assets required.
"""
import math
import os

from PIL import Image, ImageDraw

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "extension", "icons")
MASTER = 1024
SIZES = [128, 48, 32, 16]

# Gradient stops (top -> bottom), vivid to signal a color tool.
STOPS = [(0x6A, 0x5B, 0xFF), (0xB4, 0x5B, 0xFF), (0xFF, 0x6B, 0x9D)]


def lerp(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def gradient_color(t):
    # t in [0,1] across the two-segment gradient
    if t <= 0.5:
        return lerp(STOPS[0], STOPS[1], t / 0.5)
    return lerp(STOPS[1], STOPS[2], (t - 0.5) / 0.5)


def droplet_mask(size):
    """White droplet on black, antialiased via 2x supersampling."""
    ss = size * 2
    mask = Image.new("L", (ss, ss), 0)
    d = ImageDraw.Draw(mask)

    cx = ss / 2
    r = ss * 0.30
    cy = ss * 0.62
    apex = (cx, ss * 0.12)

    # Tangent points from apex to the body circle for a smooth teardrop.
    dist = cy - apex[1]
    phi = math.acos(max(-1.0, min(1.0, r / dist)))
    base_ang = -math.pi / 2  # apex is straight up from center (screen coords)
    a1 = base_ang - phi
    a2 = base_ang + phi
    t1 = (cx + r * math.cos(a1), cy + r * math.sin(a1))
    t2 = (cx + r * math.cos(a2), cy + r * math.sin(a2))

    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
    d.polygon([apex, t1, t2], fill=255)

    return mask.resize((size, size), Image.LANCZOS)


def build_master():
    img = Image.new("RGBA", (MASTER, MASTER), (0, 0, 0, 0))

    # Vertical gradient fill.
    grad = Image.new("RGBA", (MASTER, MASTER), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grad)
    for y in range(MASTER):
        gd.line([(0, y), (MASTER, y)], fill=gradient_color(y / (MASTER - 1)) + (255,))

    mask = droplet_mask(MASTER)
    img.paste(grad, (0, 0), mask)

    # Soft highlight on the upper-left of the body (sits well inside the drop).
    hl = Image.new("RGBA", (MASTER, MASTER), (0, 0, 0, 0))
    hd = ImageDraw.Draw(hl)
    hx, hy, hr = MASTER * 0.40, MASTER * 0.55, MASTER * 0.085
    hd.ellipse([hx - hr, hy - hr * 1.6, hx + hr, hy + hr * 1.6],
               fill=(255, 255, 255, 160))
    img = Image.alpha_composite(img, hl)

    return img


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    master = build_master()
    for size in SIZES:
        out = master.resize((size, size), Image.LANCZOS)
        out.save(os.path.join(OUT_DIR, f"icon{size}.png"))
        print(f"wrote icon{size}.png")


if __name__ == "__main__":
    main()
