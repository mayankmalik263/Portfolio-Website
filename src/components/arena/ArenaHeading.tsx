"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** Section heading: a rule draws out to the link when it scrolls into view. */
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
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3 sm:flex-nowrap">
        <h2 className="min-w-0 font-display text-4xl font-extrabold uppercase leading-[0.92] sm:text-6xl tracking-[0.005em]">
          {title}
        </h2>
        <motion.span
          aria-hidden="true"
          className="mb-2 hidden h-px flex-1 origin-left bg-line sm:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
        />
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
