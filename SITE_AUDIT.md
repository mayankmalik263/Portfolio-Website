# Site audit — 9 December 2026

This audit covers the whole portfolio site. It replaces `DESIGN_AUDIT.md` (October 2026) as the current audit. Keep the old file as history.

## How we did the audit

- **Pages checked:** `/`, `/work`, `/projects`, `/projects/mass`, `/blog`, `/blog/hello-world`, `/contact`, `/privacy`, and the 404 page.
- **Widths:** 1440 × 900 (desktop) and 390 × 844 (phone). The home page was also checked in light mode.
- **Tools:** Playwright full-page screenshots, the Impeccable detector (code and live pages), the Taste checker (`consistency.mjs`), the UI UX Pro Max database, and a code review.
- **Skills used, in order:**
  1. Impeccable (`audit`)
  2. Taste (`design-taste-frontend`)
  3. Frontend Design (Anthropic)
  4. UI UX Pro Max
  5. Emil Kowalski (`improve-animations`)
  6. GSAP (`gsap-performance`)
  7. Three.js (`threejs-performance`)
  8. Meng To (`audit-ai-design-slop` and its pattern library)
  9. ThreeUI. This is a component library, not an audit skill. The site does not use it yet.

Severity: **P0** blocks a task. **P1** is a large problem or a WCAG AA failure. **P2** is a smaller problem that repeats. **P3** is polish.

## Summary

| Area | Score | Main problem |
|---|---|---|
| Accessibility | 2 / 4 | The contact form has no visible labels. The swipe photos have no keyboard control. Screen readers read the hero heading two times. |
| Performance | 2 / 4 | A full-screen canvas runs on every page. The hero text causes layout thrashing. Two motion libraries and three icon libraries are installed. |
| Theming | 2 / 4 | The tokens are the shadcn defaults. More than 50 hex values are hard-coded in components. Some text fails contrast in light mode. |
| Responsive | 3 / 4 | The layout works on a phone, but many tap targets are smaller than 44 px. |
| Design integrity | 1 / 4 | Seven copied effect components each have their own colours, radii and motion. Template leftovers are still live. |
| **Total** | **10 / 20** | **Acceptable. Large work is necessary.** |

**Verdict.** The site has good, real content (the projects, the roles and the numbers), but the design does not express a single system. It is a stack of separate effects: a grid background, variable-weight hero text, swipe photos, a branched menu, a map, a sling button and a card menu. Each effect has its own look. There is the same rounded card in every section, and every section fades in. Thus nothing stands out, and the site looks like a template. **The largest single improvement:** remove the card shells and the fade-in on scroll, and choose one signature moment for the whole site.

## Findings

### P1 — fix first

| # | Problem | Evidence | Why it matters | Fix | Skill |
|---|---|---|---|---|---|
| 1 | The contact form has only placeholders as labels | `ContactForm.tsx`: Name, Email and message use `placeholder` only | When you type, the label goes away. Screen-reader users and people who come back to the form lose the context. This fails WCAG 3.3.2. | Add a visible `<label>` above each field. | Impeccable, UI UX Pro Max |
| 2 | Screen readers read the hero heading two times | The accessibility tree shows "hi mayank here.hi mayank here." (`HeroTitle.tsx` → `VariableProximity.jsx`) | The first words of the site are read twice. | Hide the per-letter copy from screen readers (`aria-hidden`) and keep one readable label. | Taste, Impeccable |
| 3 | Content is hidden when scripts fail | `Reveal.tsx` sets `opacity: 0` until JavaScript runs. The Taste checker found 12 lines hidden on screen 1 and 28 on screen 2 with scripts off. | If a script is slow or blocked, the page looks empty. | Show the content by default. Animate only as an enhancement, or remove the reveal (see 9). | Taste, Emil |
| 4 | The swipe photo stack has no keyboard control | `SwipeCards.tsx` has drag handlers only, with no `onKeyDown` and no button | A keyboard user cannot see the other photos. | Add "previous" and "next" buttons, or make the stack respond to the arrow keys. | Impeccable |
| 5 | Template leftovers are live | The blog has only "Hello World … my very first post!" (0 views, tags `nextjs`, `markdown`, `portfolio`). The 404 page has the template text "cannot find *leh*… *liao* … *lor*". Projects without images show letter tiles ("A", "Zt"). | Visitors see that the site is a template. This hurts trust more than any colour choice. | Remove the demo post or write a real one. Write a 404 text in your own voice. Add real project images or a designed fallback. | Meng To, Impeccable |
| 6 | Text contrast fails in light mode | Detector: `#808082` on white is 3.9:1, `#7a808d` is 4.0:1, and code text `#00a99a` on `#f3f4f6` is 2.7:1 | Grey text is hard to read in daylight. This fails WCAG 1.4.3 (4.5:1). | Make `--muted-foreground` darker in light mode and fix the code colours. | Impeccable |

### P2 — fix in the redesign

