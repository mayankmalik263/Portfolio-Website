# Mayank Malik — Logo guide (Node)

## 1. The logo

- **Idea:** a one-line M whose meeting point is its own node: the place where things connect.
- **Versions:** horizontal (`node-horizontal*`) · stacked (`node-stacked*`) · symbol only (`node-symbol*`) · wordmark only (`node-wordmark.svg`).
- **Small sizes:** below 48 px, use the small cut (`node-symbol-small.svg`) or the tile (`node-tile.svg`). Its lines are heavier and its node is bigger, so the gap stays open.
- **Files:** SVG for screens. PNG at 1200 px for documents and slides. Browser and app icons are in `web/`. Paste `web/head-snippet.html` into the page head.
- **Source:** `design/logo/build_logo.py` builds every SVG. `design/logo/render.mjs` renders the PNGs. Change the script, not the files.

## 2. Clear space

Keep a clear zone of **1 node** around the logo on all sides. A node is the diameter of the round dot. The zone scales with the logo.

## 3. Minimum size

| Version | Screen |
|---|---|
| Horizontal | 120 px wide |
| Stacked | 64 px wide |
| Symbol | 24 px (normal cut) · 16 px (small cut or tile) |

## 4. Colour

| Name | HEX | RGB | Use |
|---|---|---|---|
| Ink | #0C0C0C | 12, 12, 12 | background |
| Paper | #F2F0EA | 242, 240, 234 | lines and name |
| Sodium | #FFD23F | 255, 210, 63 | the node only |

**Approved pairs:**
- Paper lines + sodium node on ink (main).
- All paper on ink.
- All black on white or paper.

Sodium is only for the node. Do not use sodium for the lines or the name.

## 5. Type

The name is constructed from straight shapes. It is not a font. Do not type the name in a font to rebuild the logo. The site type stays Big Shoulders Display, Geist and Geist Mono.

## 6. Do not

- Do not stretch, squash or rotate the logo.
- Do not move the node, or join it to the lines.
- Do not use more colours than these three.
- Do not add shadows, outlines, gradients or glows.
- Do not change the size or spacing between the mark and the name.
- Do not put the logo on a busy photo without an ink panel behind it.

## 7. Motion

The header logo has two animations, after the motion of the reference site.

- **Intro (on page load):** the logo slides in from the left, from −50 vw and scale 1.2, over 1.2 s (`expo.out`), at 1.4 s into the page intro.
- **Hover:** the lines unwind (0.55 s, `power3.inOut`) and fade out at 0.4 s, and the node shrinks to nothing. At the same time, "MAYANK MALIK" rises in letter by letter, from grey to paper, 0.7 s `expo.out`, 0.045 s apart. Leaving plays the same motion backwards.
- **Reduced motion:** the mark shows at rest, and the name shows with no motion.

## 8. Notes

- Trademark clearance is not checked. Do a trademark search before you use the logo for business.
- The master files are filled outlines. The header uses a stroke version of the same geometry, so that the lines can draw.
