"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

// Motion settings measured on the source (see the motion-spec.md of the bold-study app).
export const DESK = "(min-width: 992px)";
export const PHONE = "(max-width: 991px)";
export const MOTION = "(prefers-reduced-motion: no-preference)";
export const REDUCE = "(prefers-reduced-motion: reduce)";

const GLYPH_PARTS = "path, circle, rect, line, polyline, polygon, ellipse";
// The `pathLength` attribute is set directly, not through GSAP: a GSAP revert would leave it empty,
// and the browser reports an empty `pathLength` as an error.
const glyphParts = (targets: gsap.TweenTarget) => {
  const parts = gsap.utils
    .toArray<Element>(targets)
    .flatMap((svg) => Array.from(svg.querySelectorAll(GLYPH_PARTS)));
  parts.forEach((el) => el.setAttribute("pathLength", "100"));
  return parts;
};

/** Hide the strokes of line icons, so a later `loopGlyphs` draws them from nothing. */
export function primeGlyphs(targets: gsap.TweenTarget) {
  gsap.set(glyphParts(targets), { strokeDasharray: 100, strokeDashoffset: 100 });
}

/**
 * Icon loop, after the source's looping line icons (measured on `ref-icon`, 20 fps):
 * empty 0.3 s → strokes draw on 0.65 s → hold 0.5 s, then the same backwards (yoyo),
 * so one full cycle is: draw 0.65, hold 1.0, erase 0.65, empty 0.6 seconds.
 * Our own Lucide icons are strokes too, so their lines draw the same way.
 */
export function loopGlyphs(targets: gsap.TweenTarget) {
  const parts = glyphParts(targets);
  // Length 100, not 1: GSAP rounds pixel values, so a 0–1 range would jump in one step.
  gsap.set(parts, { strokeDasharray: 100 });
  return gsap
    .timeline({ repeat: -1, yoyo: true })
    .fromTo(parts, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.65, ease: "sine.inOut" }, 0.3)
    .to({}, { duration: 0.5 });
}
