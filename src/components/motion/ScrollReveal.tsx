"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Scroll reveal for inner pages, after the home page word reveal:
 * each item comes out of transparent, lower and blurred (power4.out),
 * and items that enter together rise 0.08 s apart (ScrollTrigger.batch).
 * Items rendered later (a new search result, for example) show at once.
 * With reduced motion nothing moves.
 */
export default function ScrollReveal({
  children,
  className,
  as: Tag = "div",
  items = ":scope > *",
  y = 40,
  blur = 6,
  stagger = 0.08,
  start = "top 90%",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Selector of the items, inside this wrapper. Default: its direct children. */
  items?: string;
  y?: number;
  blur?: number;
  stagger?: number;
  start?: string;
  [attr: string]: unknown;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const els = Array.from(root.current?.querySelectorAll<HTMLElement>(items) ?? []);
        if (!els.length) return;
        gsap.set(els, { opacity: 0, y, filter: `blur(${blur}px)` });
        ScrollTrigger.batch(els, {
          start,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.9,
              ease: "power4.out",
              stagger,
              overwrite: true,
              // Leave no inline styles: focus rings, popovers and sticky parts behave as normal.
              clearProps: "opacity,transform,filter",
            }),
        });
      });
    },
    { scope: root },
  );

  return (
    <Tag ref={root} className={className} {...rest}>
      {children}
    </Tag>
  );
}
