"use client";

import { experienceCategories } from "@/lib/experience";
import { AnimatePresence, animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/Avatar";
import { EASE } from "./Reveal";

// Figures quoted from the role descriptions in career.json.
const STATS = [
  {
    value: 13,
    prefix: "",
    label: "member PR & sponsorship core built and led",
    source: "UPES IET",
  },
  {
    value: 150,
    prefix: "~",
    label: "registrations driven for Campus X Corporate",
    source: "UPES IET",
  },
  {
    value: 100,
    prefix: "~",
    label: "students supported into internship placements",
    source: "UPES SAMARTH",
  },
  {
    value: 40,
    prefix: "",
    label: "teams at a sold-out Horcrux Hunt, as PR lead",
    source: "UPES ACM",
  },
];

const orgs = experienceCategories
  .filter((c) => c.id === "leadership" || c.id === "pr")
  .flatMap((c) => c.experience)
  .reduce<(typeof experienceCategories)[number]["experience"]>((all, org) => {
    const existing = all.find((o) => o.name === org.name);
    if (existing) existing.positions.push(...org.positions);
    else all.push({ ...org, positions: [...org.positions] });
    return all;
  }, []);

function Count({ to, prefix }: { to: number; prefix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.textContent = `${prefix}${to}`;
      return;
    }
    const controls = animate(0, to, {
      duration: 1.1,
      ease: EASE,
      onUpdate: (v) => (el.textContent = `${prefix}${Math.round(v)}`),
    });
    return () => controls.stop();
  }, [inView, to, prefix]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {to}
    </span>
  );
}

export default function Communities() {
  const [active, setActive] = useState(0);
  const org = orgs[active];

  return (
    <div className="flex flex-col gap-10">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.label} className="flex flex-col gap-2">
            <motion.span
              aria-hidden="true"
              className="block h-0.5 w-10 origin-left bg-bone"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
            />
            <dt className="order-2 text-sm leading-snug text-bone/80">{s.label}</dt>
            <dd className="order-1 font-display text-4xl font-extrabold leading-none tracking-[0.005em] sm:text-5xl">
              <Count to={s.value} prefix={s.prefix} />
            </dd>
            <dd className="hud order-3">{s.source}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Communities">
          {orgs.map((o, i) => (
            <button
              key={o.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`relative flex min-h-10 items-center gap-2 border px-3 py-1.5 font-mono text-xs transition-[color,border-color,transform] duration-200 active:scale-[0.97] ${
                i === active
                  ? "border-bone text-graphite"
                  : "border-line text-bone/80 hover:border-bone hover:text-bone"
              }`}
            >
              {i === active && (
                <motion.span
                  layoutId="community-active"
                  className="absolute inset-0 bg-bone"
                  transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                />
              )}
              <Avatar className="relative size-5 rounded-none bg-white">
                <AvatarImage src={o.logo} alt="" className="object-contain" />
                <AvatarFallback className="rounded-none text-[0.625rem] text-graphite">{o.name[0]}</AvatarFallback>
              </Avatar>
              <span className="relative">{o.name.replace(/ - .*/, "")}</span>
            </button>
          ))}
        </div>

        <div className="min-h-[9rem] surface-panel border border-line bg-panel/85 p-5 backdrop-blur-sm" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={org.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="flex flex-col divide-y divide-line"
            >
              {org.positions.map((p) => (
                <li key={`${p.title}-${p.start}`} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="font-medium">{p.title}</span>
                    <span className="hud tabular-nums">
                      {p.start} – {p.end ?? "Present"}
                    </span>
                  </div>
                  {p.highlights && (
                    <ul className="flex flex-col gap-1.5 text-sm text-bone/75">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 bg-hud" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
