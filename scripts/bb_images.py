"""Bazaar Bhav post images, themed by topic.

Usage:  python3 scripts/bb_images.py spec.json out.png
Spec (JSON):
  {"template": "news" | "board" | "samjho" | "calendar",
   "topic": "gold" | "silver" | "crude" | "rupee" | "rates" | "govt" | "tax" | "market",
   "badge": "GOLD · NEWS", "title": "...", "title2": "...(accent line, optional)", "subtitle": "...",
   "big": [["label", "value", "sub", "up|down|flat"], ...]        # news: 1-3 key numbers
   "rows": [["SECTION"], ["name", "value", "change", "pct", "up|down"], ...]   # board
   "flow": [["RBI", "lends to banks", "at 5.50%"], ...]           # samjho (3 boxes, optional)
   "lines": ["...", "..."]                                        # samjho / news extra lines
   "example": {"head": "...", "rows": [["At 8.50%", "₹43,391 / month", ""], ["At 8.75%", "₹44,186", "down"]], "foot": "...", "foot2": "..."}
   "events": [["Mon 30 Nov", "India GDP (Jul–Sep)", "why it matters"], ...]   # calendar
   "means": "What it means: ...",                                 # news bottom box
   "date": "...", "source": "Sources: ..."}
"""
import json, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FD = "/usr/share/fonts/opentype/inter/"
XB, B, SB, M = FD + "Inter-ExtraBold.otf", FD + "Inter-Bold.otf", FD + "Inter-SemiBold.otf", FD + "Inter-Medium.otf"
F = lambda p, s: ImageFont.truetype(p, s)
W, H = 1080, 1350
INK, MUTE, LINE = (238, 242, 252), (150, 162, 190), (40, 52, 80)
UP, DOWN, FLAT = (34, 197, 139), (255, 93, 108), (150, 162, 190)

THEMES = {  # bg top, bg bottom, glow 1, glow 2, accent, chip text, card
    "gold":   ((28, 20, 6), (8, 6, 3), (251, 191, 36), (249, 115, 22), (252, 205, 90), (40, 26, 0), (36, 27, 10)),
    "silver": ((22, 26, 34), (7, 9, 14), (226, 232, 240), (125, 211, 252), (226, 232, 240), (20, 24, 32), (28, 33, 44)),
    "crude":  ((24, 12, 4), (5, 4, 3), (251, 146, 60), (180, 83, 9), (253, 166, 84), (36, 16, 0), (32, 18, 8)),
    "rupee":  ((6, 22, 18), (3, 8, 10), (34, 197, 94), (56, 189, 248), (110, 231, 160), (0, 30, 14), (10, 30, 28)),
    "rates":  ((8, 16, 38), (4, 6, 16), (96, 165, 250), (129, 140, 248), (147, 197, 253), (6, 16, 40), (14, 24, 52)),
    "govt":   ((14, 14, 22), (5, 6, 12), (255, 153, 51), (34, 197, 94), (255, 178, 102), (40, 20, 0), (24, 24, 36)),
    "tax":    ((20, 10, 34), (6, 4, 14), (192, 132, 252), (34, 211, 238), (216, 180, 254), (30, 10, 50), (30, 18, 48)),
    "market": ((8, 14, 28), (4, 7, 15), (34, 211, 238), (167, 139, 250), (245, 196, 81), (26, 18, 0), (13, 21, 40)),
}


def canvas(topic):
    t = THEMES.get(topic, THEMES["market"])
    im = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(im)
    for y in range(H):
        k = y / H
        d.line([(0, y), (W, y)], fill=tuple(int(t[0][i] * (1 - k) + t[1][i] * k) for i in range(3)))
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    g.ellipse((560, -260, 1340, 520), fill=t[2] + (70,))
    g.ellipse((-300, 900, 500, 1600), fill=t[3] + (45,))
    glow = glow.filter(ImageFilter.GaussianBlur(140))
    im = Image.alpha_composite(im.convert("RGBA"), glow)
    mark = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(mark).text((W - 470, -170), "₹", font=F(XB, 900), fill=(255, 255, 255, 12))
    im = Image.alpha_composite(im, mark).convert("RGB")
    d = ImageDraw.Draw(im)
    if topic == "govt":  # thin tricolour stripe
        for i, c in enumerate([(255, 153, 51), (240, 240, 240), (19, 136, 8)]):
            d.rectangle((0, i * 6, W, i * 6 + 6), fill=c)
    if topic == "gold":  # soft shimmer band
        sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(sh).polygon([(380, 0), (560, 0), (180, H), (0, H)], fill=(255, 220, 140, 14))
        im = Image.alpha_composite(im.convert("RGBA"), sh.filter(ImageFilter.GaussianBlur(30))).convert("RGB")
        d = ImageDraw.Draw(im)
    return im, d, t


