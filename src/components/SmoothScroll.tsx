"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Page-wide smooth wheel scrolling (Lenis). The wheel moves the page at 70 % of the normal speed (Mayank, 23 Dec 2026).
 * Lenis runs on the GSAP ticker and tells ScrollTrigger about each scroll step,
 * so every scrubbed effect follows the smoothed position, not the raw wheel.
 * Off for reduced motion.
 *
 * The header and footer stay mounted between pages, so after each route change
 * (and whenever the page height changes) every ScrollTrigger measures again.
 */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // The intro plays at the top of the page, so a reload always starts there.
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // Measure again when the page grows or shrinks (images, tabs, search results, a new page).
    let timer = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(document.body);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        observer.disconnect();
        window.clearTimeout(timer);
      };
    }
    const l = new Lenis({ lerp: 0.15, wheelMultiplier: 0.7, anchors: true });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // The contact panel stops the page scroll while it is open (source: data-scroll="stop").
    const stop = () => l.stop();
    const start = () => l.start();
    window.addEventListener("scroll:stop", stop);
    window.addEventListener("scroll:start", start);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("scroll:stop", stop);
      window.removeEventListener("scroll:start", start);
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // A new page starts at the top, or at the section in its link (/projects#agents), with fresh trigger positions.
  // A project story opens on top of the Projects page: that page keeps its place when the story opens and closes.
  const story = useRef(false);
  useEffect(() => {
    const before = story.current;
    story.current = !!document.querySelector("[data-story]");
    if (story.current || before) return;
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: "instant" });
      }),
    );
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
