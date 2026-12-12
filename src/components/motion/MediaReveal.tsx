"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/**
 * Pictures open from the bottom edge (clip-path) while the image inside settles from a zoom,
 * then drift a little against the scroll (scrubbed parallax). After the home page card rise.
 */
export default function MediaReveal({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const el = root.current;
        if (!el) return;
        const inner = el.querySelectorAll("img, video");
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 88%" } })
          .fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.out", clearProps: "clipPath" },
          )
          .from(inner, { scale: 1.25, duration: 1.6, ease: "expo.out" }, 0);
        gsap.fromTo(
          el,
          { y: 40 },
          { y: -40, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
