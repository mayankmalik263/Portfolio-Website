"use client";

import RiseText from "@/components/motion/RiseText";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, type ReactNode } from "react";

/** Section heading: the words rise and a rule draws out to the link when it scrolls into view (GSAP). */
export default function ArenaHeading({
  title,
  href,
  linkText,
  children,
}: {
  title: string;
  href?: string;
  linkText?: string;
  children?: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.from(".ah-rule", {
          scaleX: 0,
          duration: 1.2,
          ease: "expo.out",
          delay: 0.2,
          scrollTrigger: { trigger: root.current, start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3 sm:flex-nowrap">
        <RiseText
          as="h2"
          text={title}
          by="chars"
          onScroll
          className="min-w-0 font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-[0.005em] sm:text-6xl"
        />
        <span aria-hidden="true" className="ah-rule mb-2 hidden h-px flex-1 origin-left bg-line sm:block" />
        {href && (
          <Link
            href={href}
            className="hud group flex shrink-0 items-center gap-2 border border-line px-3 py-2.5 text-bone transition-[color,border-color,transform] duration-150 hover:border-sodium hover:text-sodium active:scale-[0.97] active:duration-75 motion-reduce:active:scale-100"
          >
            {linkText}
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
      {children && <p className="max-w-xl text-muted-foreground">{children}</p>}
    </div>
  );
}
