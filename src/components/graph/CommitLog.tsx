"use client";

import { useState } from "react";
import { COMMITS, LANES } from "@/data/home";

const LANE_KEYS = ["work", "build", "lead"] as const;

/**
 * The hero's commit history (from the header picture of the GitHub README).
 * Each row is a commit on a coloured lane; a click shows what the commit was about.
 */
export default function CommitLog() {
  const [active, setActive] = useState(0);
  const last = COMMITS.length - 1;
  const a = COMMITS[active];

  return (
    <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="min-w-0 border-b border-[var(--g-line)] lg:border-b-0 lg:border-r">
        <div className="flex h-11 items-center justify-between border-b border-[var(--g-line)] px-[18px] text-[13px] text-[var(--g-muted)]">
          <span>History, newest first</span>
          <span className="g-code text-xs">HEAD on main</span>
        </div>
        <ul aria-label="Commits" className="m-0 list-none p-0">
          {COMMITS.map((c, k) => {
            const on = k === active;
            const lane = LANES[c.lane];
            const end = k === last;
            return (
              <li key={c.hash} className="g-commit-row">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(k)}
                  className={
                    "g-commit grid h-[52px] w-full cursor-pointer grid-cols-[104px_minmax(0,1fr)] items-center border-0 border-b border-solid border-[var(--g-line)] pr-[18px] text-left text-[var(--g-ink)] sm:grid-cols-[104px_88px_minmax(0,1fr)] " +
                    (on ? "bg-[var(--g-ground-3)]" : "bg-transparent")
                  }
                >
                  <svg aria-hidden="true" width="104" height="52" viewBox="0 0 104 52" fill="none" className="g-lanes">
                    <line x1="20" y1="0" x2="20" y2={end ? 26 : 52} stroke="var(--g-main)" strokeWidth="2" />
                    {LANE_KEYS.map((key) => (
                      <line
                        key={key}
                        x1={LANES[key].x}
                        y1="0"
                        x2={LANES[key].x}
                        y2={end ? 0 : 52}
                        stroke={`var(--g-${key})`}
                        strokeWidth="2"
                        opacity="0.7"
                      />
                    ))}
                    {end ? (
                      <path
                        d="M44 0 C44 18 20 14 20 26 M66 0 C66 18 20 14 20 26 M88 0 C88 18 20 14 20 26"
                        stroke="var(--g-line-2)"
                        strokeWidth="2"
                      />
                    ) : null}
                    <circle
                      cx={lane.x}
                      cy="26"
                      r={on ? 8 : 6}
                      fill="var(--g-ground-2)"
                      stroke={`var(--g-${c.lane})`}
                      strokeWidth="3"
                    />
                  </svg>
                  <span className="g-code hidden text-xs text-[var(--g-muted)] sm:inline">{c.hash}</span>
                  <span className="truncate text-[15px]">{c.msg}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div aria-live="polite" className="flex min-h-[200px] flex-col gap-3 bg-[var(--g-ground-3)] p-6 lg:p-8">
        <div className="flex items-center gap-2.5 text-[13px] text-[var(--g-muted)]">
          <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: `var(--g-${a.lane})` }} />
          <span>{LANES[a.lane].name}</span>
          <span className="g-code text-xs">{a.when}</span>
        </div>
        <h3 className="g-display m-0 text-[26px] font-medium leading-[1.1] tracking-[-0.015em]">{a.title}</h3>
        <p className="m-0 text-[15px] leading-[1.6] text-[var(--g-ink-2)]">{a.body}</p>
        <p className="g-code m-0 mt-auto pt-4 text-xs text-[var(--g-muted)]">Pick a commit to read it.</p>
      </div>
    </div>
  );
}
