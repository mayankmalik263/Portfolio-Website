---
name: Mayank Malik — portfolio
description: Personal site of an AI/ML engineer and student community leader. One look on every page, after the layout and motion of eliotbesson.com (own content). Live since 12 December 2026.
colors:
  ink: "#0D0D0D"
  paper: "#FAFAFA"
  chip: "#1A1A1A"
  chip-hover: "#262626"
  line: "#262626"
  muted: "#8F8F8F"
  sheet: "#EBEBEB"
  sodium: "#FFD23F"
typography:
  display:
    fontFamily: "Big Shoulders Display, sans-serif"
    fontWeight: 800
    textTransform: uppercase
    lineHeight: 0.9
    letterSpacing: "0.005em to 0.01em"
  statement:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.75rem) to clamp(2rem, 3.4vw, 48px)"
    fontWeight: 500
    lineHeight: 1.1 to 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem to 1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.6875rem to 0.75rem"
    textTransform: uppercase
rounded:
  chip: "4px (--radius)"
  image: "2px"
  dots: "9999px"
spacing:
  page-gutter: "20px phone, 40px from 640px, 80px from 768px (.shell, home sections); header 20px / 40px"
  reading-width: "768px centred (.shell-narrow)"
  header-height: "84px (fixed; inner pages get an 84px spacer)"
  breakpoint: "desk = 992px (motion switches between desktop and phone here)"
---

# Design System: Mayank Malik — portfolio

> **Status (12 December 2026).** Every page uses the home page look. The home page, header and footer came from the `bold-study` app, which rebuilt the layout and motion of eliotbesson.com with Mayank's own text, images, icons and free fonts. The inner pages took the same tokens and scroll motion on the same day. The tokens above are live in `src/app/globals.css`, `tailwind.config.ts` and `src/app/layout.tsx`. History: Agent Arena (Round 1), then Bold Type (10 Dec 2026), then this look.

## The idea

A quiet dark page where type and motion do the work. Very large, narrow capitals carry the names. Geist statements in medium weight carry the voice. Small mono capitals carry the data. Things answer the visitor: words come out of a blur, names grow when you point at them, and the page moves in layers as you scroll.

The reference is for layout and motion only. Do not copy its words, images, fonts, Lottie files or code. The footer credits it: "Layout and motion after eliotbesson.com".

## Who it is for

AI/ML recruiters and startup founders. They must see three things fast:
1. He builds real AI systems (Parakh, Agent Fleet, MASS).
2. He ships production websites (Rawbin, Waffle Da!).
3. He leads people (UPES IET, PR and sponsorship).

| Page | Mode | What success means |
|---|---|---|
| Home | Experience | The visitor watches the intro, scrolls the scenes, points at project names, then opens a project or the contact panel. |
| Work | Read | The visitor scans roles fast, tab by tab. |
| Projects, project page | Experience, then Read | The work leads. The text explains it. |
| Writing, blog post, privacy | Read | 65–75 characters per line (`.shell-narrow`). |
| Contact | Operate | The visitor sends a message without doubt. Email is first. |

## Colours

One dark theme only. The light `sheet` card appears only in the footer.

| Token (Tailwind name) | Hex | Job |
|---|---|---|
| ink (`ink`, `graphite`) | `#0D0D0D` | Page ground, text on paper |
| paper (`paper`, `bone`) | `#FAFAFA` | Main text, active tab, focus ring, selection, top bars |
| chip (`chip`, `panel`) | `#1A1A1A` | Buttons, tags, cards, form fields, tab bar |
| chip hover | `#262626` | Hover fill of chips |
| line (`line`) | `#262626` | Rules and borders |
| muted (`hud`) | `#8F8F8F` | Labels and secondary text. Statements use paper at 60 %. |
| sheet (`sheet`) | `#EBEBEB` | The footer card |
| sodium (`sodium`) | `#FFD23F` | The logo node only |

- Two names point at the same value (`ink` and `graphite`, `paper` and `bone`, `chip` and `panel`). The older names stay so the inner parts follow the tokens without edits. Use the home names in new code.
- shadcn variables map onto these: `--background` ink, `--foreground` paper, `--card`, `--secondary` and `--muted` chip, `--primary` and `--ring` paper, `--radius` 0.25 rem.

## Type

- **Big Shoulders Display 800, uppercase, leading 0.9:** the hero title, page titles, project names, timeline company names, the footer call-out. Never body text. No negative tracking with this face.
- **Geist 500, tracking −0.015em:** statements. Examples: "A few things I built lately", the About sentence, the note under each page title.
- **Geist 400:** body text, 14–16 px.
- **Geist Mono, uppercase, 11–12 px:** labels, nav, buttons, tags, dates (`.hud`). Use it for data and controls, not as decoration.

## Shapes and layout

- Chips (buttons, tags, cards, fields, tab bar) have 4 px corners. Images inside cards have 2 px corners. Dots and Venn rings are round.
- No borders on chips. Depth comes from the chip fill on ink. No shadows, no glass.
- `.shell`: full width with the home side padding (20 / 40 / 80 px). `.shell-narrow`: a centred 768 px reading column.
- The header is fixed and 84 px high. Inner pages get an 84 px spacer under it. The home hero leaves its own room.

