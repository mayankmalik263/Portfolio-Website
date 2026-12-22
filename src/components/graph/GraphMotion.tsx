"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, REDUCE, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * All motion of the home page and the inner pages (GraphPage). Lenis smooth scroll comes from the site-wide SmoothScroll,
 * so every scrubbed value below follows the smoothed scroll.
 *
 * Load (seconds from page start):
 *   0.05  hero tiles rise out of a 10 px blur, 1.1 s expo.out, 0.12 s apart
 *   0.35  the headline rises word by word (RiseText)
 *   0.5   the header drops in, 0.9 s expo.out (home only: there the header waits hidden)
 *   0.6   the commit rows slide in, 0.06 s apart
 * Scroll:
 *   the bright rail grows with the scroll (its end stays at 60 % of the screen, scrub 0.4 s);
 *   each section node fills with its lane colour when the rail end reaches it;
 *   tiles rise out of a 6 px blur when they reach 88 % of the screen, 0.08 s apart;
 *   the job lines draw from their first month, 0.12 s apart;
 *   project pictures settle from 108 % to 100 % while they pass the screen.
 * Reduced motion: nothing moves; everything shows at once.
 * Without JavaScript: the noscript style in the layout shows the hidden header.
 */
export default function GraphMotion({
  children,
  ownHeader = false,
}: {
  children: ReactNode;
  /** The page brings the header in with its own timeline (About). */
  ownHeader?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // The header sits outside this component, so it is found in the whole document, not in the scope.
      const show = () => gsap.set(document.querySelectorAll(".intro-hidden"), { visibility: "visible" });
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION, reduce: REDUCE }, (ctx) => {
        if (ctx.conditions?.reduce) {
          show();
          return;
        }
        const el = root.current!;
        el.classList.add("js-motion");

        // Load
        gsap
          .timeline()
          .from("[data-hero-tile]", {
            y: 56,
            opacity: 0,
            filter: "blur(10px)",
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.12,
            clearProps: "transform,opacity,filter",
          }, 0.05)
          .from(ownHeader ? [] : document.querySelectorAll("header > .intro-hidden"), { y: -24, opacity: 0, duration: 0.9, ease: "expo.out", clearProps: "transform,opacity" }, 0.5)
          .from(".g-commit-row", { x: -12, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.06, clearProps: "transform,opacity" }, 0.6);
        // The from-values are in place before this paint, so the header does not flash.
        show();

        // Rail
        gsap.fromTo(
          ".g-rail-fill",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".g-rail", start: "top 60%", end: "bottom 60%", scrub: 0.4 } },
        );
        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
          // On once the rail end passes the node; off again only when you scroll back above it.
          ScrollTrigger.create({
            trigger: node,
            start: "top 60%",
            onEnter: () => node.classList.add("is-on"),
            onLeaveBack: () => node.classList.remove("is-on"),
          });
        });

        // Tiles
        const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]");
        gsap.set(tiles, { opacity: 0, y: 48, filter: "blur(6px)" });
        ScrollTrigger.batch(tiles, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.9,
              ease: "power4.out",
              stagger: 0.08,
              overwrite: true,
              clearProps: "opacity,transform,filter",
            }),
        });

        // Job lines
        gsap.from(".g-ruler-bar", {
          scaleX: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".g-ruler", start: "top 75%" },
        });

        // Project pictures
        gsap.utils.toArray<HTMLElement>(".g-shot-move").forEach((pic) => {
          gsap.fromTo(
            pic,
            { scale: 1.08 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: pic.parentElement, start: "top bottom", end: "bottom top", scrub: 0.4 } },
          );
        });

        return () => el.classList.remove("js-motion");
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="graph flex grow flex-col">
      {children}
    </div>
  );
}
