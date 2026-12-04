#!/usr/bin/env python3
"""
Genera piezas de Instagram para Espacio Vivo a partir de fotos reales del
catálogo (Supabase). Sin IA generativa: la foto es la del producto.

Uso:
    python3 scripts/social-post.py producto <id> <foto> <nombre> "<categoria>" "<precio>" <salida>
    python3 scripts/social-post.py tip "<titulo>" "<bajada>" <salida>

Salida: 1080 x 1350 px (4:5), el formato con mas alcance en el feed.
"""
import sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1080
CREAM = (246, 243, 238)
INK = (26, 26, 26)
GOLD = (176, 141, 87)
MUTED = (110, 102, 92)

FONT_DISPLAY = "/System/Library/Fonts/Supplemental/Didot.ttc"
FONT_SANS = "/System/Library/Fonts/Supplemental/Avenir Next.ttc"
FONT_SANS_BOLD = "/System/Library/Fonts/Supplemental/Avenir Next.ttc"


def font(path, size, index=0):
    return ImageFont.truetype(path, size, index=index)


def tracked(draw, xy, text, f, fill, tracking=0, anchor=None):
    """Dibuja texto con espaciado entre letras (letter-spacing)."""
    x, y = xy
    if anchor == "ra":
        total = sum(draw.textlength(c, font=f) + tracking for c in text) - tracking
        x -= total
    for c in text:
        draw.text((x, y), c, font=f, fill=fill)
        x += draw.textlength(c, font=f) + tracking


def wrap(draw, text, f, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        probe = f"{cur} {w}".strip()
        if draw.textlength(probe, font=f) <= max_w:
            cur = probe
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def crop_cover(im, w, h):
    im = im.convert("RGB")
    scale = max(w / im.width, h / im.height)
    nw, nh = int(im.width * scale + 0.5), int(im.height * scale + 0.5)
    im = im.resize((nw, nh), Image.LANCZOS)
    left = (nw - w) // 2
    top = (nh - h) // 2
    return im.crop((left, top, left + w, top + h))


def base_canvas():
    canvas = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(canvas)
    # Barra superior: marca
    tracked(d, (64, 52), "ESPACIO VIVO", font(FONT_SANS_BOLD, 26, 1), INK, tracking=5)
    d.text((W - 64, 46), "LIMA · PERÚ", font=font(FONT_SANS, 22, 0),
           fill=MUTED, anchor="ra")
    d.line([(64, 104), (W - 64, 104)], fill=(214, 205, 192), width=2)
    return canvas, d


def footer(canvas, d, eyebrow, title, price):
    """Franja inferior con nombre, sello y precio."""
    y = 745
    d.line([(64, y - 40), (W - 64, y - 40)], fill=(214, 205, 192), width=2)

    tracked(d, (64, y - 8), eyebrow.upper(), font(FONT_SANS_BOLD, 22, 1), GOLD, tracking=4)

    f_title = font(FONT_DISPLAY, 70, 0)
    lines = wrap(d, title, f_title, W - 128)[:2]
    ty = y + 44
    for ln in lines:
        d.text((64, ty), ln, font=f_title, fill=INK)
        ty += 78

    # Pie: sello + precio
    by = H - 96
    tracked(d, (64, by), "FABRICADO A MEDIDA · GARANTÍA 1 AÑO",
            font(FONT_SANS_BOLD, 20, 1), MUTED, tracking=2)
    d.text((W - 64, by - 8), price, font=font(FONT_SANS_BOLD, 36, 1),
           fill=INK, anchor="ra")
    d.text((W - 64, by + 38), "@espaciovivo.vip", font=font(FONT_SANS, 22, 0),
           fill=GOLD, anchor="ra")


def producto(pid, photo, name, category, price, out):
    canvas, d = base_canvas()
    top, bottom = 130, 700
    ph = crop_cover(Image.open(photo), W, bottom - top)
    canvas.paste(ph, (0, top))
    # Fundido suave del borde inferior de la foto hacia el cream
    fade = Image.new("L", (1, 70))
    for i in range(70):
        fade.putpixel((0, i), int(255 * (1 - i / 70)))
    fade = fade.resize((W, 70))
    canvas.paste(Image.new("RGB", (W, 70), CREAM), (0, bottom - 70), fade)
    d = ImageDraw.Draw(canvas)
    footer(canvas, d, category, name, price)
    canvas.save(out, "PNG", optimize=True)
    print(out)


def tip(title, lead, out):
    canvas, d = base_canvas()
    f_title = font(FONT_DISPLAY, 82, 0)
    lines = wrap(d, title, f_title, W - 128)
    y = 240
    for ln in lines:
        d.text((64, y), ln, font=f_title, fill=INK)
        y += 92

    d.line([(64, y + 30), (200, y + 30)], fill=GOLD, width=6)

    f_lead = font(FONT_SANS, 38, 0)
    y += 90
    for ln in wrap(d, lead, f_lead, W - 128):
        d.text((64, y), ln, font=f_lead, fill=MUTED)
        y += 54

    tracked(d, (64, H - 150), "COTIZA TUS MEDIDAS POR WHATSAPP", font(FONT_SANS_BOLD, 22, 1), INK, tracking=3)
    d.text((64, H - 108), "+51 983 724 711", font=font(FONT_SANS_BOLD, 40, 1), fill=GOLD)
    d.text((W - 64, H - 96), "@espaciovivo.vip", font=font(FONT_SANS, 22, 0),
           fill=MUTED, anchor="ra")
    canvas.save(out, "PNG", optimize=True)
    print(out)


if __name__ == "__main__":
    if sys.argv[1] == "producto":
        producto(*sys.argv[2:])
    elif sys.argv[1] == "tip":
        tip(*sys.argv[2:])
    else:
        raise SystemExit("modo desconocido")