## Shared parts

| Part | File | Job |
|---|---|---|
| Header | `components/Header.tsx` | Node logo with the hover unwind, nav (current page dimmed), contact `Pill`, phone menu, skip link. Hides on scroll down. |
| Pill | `components/Pill.tsx` | The button: dark chip, a dot, mono caps, 40 px high. On hover the label rolls and the dot splits into a three-dot wave. |
| Footer | `components/Footer.tsx` | Light `sheet` card with the call-out, sitemap, socials and the "Next page" card. |
| ContactPanel | `components/ContactPanel.tsx` | Side panel. Any element with `data-contact` opens it; its href is the no-JavaScript fallback. |
| Cursor | `components/Cursor.tsx` | A small label that trails the pointer over `data-cursor` elements (desktop). |
| SmoothScroll | `components/SmoothScroll.tsx` | Lenis (lerp 0.15) on the GSAP ticker. Measures every ScrollTrigger again after a route change or a page-height change. |
| PageTitle | `components/arena/PageTitle.tsx` | Inner page heading: letter rise, rule draw, note word reveal, scrubbed lift. |
| ScrollReveal | `components/motion/ScrollReveal.tsx` | Batch reveal of list items and blocks. |
| RiseText | `components/motion/RiseText.tsx` | Letters or words rise out of a mask, on load or on scroll. |
| MediaReveal | `components/motion/MediaReveal.tsx` | Pictures open from the bottom edge, settle from a zoom, then drift with the scroll. |
| ReadProgress | `components/motion/ReadProgress.tsx` | Thin paper bar at the top that fills with the reading position. |

Content for the home parts lives in `src/data/site.ts`; images in `public/work/`.

## The home page

1. **Hero** (`components/home/Hero.tsx`): "I build AI agents and their products", the intro lines, six project cards.
2. **Venn** (`Venn.tsx`): AI agents, products and teams. A sticky scene on desktop.
3. **About** (`About.tsx`): one statement with looping line icons, revealed word by word with the scroll.
4. **Work list** (`WorkList.tsx`): big project names. Pointing at one grows it and shows three thumbnails; the others dim.
5. **Stack** (`Stack.tsx`): a stack of project cards with up and down arrows.
6. **Footer**.

## Motion

GSAP + ScrollTrigger + `@gsap/react`, with Lenis smooth scroll. Shared settings are in `src/lib/gsap.ts`: `DESK` and `PHONE` media queries, `MOTION` and `REDUCE`. The CSS curve `--e` is `cubic-bezier(0.16, 1, 0.3, 1)`. The home timings are measured on the source; the full list is in the `motion-spec.md` of the `bold-study` app.

**Home**
- Intro: words rise from a mask (1 s expo.out, 0.15 s apart). The title shrinks from 3× (1.6 s expo.inOut). The cards rise out of a 12 px blur, middle first. Then the logo, nav and contact button fly in. Phones skip the shrink.
- Venn: the circles rise, their outlines draw, and the outer two slide together (scrub 0.5).
- Word reveal: each word comes from opacity 0, 20 px lower and a 4 px blur (`RV_FROM`, power4.out).
- Line icons draw on and off in a loop (0.65 s draw, 0.5 s hold, yoyo).

**Inner pages**
- Page title: letters rise (1 s power4.out, 0.035 s apart). The rule draws (1.2 s expo.out). The note words come out of a blur. On scroll the title lifts 18 % and fades to 35 %.
- Lists and blocks: items rise 40 px out of a 6 px blur (0.9 s power4.out, 0.08 s apart, at 90 % of the screen), once. Items that render later (search results, a new tab) show at once.
- Work: the rail under each logo draws down with the scroll.
- Pictures: clip-path opens from the bottom (1.2 s expo.out), the image settles from 1.25×, then drifts ±40 px with the scroll.
- Blog posts and project pages: a reading bar at the top fills with the scroll.

**Everywhere**
- Hover: the other rows dim to 45 % (`.dim-list`, nav, footer links, project list). Chips lighten to the hover fill.
- Taps get a press state on pointer-down (`active:scale-[0.97]`).
- Page change: a thin paper bar runs across the top, and the page fades in over 150 ms (`app/template.tsx`). The new page starts at the top.
- Contact panel and phone menu stop the page scroll while they are open.
- `prefers-reduced-motion`: no intro, no reveals, no scrub, no smooth scroll. Content shows at once. Every new animation needs this state.
- Without JavaScript a `noscript` style shows everything that the intro or the reveals hide.

## Do's and don'ts

**Do**
- Show real work: screenshots, real roles, real numbers from the repos.
- Use `Pill` for actions, `.hud` for labels and the display face for names.
- Build new motion from the shared parts in `components/motion/` and the values in `src/lib/gsap.ts`.
- Check 1440 px and an iPhone 13 size, with real wheel scrolling, and the keyboard.

**Don't**
- Don't add colour accents. Sodium stays in the logo node.
- Don't add borders, shadows, gradients or glass to chips.
- Don't use the display face for body text, or negative tracking on it.
- Don't invent numbers or proof.
- Don't copy text, images, fonts or Lottie files from the reference site.
