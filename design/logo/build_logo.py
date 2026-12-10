"""Build the final "Node" logo for Mayank Malik (concept B, chosen 10 Dec 2026).

Run:  python design/logo/build_logo.py
Writes the masters to design/logo/final/ and the header data to src/components/logo-data.ts
(this repo) and to bold-study/src/components/logo-data.ts (the study app, if it exists).

Idea: a monoline M whose meeting point is its own node, the place where things connect.
Construction (symbol canvas 256 x 256, before the 1.12 optical scale):
  - stems at x 62 and 194, from y 50 to 206, stroke 26, round caps and joins
  - diagonals at exactly 60 deg; they stop at 56 % of the way to the node, so a clear gap stays
  - node: a circle of radius 19 at (128, 50 + 66 * tan 60)
Small-size cut (16-48 px): stroke 36, node radius 27, diagonals stop at 47 %.
Masters are filled outlines (rectangles + circles, all wound the same way), so no strokes and no fonts.
The wordmark is a constructed condensed caps alphabet from straight polygons: cap 100, stem 16.
"""
import json
import math
import os

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "final")
TS_OUTS = [
    os.path.normpath(os.path.join(ROOT, "..", "..", "src", "components", "logo-data.ts")),
    os.path.normpath(os.path.join(ROOT, "..", "..", "..", "bold-study", "src", "components", "logo-data.ts")),
]
os.makedirs(OUT, exist_ok=True)

INK, PAPER, SODIUM = "#0C0C0C", "#F2F0EA", "#FFD23F"
S = 16      # wordmark stem
GAP = 8     # letter gap
WORD = 26   # word gap
# Optical kerning for diagonal pairs (open space between slanted letters looks wider than it is).
KERN = {("A", "Y"): -7, ("Y", "A"): -7, ("M", "A"): -1, ("A", "N"): -1, ("A", "L"): -2}


def fmt(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def poly(pts):
    area = sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]))
    if area < 0:
        pts = pts[::-1]  # clockwise on screen for every shape, so overlaps never cut holes
    return "M" + " L".join(f"{fmt(x)} {fmt(y)}" for x, y in pts) + " Z"


def circle(cx, cy, r):
    # Two clockwise arcs.
    return (f"M{fmt(cx - r)} {fmt(cy)} A{fmt(r)} {fmt(r)} 0 1 1 {fmt(cx + r)} {fmt(cy)} "
            f"A{fmt(r)} {fmt(r)} 0 1 1 {fmt(cx - r)} {fmt(cy)} Z")


def rect(x, y, w, h):
    return poly([(x, y), (x + w, y), (x + w, y + h), (x, y + h)])


def capsule(p, q, w):
    """Outline of a stroke from p to q with width w and round caps."""
    (x0, y0), (x1, y1) = p, q
    d = math.hypot(x1 - x0, y1 - y0)
    nx, ny = -(y1 - y0) / d * w / 2, (x1 - x0) / d * w / 2
    return [poly([(x0 + nx, y0 + ny), (x1 + nx, y1 + ny), (x1 - nx, y1 - ny), (x0 - nx, y0 - ny)]),
            circle(x0, y0, w / 2), circle(x1, y1, w / 2)]


# ---- the mark --------------------------------------------------------------------------------
def mark_geometry(stroke=26, r=19, f=0.56, lx=62, rx=194, top=50, bot=206, scale=1.12):
    run = (rx - lx) / 2
    node = (128, top + run * math.tan(math.radians(60)))
    ldx, ldy = node[0] - lx, node[1] - top
    le = (lx + ldx * f, top + ldy * f)
    re = (rx - ldx * f, top + ldy * f)

    def sc(p):  # optical scale around the canvas centre
        return (128 + (p[0] - 128) * scale, 128 + (p[1] - 128) * scale)

    pts = {k: sc(v) for k, v in dict(lb=(lx, bot), lt=(lx, top), le=le, rb=(rx, bot), rt=(rx, top), re=re,
                                     node=node).items()}
    return pts, stroke * scale, r * scale


def mark_paths(stroke=26, r=19, f=0.56, **kw):
    p, w, rr = mark_geometry(stroke, r, f, **kw)
    lines = (capsule(p["lb"], p["lt"], w) + capsule(p["lt"], p["le"], w)
             + capsule(p["rb"], p["rt"], w) + capsule(p["rt"], p["re"], w))
    return " ".join(lines), circle(*p["node"], rr), p, w, rr


