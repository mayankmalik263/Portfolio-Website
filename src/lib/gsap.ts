"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);
// Shared page motion (GraphMotion) targets parts that only some pages have; an empty match is fine.
gsap.config({ nullTargetWarn: false });

export { gsap, ScrollTrigger, useGSAP };

// Motion settings measured on the source (see the motion-spec.md of the bold-study app).
export const DESK = "(min-width: 992px)";
export const MOTION = "(prefers-reduced-motion: no-preference)";
export const REDUCE = "(prefers-reduced-motion: reduce)";
