"use client";

import { motion } from "framer-motion";

const EASE = [0.23, 1, 0.32, 1] as const;

/** Page heading: the title rises out of a mask (plain CSS), a rule draws under it. */
export default function PageTitle({
  title,
  note,
  narrow = false,
}: {
  title: string;
  note?: string;
  /** Set on pages in the narrow column, so long words still fit. */
  narrow?: boolean;
}) {
  return (
    <header className="flex flex-col gap-5">
      <h1
        className={
          narrow
            ? "font-display text-[clamp(2.5rem,9vw,5.5rem)] font-extrabold uppercase leading-[0.9] tracking-[0.005em]"
            : "font-display text-[clamp(2.75rem,11vw,9rem)] font-extrabold uppercase leading-[0.9] tracking-[0.005em]"
        }
      >
        <span className="block overflow-hidden pb-[0.04em]">
          <span className="bold-rise block" style={{ animationDelay: "100ms" }}>
            {title}
          </span>
        </span>
      </h1>
      <motion.span
        aria-hidden="true"
        className="h-px w-full origin-left bg-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
      />
      {note && (
        <p className="bold-fade max-w-xl text-muted-foreground">{note}</p>
      )}
    </header>
  );
}