# ---- the wordmark ----------------------------------------------------------------------------
def g_M(x, W=64):
    c = x + W / 2
    vy = (W / 2 - S / 2) * math.tan(math.radians(75))
    return [rect(x, 0, S, 100), rect(x + W - S, 0, S, 100),
            poly([(x, 0), (x + S, 0), (c + S / 2, vy), (c - S / 2, vy)]),
            poly([(x + W - S, 0), (x + W, 0), (c + S / 2, vy), (c - S / 2, vy)])], W


def g_A(x, W=56):
    c = x + W / 2
    return [poly([(x, 100), (x + S, 100), (c + S / 2, 0), (c - S / 2, 0)]),
            poly([(x + W - S, 100), (x + W, 100), (c + S / 2, 0), (c - S / 2, 0)]),
            rect(x + 11, 64, W - 22, 14)], W


def g_Y(x, W=56, j=54):
    c = x + W / 2
    return [poly([(x, 0), (x + S, 0), (c + S / 2, j), (c - S / 2, j)]),
            poly([(x + W - S, 0), (x + W, 0), (c + S / 2, j), (c - S / 2, j)]),
            rect(c - S / 2, j - 6, S, 100 - j + 6)], W


def g_N(x, W=54):
    return [rect(x, 0, S, 100), rect(x + W - S, 0, S, 100),
            poly([(x, 0), (x + S, 0), (x + W, 100), (x + W - S, 100)])], W


def g_K(x, W=54):
    return [rect(x, 0, S, 100),
            poly([(x + S, 44), (x + W - 19, 0), (x + W, 0), (x + S, (W - S) * math.tan(math.radians(60)))]),  # 60 deg outer edge
            poly([(x + S + 4, 48), (x + W, 100), (x + W - 19, 100), (x + S - 2, 64)])], W


def g_L(x, W=44):
    return [rect(x, 0, S, 100), rect(x, 84, W, 16)], W


def g_I(x):
    return [rect(x, 0, S, 100)], S


GLYPHS = {"M": g_M, "A": g_A, "Y": g_Y, "N": g_N, "K": g_K, "L": g_L, "I": g_I}
NAME = "MAYANK MALIK"


def wordmark(text=NAME):
    """Returns (letters, width): letters = [(char, x, width, path)] with kerning applied."""
    x, prev, out = 0.0, None, []
    for ch in text:
        if ch == " ":
            x += WORD - GAP
            prev = None
            continue
        x += KERN.get((prev, ch), 0) if prev else 0
        parts, w = GLYPHS[ch](0)
        out.append((ch, x, w, " ".join(parts)))
        x += w + GAP
        prev = ch
    return out, x - GAP


LETTERS, NAME_W = wordmark()


def name_path(dx=0, dy=0, k=1.0):
    return "".join(f'<path transform="translate({fmt(dx + x * k)} {fmt(dy)}) scale({fmt(k)})" d="{d}"/>'
                   for _, x, _, d in LETTERS)


# ---- files -----------------------------------------------------------------------------------
def svg(w, h, body, title, bg=None):
    rect_bg = f'<rect width="100%" height="100%" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fmt(w)} {fmt(h)}" width="{fmt(w)}" '
            f'height="{fmt(h)}" role="img"><title>{title}</title>{rect_bg}{body}</svg>\n')


def write(name, text):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as fh:
        fh.write(text)


lines, dot, P, W_STROKE, R_NODE = mark_paths()
small_lines, small_dot, *_ = mark_paths(stroke=36, r=27, f=0.47, lx=58, rx=198, top=46, bot=210, scale=1.1)


def mark_body(line_fill, dot_fill, l=lines, d=dot):
    return f'<path fill="{line_fill}" d="{l}"/><path fill="{dot_fill}" d="{d}"/>'


# Symbol masters (256 canvas).
write("node-symbol.svg", svg(256, 256, mark_body("#000", "#000"), "Mayank Malik"))
write("node-symbol-small.svg", svg(256, 256, mark_body("#000", "#000", small_lines, small_dot), "Mayank Malik"))
write("node-symbol-color.svg", svg(256, 256, mark_body(PAPER, SODIUM), "Mayank Malik", bg=INK))

# Browser icons. favicon.svg follows the tab colour: ink on light tabs, paper + sodium node on dark tabs.
os.makedirs(os.path.join(OUT, "web"), exist_ok=True)
write(os.path.join("web", "favicon.svg"), svg(256, 256,
      '<style>.l,.n{fill:#0C0C0C}@media (prefers-color-scheme:dark){.l{fill:#F2F0EA}.n{fill:#FFD23F}}</style>'
      f'<path class="l" d="{small_lines}"/><path class="n" d="{small_dot}"/>', "Mayank Malik"))
