"""Build favicons from the real OneOrbit OO mark."""
from __future__ import annotations

import io
import struct
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "public"
SOURCE = ROOT / "brand" / "logo-h.png"


def is_ink(pixel: tuple[int, ...]) -> bool:
    r, g, b = pixel[:3]
    return r < 232 or g < 232 or b < 232


def bbox_ink(im: Image.Image) -> tuple[int, int, int, int]:
    px = im.load()
    w, h = im.size
    min_x, min_y, max_x, max_y = w, h, 0, 0
    for y in range(h):
        for x in range(w):
            if is_ink(px[x, y]):
                if x < min_x:
                    min_x = x
                if y < min_y:
                    min_y = y
                if x > max_x:
                    max_x = x
                if y > max_y:
                    max_y = y
    return min_x, min_y, max_x + 1, max_y + 1


def crop_oo_mark(im: Image.Image) -> Image.Image:
    """Keep the linked-O mark; drop the ONEORBIT wordmark to the right."""
    rgba = im.convert("RGBA")
    left, top, right, bottom = bbox_ink(rgba)
    full = rgba.crop((left, top, right, bottom))
    px = full.load()
    w, h = full.size
    col_counts = []
    for x in range(w):
        count = 0
        for y in range(h):
            if is_ink(px[x, y]):
                count += 1
        col_counts.append(count)

    threshold = max(2, int(h * 0.015))
    started = False
    gap_start = None
    split = None
    for x, count in enumerate(col_counts):
        if count > threshold:
            started = True
            if gap_start is not None and x - gap_start >= 10 and gap_start > w * 0.25:
                split = gap_start
                break
            gap_start = None
        elif started and gap_start is None:
            gap_start = x
    if split is None:
        split = int(w * 0.38)
    mark = full.crop((0, 0, split, h))
    ml, mt, mr, mb = bbox_ink(mark)
    pad = 2
    return mark.crop(
        (
            max(0, ml - pad),
            max(0, mt - pad),
            min(mark.size[0], mr + pad),
            min(mark.size[1], mb + pad),
        )
    )


def ring_focus(mark: Image.Image) -> Image.Image:
    """Crop to the overlapping O's so tab size is the brand, not empty orbit."""
    w, h = mark.size
    return mark.crop((int(w * 0.04), int(h * 0.02), int(w * 0.76), int(h * 0.98)))


def fit_square(
    mark: Image.Image,
    size: int,
    pad_ratio: float = 0.02,
    cover: bool = False,
) -> Image.Image:
    out = Image.new("RGBA", (size, size), (255, 255, 255, 255))
    box = max(1, int(size * (1 - 2 * pad_ratio)))
    scale = (
        max(box / mark.width, box / mark.height)
        if cover
        else min(box / mark.width, box / mark.height)
    )
    dw = max(1, int(mark.width * scale))
    dh = max(1, int(mark.height * scale))
    fitted = mark.resize((dw, dh), Image.Resampling.LANCZOS)
    out.paste(fitted, ((size - dw) // 2, (size - dh) // 2), fitted)
    return out.convert("RGBA")


def write_ico(path: Path, images: list[Image.Image]) -> None:
    """Write a PNG-in-ICO file Chrome actually accepts (16/32/48)."""
    pngs: list[bytes] = []
    for im in images:
        buf = io.BytesIO()
        im.save(buf, format="PNG")
        pngs.append(buf.getvalue())
    count = len(images)
    offset = 6 + 16 * count
    header = struct.pack("<HHH", 0, 1, count)
    entries = b""
    body = b""
    for im, png in zip(images, pngs):
        w, h = im.size
        entries += struct.pack(
            "<BBBBHHII",
            w if w < 256 else 0,
            h if h < 256 else 0,
            0,
            0,
            1,
            32,
            len(png),
            offset,
        )
        offset += len(png)
        body += png
    path.write_bytes(header + entries + body)


def main() -> None:
    src = Image.open(SOURCE)
    mark = crop_oo_mark(src)
    rings = ring_focus(mark)
    print("mark", mark.size, "rings", rings.size)

    for name, size in {
        "favicon-16.png": 16,
        "favicon-32x32.png": 32,
        "oo-favicon.png": 32,
        "favicon-32.png": 64,
    }.items():
        fit_square(rings, size, cover=True).save(ROOT / name, format="PNG", optimize=True)

    for name, size in {
        "favicon.png": 192,
        "apple-touch-icon.png": 180,
        "favicon-512.png": 512,
    }.items():
        fit_square(mark, size, pad_ratio=0.04, cover=False).save(
            ROOT / name, format="PNG", optimize=True
        )

    write_ico(
        ROOT / "favicon.ico",
        [
            fit_square(rings, 32, cover=True),
            fit_square(rings, 16, cover=True),
            fit_square(rings, 48, cover=True),
        ],
    )
    print("wrote favicons", (ROOT / "favicon.ico").stat().st_size)


if __name__ == "__main__":
    main()
