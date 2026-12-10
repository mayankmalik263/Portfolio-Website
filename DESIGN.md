---
name: Mayank Malik — portfolio
description: Personal site of an AI/ML engineer and student community leader. Direction "Bold Type" (live since 10 December 2026).
colors:
  ink: "#0C0C0C"
  panel: "#131313"
  line: "#2A2A2A"
  paper: "#F2F0EA"
  hud: "#8C8A84"
  body-muted: "#A8A59E"
  sodium: "#FFD23F"
  dim-name: "#6A6A6A"
typography:
  display:
    fontFamily: "Big Shoulders Display, sans-serif"
    fontWeight: 800
    textTransform: uppercase
    lineHeight: 0.92
    letterSpacing: "0.005em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  data:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.6875rem to 0.875rem"
    textTransform: none
rounded:
  all: "0"
  dots: "9999px"
spacing:
  page-gutter: "20px phone, 32px from 640px, 48px from 1024px (header, footer)"
  content-width: "1152px (.shell), 768px (.shell-narrow)"
  section-gap: "112px to 144px"
---

# Design System: Mayank Malik — portfolio

> **Status (10 December 2026).** The site now uses the **Bold Type** direction. It comes from the A1 Gallery round: Mayank picked design 5 (eliotbesson.com) as a reference for layout and feel, and the mockup is "Pick 5 · Bold Type" on the "Round 3: A1 picks" page of the design canvas. It replaces the Agent Arena look. The tokens above are live in `src/app/globals.css`, `tailwind.config.ts` and `src/app/layout.tsx`.

## The idea

Type does the work. The page is ink black with paper-white text. Very large, narrow capitals carry the voice. Small Geist Mono text carries data: stacks, dates, contexts, the clock. Sodium yellow appears only where something is active or important: the current project, the status dot, the meeting point of the Venn rings, focus, the nav underline.

The reference is for mechanics and feel only. Do not copy its words, images or code.

## Who it is for

AI/ML recruiters and startup founders. They must see three things fast:
1. He builds real AI systems (Parakh, Agent Fleet, MASS).
2. He ships production websites (Rawbin, Waffle Da!).
3. He leads people (UPES IET, PR and sponsorship).

| Page | Mode | What success means |
|---|---|---|
| Home | Experience | The visitor reads the hero, points at project names, then opens a project or the resume. |
| Work | Read | The visitor scans roles fast. |
| Projects, project detail | Experience, then Read | The work leads. The text explains it. |
| Writing, privacy | Read | 65–75 characters per line (`.shell-narrow`). |
| Contact | Operate | The visitor sends a message without doubt. |

## Colours

One dark theme only (`forcedTheme="dark"`).

| Token (Tailwind name) | Hex | Job |
|---|---|---|
| ink (`graphite`) | `#0C0C0C` | Page ground, text on paper and sodium |
| panel (`panel`) | `#131313` | Cards, the project preview |
| line (`line`) | `#2A2A2A` | Borders and rules |
| paper (`bone`) | `#F2F0EA` | Main text, the main button fill |
| hud (`hud`) | `#8C8A84` | Small data text (5.5:1 on ink) |
| body muted | `#A8A59E` | Hero paragraph, inactive nav |
| dim name | `#6A6A6A` | Inactive project names, 84 px only (3.6:1, large text) |
| sodium (`sodium`) | `#FFD23F` | The one accent, used sparingly |

- The Tailwind names stayed the same (`graphite`, `bone`, `hud`, `panel`, `line`, `sodium`), so older components took the new values without edits.
- shadcn tokens map onto these: `--primary` is sodium, `--ring` is sodium, `--radius` is 0. Raw values live as `--arena-*` CSS variables.

## Type

- **Big Shoulders Display 800, uppercase, tracking 0.005em, leading 0.92:** h1, h2, project names, the footer call. Never body text. Do not use negative tracking with this face.
- **Geist:** body text, 14–16 px.
- **Geist Mono, sentence case:** nav, buttons, stacks, contexts, dates, the clock. 11–14 px. Use it for data, not as decoration.
- No eyebrow labels above headings. No all-caps mono labels.

## Shapes and layout

- Radius 0. Only status dots and the Venn rings are round.
- `.shell` (max 1152 px) for wide sections, `.shell-narrow` (max 768 px) for reading pages.
- Depth: a 1 px `line` border or a `panel` fill. No shadows.

## The home page

1. **Hero** (`components/bold/BoldHero.tsx`): three centred lines, "I build AI agents / and the products / around them", then the intro and the status line.
2. **Featured strip** (`FeaturedStrip.tsx`): six screenshots, greyed at rest, colour on hover and focus.
3. **Work list** (`WorkList.tsx`): project names in 84 px type. Pointing at a name, or focusing it, opens the project in the preview card. Below 1024 px the card is hidden and each row shows its context.
4. **Venn** (`Venn.tsx`): AI agents, full-stack products and leading teams, with a sodium dot where they meet.
5. Skills, communities, location map and recent posts, with plain `ArenaHeading` titles.
6. **Footer**: "Let's talk" in display type (a mailto link), contact form, resume, socials, the Dehradun clock.

## Motion

Calm. One authored moment, and motion that answers the visitor.
- Hero load: each line rises out of its own mask once (`.bold-rise`, 0.9 s, `cubic-bezier(0.16, 1, 0.3, 1)`, 80 ms stagger). The text under it fades in. Plain CSS, so it does not wait for JavaScript.
- Hover and focus: screenshots regain colour and scale to 1.04; project names change colour (200 ms); the preview crossfades (150 ms, opacity only).
- Section rules draw out when they scroll into view. `Reveal` still rises sections once.
- Taps get a press state on pointer-down (`active:scale-[0.97]`).
- Page change: a sodium bar runs across the top, and the page fades in over 150 ms (`app/template.tsx`).
- The header hides on the way down and comes back on the way up.
- `prefers-reduced-motion`: no rise, no fade, no scale. Translucent layers keep their `surface-*` fallbacks.

Removed with Agent Arena: the custom cursor, the grid spotlight, the tool marquee, the outline name marquee, the 3D project ribbon on the home page, and scramble text in the header, footer and headings.

## Do's and don'ts

**Do**
- Show real work: screenshots, real roles, real photos.
- Keep sodium rare. If two things on one screen are yellow, one of them is wrong.
- Selected tabs and chips, and the main button, use a paper fill with ink text. Sodium shows only on hover, the active project, status dots and focus.
- Check 1440, 1024 and 375 px, and the keyboard.

**Don't**
- Don't add a second accent colour.
- Don't use gradient text, soft shadows or glass as decoration.
- Don't invent numbers or proof.
