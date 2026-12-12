"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { DESK, gsap, useGSAP } from "@/lib/gsap";

/**
 * A small label that trails the pointer over anything with `data-cursor` (desktop only).
 * Source behaviour: quickTo with power3, offset 10 % / 40 % of its own box,
 * difference blend, and an opacity fade of 0.3 s when a target is under the pointer.
 */
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const icon = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(DESK, () => {
      const box = el.current!;
      gsap.set(box, { xPercent: 10, yPercent: 40 });
      const xTo = gsap.quickTo(box, "x", { ease: "power3" });
      const yTo = gsap.quickTo(box, "y", { ease: "power3" });

      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const over = (e: PointerEvent) => {
        const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
        if (!target) return;
        text.current!.textContent = target.dataset.cursor ?? "";
        icon.current!.style.display = target.hasAttribute("data-cursor-arrow") ? "flex" : "none";
      };
      // Source: leaving a target hides the arrow (the label fades out through CSS).
      const out = (e: PointerEvent) => {
        if ((e.target as HTMLElement).closest("[data-cursor]")) icon.current!.style.display = "none";
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerover", over);
      window.addEventListener("pointerout", out);
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerover", over);
        window.removeEventListener("pointerout", out);
      };
    });
  });

  return (
    <div
      ref={el}
      aria-hidden="true"
      className="cursor pointer-events-none fixed left-0 top-0 z-[1150] hidden items-center gap-1 rounded pb-[0.15em] pr-[0.55em] font-mono text-xs uppercase text-paper opacity-0 mix-blend-difference transition-opacity duration-300 ease-[cubic-bezier(.16,1,.3,1)] desk:flex"
    >
      <p ref={text} />
      <span ref={icon} className="hidden size-4 items-center justify-center">
        <ArrowUpRight className="size-4" strokeWidth={1.5} />
      </span>
    </div>
  );
}
