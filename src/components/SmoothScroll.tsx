"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Page-wide smooth wheel scrolling, as on the source (Lenis, lerp 0.15).
 * Lenis runs on the GSAP ticker and tells ScrollTrigger about each scroll step,
 * so every scrubbed effect follows the smoothed position, not the raw wheel.
 * Off for reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    // The intro plays at the top of the page, so a reload always starts there.
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.15, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // The contact panel stops the page scroll while it is open (source: data-scroll="stop").
    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("scroll:stop", stop);
    window.addEventListener("scroll:start", start);
    return () => {
      window.removeEventListener("scroll:stop", stop);
      window.removeEventListener("scroll:start", start);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
