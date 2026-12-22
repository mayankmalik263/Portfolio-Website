"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useState } from "react";
import { JOBS, MONTHS } from "@/data/home";

/**
 * "Seven months, four teams" (after the Cobalt Ledger board), in the Commit Graph colours.
 * Each job is a line on a June to December ruler. The job that still runs has no end mark.
 * A click on a job shows what I did there.
 */
export default function JobRuler() {
  const [active, setActive] = useState(JOBS.findIndex((j) => j.open));
  const job = JOBS[active];

  return (
    <div className="flex flex-col">
      <div className="g-ruler px-4 pb-14 pt-6 sm:px-8 lg:px-10 lg:pt-8">
        <ul aria-label="Jobs, June to December 2026" className="relative m-0 flex list-none flex-col gap-1 p-0">
          {JOBS.map((j, k) => {
            const on = k === active;
            const color = j.open ? "var(--g-work)" : "var(--g-ink-2)";
            return (
              <li key={j.org} className="g-ruler-row" style={{ "--s": j.s, "--w": j.e - j.s } as CSSProperties}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(k)}
                  className={
                    "g-job flex w-full cursor-pointer flex-col gap-1 rounded-[4px] border-0 px-2 py-3 text-left text-[var(--g-ink)] " +
                    (on ? "bg-[var(--g-ground-3)]" : "bg-transparent")
                  }
                >
                  <span className="g-ruler-label flex flex-col gap-0.5">
                    <span className="g-display flex items-center gap-2.5 whitespace-nowrap text-[clamp(20px,2.2vw,26px)] font-bold leading-[1.05] tracking-[-0.02em]">
                      <span className="relative size-7 shrink-0 overflow-hidden rounded-[4px] bg-[var(--g-ink)]">
                        <Image src={j.logo} alt="" fill sizes="28px" className="object-cover" />
                      </span>
                      {j.org}
                    </span>
                    <span className="whitespace-nowrap text-sm text-[var(--g-muted)]">{j.role}</span>
                  </span>
                  <span aria-hidden="true" className="relative block h-5 w-full">
                    <span className="g-ruler-bar block">
                      <span className="absolute inset-x-0 top-[6px] h-[2px]" style={{ background: color }} />
                      <span className="absolute left-0 top-0 h-[14px] w-[2px]" style={{ background: color }} />
                      {j.open ? null : <span className="absolute right-0 top-0 h-[14px] w-[2px]" style={{ background: color }} />}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div aria-hidden="true" className="relative mx-2 mt-2 h-px bg-[var(--g-ink-2)]">
          {MONTHS.map((m, k) => (
            <span key={m} className="absolute top-0" style={{ left: `${(k / 7) * 100}%` }}>
              <span className="block h-2.5 w-px bg-[var(--g-ink-2)]" />
              <span className="g-code absolute left-0 top-4 text-[12px] text-[var(--g-muted)]">{m}</span>
            </span>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="grid gap-6 border-t border-[var(--g-line)] bg-[var(--g-ground-3)] p-6 sm:p-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12 lg:p-10">
        <div className="flex flex-col gap-2">
          <h3 className="g-display m-0 text-[28px] font-medium tracking-[-0.015em]">{job.org}</h3>
          <span className="text-[15px] text-[var(--g-ink-2)]">{job.role}</span>
          <span className="g-code text-xs text-[var(--g-muted)]">{job.when}</span>
        </div>
        <ul className="m-0 flex flex-col gap-2.5 pl-[18px] text-base leading-[1.6] text-[var(--g-ink-2)]">
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
