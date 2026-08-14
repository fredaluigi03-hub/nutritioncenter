"""Rimuove lo sfondo da una o piu foto e le ricompone su uno sfondo navy con
glow teal, coerente con la palette del sito (nessuna modifica al soggetto:
solo sfondo, luce, colore, risoluzione).

Uso:
    python process-photo-pair.py foto1.jpg foto2.png ...

Richiede: pip install rembg pillow
Ogni file produce <nome>_clean.jpg accanto all'originale, 900x1200 (3:4),
pronto per lo slider drag prima/dopo del sito.
"""

import sys
from rembg import remove
from PIL import Image, ImageFilter, ImageDraw

CANVAS_W, CANVAS_H = 900, 1200  # 3:4, coerente con l'aspect-ratio dello slider

NAVY_DEEP = (10, 31, 34)
NAVY_PANEL = (18, 51, 56)
TEAL_GLOW = (94, 235, 212)


def make_background(w, h):
    base = Image.new("RGB", (w, h), NAVY_DEEP)
    grad = Image.new("L", (1, h))
    for y in range(h):
        t = y / h
        grad.putpixel((0, y), int(255 * (0.15 + 0.35 * t)))
    grad = grad.resize((w, h))
    panel_layer = Image.new("RGB", (w, h), NAVY_PANEL)
    base = Image.composite(panel_layer, base, grad)

    # glow teal soffuso dietro al soggetto: accento leggero, il navy resta dominante
    mask = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(mask)
    cx, cy = w // 2, int(h * 0.46)
    rx, ry = int(w * 0.34), int(h * 0.28)
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=60)
    mask = mask.filter(ImageFilter.GaussianBlur(130))
    glow_layer = Image.new("RGB", (w, h), TEAL_GLOW)
    return Image.composite(glow_layer, base, mask)


def upscale_sharpen(im, factor=1.6):
    w, h = im.size
    im2 = im.resize((int(w * factor), int(h * factor)), Image.LANCZOS)
    return im2.filter(ImageFilter.UnsharpMask(radius=2, percent=65, threshold=2))


def process(path):
    im = Image.open(path).convert("RGB")
    cut = remove(im)
    cut = upscale_sharpen(cut, 1.6)

    # bbox su alpha sogliato: getbbox() include anche pixel semi-trasparenti
    # spuri (rumore del matting), che sballano il centraggio sul canvas
    alpha = cut.split()[-1]
    bbox = alpha.point(lambda a: 255 if a > 30 else 0).getbbox()
    if bbox:
        cut = cut.crop(bbox)

    target_h = int(CANVAS_H * 0.90)
    scale = target_h / cut.height
    new_w = max(1, int(cut.width * scale))
    cut_resized = cut.resize((new_w, target_h), Image.LANCZOS)

    bg = make_background(CANVAS_W, CANVAS_H).convert("RGBA")
    x = (CANVAS_W - new_w) // 2
    y = CANVAS_H - target_h - int(CANVAS_H * 0.02)
    bg.alpha_composite(cut_resized, (x, y))

    out_path = path.rsplit(".", 1)[0] + "_clean.jpg"
    bg.convert("RGB").save(out_path, quality=92)
    print(path, "->", out_path)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    for p in sys.argv[1:]:
        process(p)
