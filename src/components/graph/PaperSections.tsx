"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { FACTS, JOBS, LEAD } from "@/data/home";

/** The drawings are large, so they load on their own after the page. */
const HomePaper = dynamic(() => import("./HomePaper"), { ssr: false });

const LEAD_COLORS = [
  "#c9a6ff",
  "#7db4ff",
  "#9cc28d",
  "#e9b64f",
  "#ee7f93",
  "#eeeae3",
];
const FACT_COLORS = [
  "#e9b64f",
  "#c25d3a",
  "#7db4ff",
  "#c9a6ff",
  "#9cc28d",
  "#f0a35e",
  "#8fd0e6",
];

const ratio = (h: number) => ({ "--pw": 1240, "--ph": h }) as CSSProperties;

/** "Where I committed": a railway from June to December. A click on a job or on its station sends the train there. */
export function JobRailway() {
  const [at, setAt] = useState(JOBS.findIndex((j) => j.open));
  const [over, setOver] = useState<string | null>(null);
  const job = JOBS[at];
  return (
    <div className="g-paper-card">
      <div className="g-paper-jobs">
        {JOBS.map((j, k) => (
          <button
            key={j.org}
            type="button"
            aria-pressed={k === at}
            onClick={() => setAt(k)}
            onPointerEnter={() => setOver(j.org)}
            onPointerLeave={() => setOver(null)}
          >
            <span className="relative size-9 shrink-0 overflow-hidden rounded-[4px] bg-[var(--g-ink)]">
              <Image
                src={j.logo}
                alt=""
                fill
                sizes="36px"
                className="object-cover"
              />
            </span>
            <span className="flex min-w-0 flex-col">
              <strong className="g-display text-[18px] font-semibold leading-[1.2]">
                {j.org}
              </strong>
              <span className="text-sm text-[var(--g-ink-2)]">{j.when}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="g-paper-box" style={ratio(580)}>
        <HomePaper
          scene="railway"
          job={job.org}
          active={over ?? job.org}
          onPick={setOver}
          onClick={(k) => setAt(JOBS.findIndex((j) => j.org === k))}
        />
      </div>
      <div
        aria-live="polite"
        className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12 lg:p-10"
      >
        <div className="flex flex-col gap-2">
          <h3 className="g-display m-0 text-[28px] font-medium tracking-[-0.015em]">
            {job.org}
          </h3>
          <span className="text-[15px] text-[var(--g-ink-2)]">{job.role}</span>
          <span className="text-sm text-[var(--g-muted)]">{job.when}</span>
        </div>
        <ul className="m-0 flex list-disc flex-col gap-2.5 pl-[18px] text-base leading-[1.6] text-[var(--g-ink-2)] lg:min-h-[7.5em]">
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A picture and its list. Pointing at a row lights its part of the picture, and the other way round. */
function PictureList({
  scene,
  height,
  rows,
  columns,
}: {
  scene: "hall" | "cities";
  height: number;
  rows: { key: string; name: string; text: string; color: string }[];
  columns?: boolean;
}) {
  const [on, setOn] = useState<string | null>(null);
  return (
    <div className="g-paper-card">
      <div className="g-paper-box" style={ratio(height)}>
        <HomePaper scene={scene} active={on} onPick={setOn} onClick={setOn} />
      </div>
      <dl
        className={"g-paper-list" + (columns ? " g-paper-list--facts" : "")}
        data-any={on !== null || undefined}
      >
        {rows.map((r) => (
          <div
            key={r.key}
            data-on={on === r.key || undefined}
            style={{ "--c": r.color } as CSSProperties}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOn(r.key)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setOn(null)}
            onClick={() => setOn(r.key)}
          >
            <dt>{r.name}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** "People I lead": a concert hall with the true number of people in each group. */
export const LeadHall = () => (
  <PictureList
    scene="hall"
    height={640}
    rows={LEAD.map((l, i) => ({
      key: String(i),
      name: l.role,
      text: l.impact,
      color: LEAD_COLORS[i],
    }))}
  />
);

/** "Dehradun, with a team in Dubai": the two cities, and a ropeway with the tools between them. */
export const TwoCities = () => (
  <PictureList
    scene="cities"
    height={620}
    columns
    rows={FACTS.map((f, i) => ({
      key: f.k,
      name: f.k,
      text: f.v,
      color: FACT_COLORS[i],
    }))}
  />
);
