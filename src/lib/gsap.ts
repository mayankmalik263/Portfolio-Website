"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);
// Some motion targets parts that only some pages have; an empty match is fine.
gsap.config({ nullTargetWarn: false });

export { gsap, ScrollTrigger, useGSAP };

export const MOTION = "(prefers-reduced-motion: no-preference)";