| # | Problem | Evidence | Fix | Skill |
|---|---|---|---|---|
| 7 | Every section is in the same card | Projects, the skills panel, the communities role list, the map panel (with a card inside it), the posts and the FAQ all use a bordered, rounded box. The Taste checker reports "4 of 4 cards drawn one way". | Remove the outer boxes. Use space, alignment and dividers for grouping. Keep a card only where the whole box is a link. | Meng To, Frontend Design, Taste |
| 8 | Seven copied effect components do not share one system | `CardNav.jsx` (17 hex values), `ShapeGrid.jsx`, `VariableProximity.jsx`, `SlingButton.jsx`, `BranchedMenu.jsx`, `SendButton.tsx` and `SkillsExplorer.tsx`. Each one has its own colours, easing and radius. | Keep one signature effect. Remove the others or rebuild them on the shared tokens. | Impeccable, Meng To |
| 9 | Motion on everything ("motion theater") | A fade-in on every section (`Reveal`), a fade on every page change (`template.tsx`, 400 ms), a pulsing status dot, the grid that lights up under the mouse on every page, and the hero letters that change weight under the mouse | Remove the reveal on scroll and the page fade. Keep motion that answers an action (menu, tabs, swipe). | Emil, Frontend Design |
| 10 | Three styles for the same action | "Resume" is a light pill in the header and an outlined button in the hero. Project links are a third, white style. | Use one primary button style and one secondary button style. | Taste |
| 11 | The hero has too many actions | Resume, LinkedIn, GitHub, Email, plus Website and Source on the next screen | Keep one main action (for example "See my work" or "Download resume") and move the social icons to the footer. | Taste |
| 12 | The h1 does not say what you do | "hi mayank here." is the h1. The role is in the line below it. | Put your role in the heading or join the two lines. | Taste |
| 13 | Layout thrashing in the hero and the menu | `VariableProximity.jsx:209-301` reads `getBoundingClientRect()` and writes `fontVariationSettings` for each letter on every mouse move. `CardNav.jsx:239` animates `height` on every frame. | Remove the variable-weight effect, or read all positions once and then write. Animate the menu with `transform` or `clip-path`. | GSAP performance |
| 14 | Tap targets are too small on a phone | Social icons 20 × 20 px, map pins 28 × 28 px with 0–2 px between them, project link buttons 26 px tall, theme toggle 36 px | Make every control at least 44 px tall, with 8 px between controls. | Taste, UI UX Pro Max |
| 15 | Heading levels skip | `/projects` and `/blog` go from `h1` to `h3` | Use `h2` for the card titles. | Impeccable |
| 16 | Generic "AI look" details | Tinted near-black background (`224 71% 4%`), a middle-dot meta line ("AI/ML engineer · Dehradun, India"), "→" after links, a big-number stats row with numbers bigger than the h2, Inter as the body font, and lowercase headings that end in a full stop ("my projects.") | Choose these on purpose in the new design system. Do not keep them as defaults. | Frontend Design, Taste |
| 17 | Long lines on the project and privacy pages | 87 to 96 characters per line on `/projects/mass` and `/privacy` | Limit body text to 65–75 characters (`max-width: 68ch`). | Impeccable |
| 18 | Duplicate libraries | `framer-motion` (8 files) and `motion` (1 file). Three icon sets (`lucide-react`, `@radix-ui/react-icons`, `@hugeicons/react`). `@vercel/speed-insights` is installed but not used. | Use one motion library and one icon set. Remove unused packages. | Impeccable |

### P3 — polish

| # | Problem | Fix |
|---|---|---|
| 19 | The LCP photo `/img/me-1.webp` is loaded without `priority` (console warning) | Add `priority` to the first visible photo. |
| 20 | The blog post title uses gradient text (`blog/[slug]/page.tsx:123`) | Use a solid colour. |
| 21 | The "where I can work" map uses a whole screen for one fact | Keep the map only if it is the signature moment. Otherwise, use one line of text. |
| 22 | The FAQ repeats "Mayank Malik" in all 5 questions, which reads as SEO text | Write the questions as a visitor would ask them. Keep the FAQ schema. |

## What already works (keep it)

- **The content is real and specific.** It includes the project descriptions, the role bullets with real numbers, and "skills, with proof", which links each skill to projects.
- **The Work page structure:** tabs by role type, then one consistent row per role.
- **Reduced motion is handled** in most components (`MotionConfig`, CSS media queries, and checks in `CardNav`, `ShapeGrid` and `SlingButton`).
- **The swipe photos use velocity.** A fast flick throws the card off. (This fixes item 10 of the October audit.)
- **The background canvas is efficient.** It limits the pixel ratio to 2 and stops when it is off screen.
- **SEO basics are in place:** metadata, JSON-LD, sitemap and robots.

## Open items from the October audit

| October item | Status now |
|---|---|
| 1. Home page is one long scroll | Still open. The home page is 4 screens at 1440 and 6.5 screens on a phone. |
| 3. Project detail pages | Done (`/projects/[slug]`). |
| 5. Title tracking | Done (`tracking-tight`). |
| 6. 10 px tags | Mostly done (one `text-[13px]` is left in `LocationMap.tsx`). |
| 10. Swipe velocity | Done. |
| 11. Swipe keyboard alternative | Still open (item 4 above). |
| 13. Reduced motion | Mostly done. |
| 15. Theme toggle "system" option | Still open. |

## Unknowns

- We did not test the contact form send (Resend needs credentials).
- We did not test touch gestures on a real phone. The phone screenshots use an emulated viewport.
- Light mode was checked on the home page only.

## Next steps

1. Give me 3 to 5 websites or designs that you like.
2. Choose the new visual direction from them. Then fill in the open parts of `DESIGN.md` (palette, fonts, signature moment).
3. Redesign page by page: home, work, projects, project detail, blog, contact, 404.
4. Fix the P1 items during the redesign (or before it, if you want them live sooner).
5. Run this audit again and compare the scores.
