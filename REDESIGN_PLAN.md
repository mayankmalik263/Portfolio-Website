# Redesign plan: "Agent Arena"

> 10 December 2026. Mayank chose board 4 "Wild: Agent Arena" from the design canvas and asked for a lot of animation. This plan replaces the old "Things grow from what you type" (Type Garden) plan. The design rules are in `DESIGN.md`.

## Done (first build, 10 Dec 2026)

- Global: arena tokens, Unbounded + Inter Tight + JetBrains Mono, radius 0, dark only, grid floor with a pointer spotlight, cursor ring, page-change bar, skip link, `<noscript>` reveal fix.
- Header: mono nav with scramble text, sodium "Resume", live Dehradun clock, hides on scroll down, full-screen mobile menu.
- Home: arena hero (MASS replay + idea input), camera feed of real photos, tool-stack marquee, pinned 3D project ribbon, then skills, communities, map and posts under scrambling headings.
- Footer: "Have an idea? Send it to the arena." call, email and contact buttons, outline name marquee, clock, back to top.
- Other pages: big scrambling page titles (`PageTitle`), wider `.shell` grid for projects and work, `.shell-narrow` for writing, contact, privacy and project detail. New 404 (template jokes removed).

## Done, second pass (10 Dec 2026)

- Skills: boxed mono chips with a sliding sodium fill, and a "Proof" panel that lists the projects for the chosen skill.
- Communities: big Unbounded stats with a sodium rule that draws in, boxed org buttons, a panel with sodium square bullets.
- Map: HUD panel with a live coordinate readout, a sodium crosshair that springs to the chosen city, sodium pulse on the active marker.
- Work: mono tabs with a sodium indicator; the timeline is open rows (no card), square logos, a rail that turns sodium on hover.
- Contact: big email link first, visible field labels, example placeholders, arena field style, sodium sling button, plainer confirm dialog. FAQ uses the scrambling heading and open rows.
- Writing: post rows with the date column, a sodium bar on hover, mono badges; search field with a ">" prompt.
- Shared: `Badge`, `Tabs`, `Input`, `Textarea`, `AlertDialog` restyled to the arena tokens.

## Next

1. Portrait cut-out: with a photo on a plain wall, cut Mayank out and let the hero h1 invert over him (`mix-blend-difference` is already set from 1280 px).
2. Project media: screenshots or 5–10 s recordings for APIx, Zero to Modern AI, the AQI engine, the MAC protocol and Jade. They show as colour blocks now.
3. Done 10 Dec 2026: the older inner components now use the Arena look (see "Done, second pass").
4. Remove unused effect files: `CardNav`, `ShapeGrid`, `SwipeCards`, `HeroTitle`, `VariableProximity`, `ThemeToggle`, `BranchedMenu`.
5. Run the Impeccable detector and a Playwright pass at 1440, 1024, 768 and 390 before shipping.