def chip(d, t, x, y, text):
    f = F(B, 26)
    w = d.textlength(text, font=f)
    d.rounded_rectangle((x, y, x + w + 36, y + 46), 23, fill=t[4])
    d.text((x + 18, y + 9), text, font=f, fill=t[5])


def wrap(d, text, font, width):
    words, lines, cur = text.split(), [], ""
    for w_ in words:
        nxt = (cur + " " + w_).strip()
        if d.textlength(nxt, font=font) <= width:
            cur = nxt
        else:
            if cur:
                lines.append(cur)
            cur = w_
    if cur:
        lines.append(cur)
    return lines


def text_block(d, x, y, text, font, fill, width, gap=1.18):
    for ln in wrap(d, text, font, width):
        d.text((x, y), ln, font=font, fill=fill)
        y += int(font.size * gap)
    return y


def footer(d, src, note="Information only. Not advice."):
    d.line((64, H - 130, W - 64, H - 130), fill=LINE, width=2)
    if src:
        d.text((64, H - 112), src[:110], font=F(M, 22), fill=MUTE)
    d.text((64, H - 70), "@Bazaarbhav  ·  wisecrest.in", font=F(SB, 28), fill=INK)
    f = F(M, 24)
    d.text((W - 64 - d.textlength(note, font=f), H - 66), note, font=f, fill=MUTE)


def col(s):  # "up"/"down" = good/bad direction; "upbad" = rising but bad (e.g. inflation); "downgood" = falling but good
    return UP if s in ("up", "downgood") else DOWN if s in ("down", "upbad") else FLAT


def arr(s):
    return "▲ " if s in ("up", "upbad") else "▼ " if s in ("down", "downgood") else ""


def header(d, t, s, y=130):
    chip(d, t, 64, 60, s.get("badge", "BAZAAR BHAV"))
    f1 = F(XB, 74 if len(s.get("title", "")) < 22 else 62)
    y = text_block(d, 64, y, s.get("title", ""), f1, INK, W - 128, 1.12)
    if s.get("title2"):
        y = text_block(d, 64, y, s["title2"], f1, t[4], W - 128, 1.12)
    if s.get("subtitle"):
        y = text_block(d, 64, y + 10, s["subtitle"], F(M, 32), MUTE, W - 128) + 4
    return y + 20


def news(s, im, d, t):
    y = header(d, t, s)
    big = s.get("big", [])[:3]
    for lab, val, sub, sgn in big:
        bh = 190 if len(big) < 3 else 160
        d.rounded_rectangle((52, y, W - 52, y + bh), 24, fill=t[6], outline=t[4] if sgn != "flat" else LINE, width=2)
        d.text((88, y + 24), lab, font=F(SB, 30), fill=MUTE)
        d.text((88, y + 66), val, font=F(XB, 78 if len(big) < 3 else 62), fill=INK)
        if sub:
            f = F(B, 32)
            a = arr(sgn)
            d.text((W - 88 - d.textlength(a + sub, font=f), y + bh - 64), a + sub, font=f, fill=col(sgn))
        y += bh + 22
    for ln in s.get("lines", []):
        y = text_block(d, 64, y, "• " + ln, F(SB, 30), INK, W - 128) + 6
    if s.get("means"):
        y = max(y + 30, min(H - 400, y + 120))
        lines = wrap(d, s["means"], F(SB, 30), W - 200)[:4]
        hgt = 70 + 38 * len(lines)
        d.rounded_rectangle((52, y, W - 52, y + hgt), 24, fill=t[6], outline=t[4], width=2)
        d.text((88, y + 22), "WHAT IT MEANS FOR YOU", font=F(B, 24), fill=t[4])
        yy = y + 60
        for ln in lines:
            d.text((88, yy), ln, font=F(SB, 30), fill=INK)
            yy += 38
    if s.get("date"):
        d.text((64, H - 175), s["date"], font=F(B, 28), fill=t[4])
    footer(d, s.get("source", ""))