# Tile for PNG/ICO sizes and home-screen icons: ink square, paper lines, sodium node (small cut, 80 % size).
write("node-tile.svg", svg(256, 256,
      f'<rect width="256" height="256" rx="56" fill="{INK}"/>'
      f'<g transform="translate(128 124) scale(0.8) translate(-128 -128)">{mark_body(PAPER, SODIUM, small_lines, small_dot)}</g>',
      "Mayank Malik"))
# Maskable (Android): full-bleed ink, mark inside the 60 % safe circle.
write("node-maskable.svg", svg(256, 256,
      f'<rect width="256" height="256" fill="{INK}"/>'
      f'<g transform="translate(128 126) scale(0.6) translate(-128 -128)">{mark_body(PAPER, SODIUM, small_lines, small_dot)}</g>',
      "Mayank Malik"))

# Mark bounding box (for lockups).
mx0 = P["lt"][0] - W_STROKE / 2
mx1 = P["rt"][0] + W_STROKE / 2
my0 = P["lt"][1] - W_STROKE / 2
my1 = P["lb"][1] + W_STROKE / 2


def placed_mark(x, y, h, line_fill, dot_fill):
    k = h / (my1 - my0)
    return (f'<g transform="translate({fmt(x)} {fmt(y)}) scale({fmt(k)}) translate({fmt(-mx0)} {fmt(-my0)})">'
            f'{mark_body(line_fill, dot_fill)}</g>', (mx1 - mx0) * k)


# Horizontal lockup: mark 1.5 x cap height, wordmark centred on it, gap 0.44 x cap.
CAP, MH, HGAP = 100, 150, 44
for tag, lf, df, nf, bg in [("", "#000", "#000", "#000", None), ("-color", PAPER, SODIUM, PAPER, INK)]:
    m, mw = placed_mark(0, 0, MH, lf, df)
    body = m + f'<g fill="{nf}">{name_path(mw + HGAP, (MH - CAP) / 2)}</g>'
    write(f"node-horizontal{tag}.svg", svg(mw + HGAP + NAME_W, MH, body, "Mayank Malik", bg))

# Stacked lockup: mark on top, wordmark below at cap 56.
SCAP, SGAP = 56, 40
sw = NAME_W * SCAP / 100
for tag, lf, df, nf, bg in [("", "#000", "#000", "#000", None), ("-color", PAPER, SODIUM, PAPER, INK)]:
    m, mw = placed_mark((sw - (mx1 - mx0) * MH / (my1 - my0)) / 2, 0, MH, lf, df)
    body = m + f'<g fill="{nf}">{name_path(0, MH + SGAP, SCAP / 100)}</g>'
    write(f"node-stacked{tag}.svg", svg(sw, MH + SGAP + SCAP, body, "Mayank Malik", bg))

# Wordmark only.
write("node-wordmark.svg", svg(NAME_W, 100, f'<g fill="#000">{name_path()}</g>', "Mayank Malik"))

# ---- data for the animated header (stroke version: the lines must draw and unwind) ------------
Pm, Wm, Rm = mark_geometry()
k = 1 / 256  # header uses a 0..1 box scaled by CSS
data = {
    "stroke": round(Wm, 2),
    "lines": [f"M{fmt(Pm['lb'][0])} {fmt(Pm['lb'][1])} L{fmt(Pm['lt'][0])} {fmt(Pm['lt'][1])} "
              f"L{fmt(Pm['le'][0])} {fmt(Pm['le'][1])}",
              f"M{fmt(Pm['rb'][0])} {fmt(Pm['rb'][1])} L{fmt(Pm['rt'][0])} {fmt(Pm['rt'][1])} "
              f"L{fmt(Pm['re'][0])} {fmt(Pm['re'][1])}"],
    "node": [round(Pm["node"][0], 2), round(Pm["node"][1], 2), round(Rm, 2)],
    "letters": [{"ch": ch, "x": round(x, 2), "w": w, "d": d} for ch, x, w, d in LETTERS],
    "width": round(NAME_W, 2),
}
ts = ("// Generated by design/logo/build_logo.py in the Portfolio repo. Do not edit by hand.\n"
      "// Node logo: mark geometry on a 256 x 256 canvas (stroke version, for drawing and unwinding),\n"
      "// and the constructed MAYANK MALIK letters on a cap height of 100.\n"
      f"export const LOGO = {json.dumps(data, indent=2)} as const;\n")
for ts_out in TS_OUTS:
    if os.path.isdir(os.path.dirname(ts_out)):
        with open(ts_out, "w", encoding="utf-8") as fh:
            fh.write(ts)
print("wordmark width", round(NAME_W, 2), "| mark box", [round(v, 1) for v in (mx0, my0, mx1, my1)])
