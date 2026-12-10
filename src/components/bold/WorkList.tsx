"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type WorkItem = {
  slug: string;
  name: string;
  context: string;
  line: string;
  stack: string;
  src: string;
  alt: string;
};

/**
 * Project names in large type. Pointing at a name (or focusing it) opens that
 * project in the card on the right. On small screens the card is hidden and
 * each row carries its own one-line context.
 */
export default function WorkList({ items, total }: { items: WorkItem[]; total: number }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <section
      aria-labelledby="recent-work"
      className="shell grid gap-10 pb-28 sm:pb-36 lg:grid-cols-[200px_minmax(0,1fr)_360px] lg:items-start"
    >
      <div className="flex flex-col gap-3 lg:pt-2">
        <h2 id="recent-work" className="text-2xl font-medium leading-tight text-bone">
          Recent work, newest first
        </h2>
        <p className="hidden font-mono text-xs leading-relaxed text-hud lg:block">
          Point at a name to open it here.
        </p>
        <Link
          href="/projects"
          className="group mt-1 flex w-fit items-center gap-2 font-mono text-xs text-bone underline decoration-line underline-offset-4 transition-colors hover:text-sodium"
        >
          All {total} projects
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>

      <ul className="flex flex-col">
        {items.map((item, i) => (
          <li key={item.slug} className="border-b border-[#1E1E1E] py-2 lg:border-0 lg:py-0">
            <Link
              href={`/projects/${item.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-current={i === active ? "true" : undefined}
              className={
                "block font-display text-[clamp(2.75rem,8vw,5.25rem)] font-extrabold uppercase leading-[0.95] tracking-[0.005em] transition-colors duration-200 ease-out " +
                (i === active ? "lg:text-sodium" : "lg:text-[#6A6A6A] lg:hover:text-bone")
              }
            >
              {item.name}
            </Link>
            <p className="pb-1 font-mono text-[11px] text-hud lg:hidden">{item.context}</p>
          </li>
        ))}
      </ul>

      <article className="hidden flex-col gap-3.5 border border-line bg-panel p-3.5 lg:flex">
        <div className="relative aspect-[16/10] overflow-hidden bg-graphite">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={current.slug}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="360px"
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <h3 className="font-display text-[2.125rem] font-extrabold uppercase leading-none tracking-[0.005em] text-bone">
          {current.name}
        </h3>
        <p className="font-mono text-[11px] text-hud">{current.context}</p>
        <p className="text-sm leading-relaxed text-[#C9C6BE]">{current.line}</p>
        <p className="font-mono text-[11px] text-hud">{current.stack}</p>
        <Link
          href={`/projects/${current.slug}`}
          className="mt-1 inline-flex h-11 w-fit items-center bg-bone px-4 font-mono text-xs text-graphite transition-[background-color,transform] duration-150 hover:bg-sodium active:scale-[0.97] motion-reduce:active:scale-100"
        >
          Read the case study
        </Link>
      </article>
    </section>
  );
}