def board(s, im, d, t):
    y = header(d, t, s) + 10
    rows = s.get("rows", [])
    n = sum(1 for r in rows if len(r) > 1)
    step = 76 if n <= 10 else 64 if n <= 13 else 56
    fsz = 32 if step >= 76 else 28
    for r in rows:
        if len(r) == 1:
            y += 8
            d.text((64, y), r[0], font=F(B, 24), fill=t[4])
            y += 38
            continue
        name, val, ch, pc, sgn = r
        d.rounded_rectangle((52, y - 8, W - 52, y + step - 18), 14, fill=t[6])
        d.text((76, y + 4), name, font=F(SB, fsz), fill=INK)
        fv = F(B, fsz + 2)
        d.text((620 - d.textlength(val, font=fv), y + 2), val, font=fv, fill=INK)
        fc = F(M, fsz - 6)
        d.text((790 - d.textlength(ch, font=fc), y + 8), ch, font=fc, fill=MUTE)
        label = arr(sgn) + pc
        fp = F(B, fsz - 4)
        d.text((W - 76 - d.textlength(label, font=fp), y + 6), label, font=fp, fill=col(sgn))
        y += step
    footer(d, s.get("source", ""), "Values only. Not advice.")


def samjho(s, im, d, t):
    y = header(d, t, s)
    flow = s.get("flow")
    if flow:
        bw = (W - 128 - 2 * 32) // 3
        for i, (a, b_, c) in enumerate(flow[:3]):
            x = 64 + i * (bw + 32)
            d.rounded_rectangle((x, y, x + bw, y + 180), 22, fill=t[6], outline=LINE, width=2)
            d.text((x + 26, y + 26), a, font=F(XB, 38), fill=t[4])
            d.text((x + 26, y + 84), b_, font=F(SB, 27), fill=INK)
            d.text((x + 26, y + 126), c, font=F(M, 23), fill=MUTE)
            if i < 2:
                d.text((x + bw + 4, y + 60), "›", font=F(XB, 52), fill=t[4])
        y += 220
    for ln in s.get("lines", []):
        y = text_block(d, 64, y, ln, F(SB, 30), INK, W - 128) + 6
    ex = s.get("example")
    if ex:
        y = max(y + 14, 760)
        rows = ex.get("rows", [])
        hgt = 90 + 70 * len(rows) + (110 if ex.get("foot") else 0)
        d.rounded_rectangle((52, y, W - 52, y + hgt), 26, fill=t[6], outline=t[4], width=2)
        d.text((88, y + 28), ex.get("head", "EXAMPLE"), font=F(B, 28), fill=t[4])
        yy = y + 90
        for a, b_, sgn in rows:
            d.text((88, yy), a, font=F(SB, 34), fill=INK)
            fv = F(B, 40)
            d.text((W - 92 - d.textlength(b_, font=fv), yy - 4), b_, font=fv, fill=col(sgn) if sgn else INK)
            yy += 70
        if ex.get("foot"):
            d.line((88, yy, W - 88, yy), fill=LINE, width=2)
            d.text((88, yy + 20), ex["foot"], font=F(SB, 30), fill=INK)
            if ex.get("foot2"):
                d.text((88, yy + 62), ex["foot2"], font=F(M, 26), fill=MUTE)
    if s.get("date"):
        d.text((64, H - 190), s["date"], font=F(B, 32), fill=t[4])
    footer(d, s.get("source", ""), "Explainer, not advice.")


def calendar(s, im, d, t):
    y = header(d, t, s) + 6
    for day, what, why in s.get("events", [])[:7]:
        d.rounded_rectangle((52, y, W - 52, y + 118), 18, fill=t[6])
        d.text((80, y + 18), day, font=F(B, 26), fill=t[4])
        d.text((80, y + 52), what[:44], font=F(SB, 32), fill=INK)
        if why:
            d.text((80, y + 90), why[:70], font=F(M, 22), fill=MUTE)
        y += 134
    footer(d, s.get("source", ""))


def render(spec, out):
    im, d, t = canvas(spec.get("topic", "market"))
    {"news": news, "board": board, "samjho": samjho, "calendar": calendar}[spec.get("template", "news")](spec, im, d, t)
    im.save(out, optimize=True)


if __name__ == "__main__":
    render(json.load(open(sys.argv[1])), sys.argv[2])
