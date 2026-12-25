"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TOOLS } from "@/data/tools";
import { ResumeLink } from "./Resume";
import "./board.css";

/** For each tool: the projects that use it, as [slug, name]. */
export type Uses = Record<string, [string, string][]>;

/** The look of each chip, in the order of TOOLS. */
const LOOKS = ["keys", "net", "plot", "web", "rack", "card"];

/** Four wires from each chip to the middle, on a board of 1240 x 890. */
const wires = (chip: number) =>
  [0, 16, 32, 48].map((d) => {
    const x = (n: number) => (chip % 2 ? 1240 - n : n);
    const row = (chip / 2) | 0;
    if (row === 1) return `M${x(430)} ${421 + d}H${x(490)}`;
    const y = (n: number) => (row ? 890 - n : n);
    return `M${x(430)} ${y(110 + d)}H${x(588 - d)}L${x(604 - d)} ${y(126 + d)}V${y(310)}`;
  });

/** The drawing behind the tools of a chip. */
const ART: Record<string, React.ReactNode> = {
  net: <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M17 40L48 40L80 40M17 40L22 64L48 40L66 64L80 40M22 64L30 88L66 64L76 88M22 64H66M30 88H76" /></svg>,
  plot: <svg viewBox="0 0 120 130"><path className="nt-axis" d="M12 8V118H112" /><path className="nt-spots" d="M24 98h.1M34 104h.1M38 86h.1M50 90h.1M54 70h.1M66 74h.1M72 50h.1M82 56h.1M88 32h.1M102 34h.1" /><path className="nt-curve" pathLength="100" d="M16 110C44 104 56 84 70 62S92 26 110 18" /></svg>,
};

/** A circuit board: each kind of tool is another chip. A tool sends a signal to the middle, and the screen there shows the projects that use it. */
export default function ToolBoard({ uses }: { uses: Uses }) {
  const [on, setOn] = useState<[number, string]>();
  const wait = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(wait.current), []);
  const pick = (chip: number, tool: string) => {
    clearTimeout(wait.current);
    setOn([chip, tool]);
  };
  const [chip, tool] = on ?? [-1, ""];
  const list = uses[tool] ?? [];
  const some = list.length > 5 ? list.slice(0, 4) : list;

  return (
    <div className="nt">
      <svg className="nt-back" viewBox="0 0 1240 890" aria-hidden="true">
        <path className="nt-board" d="M26 2H540V24H700V2H1214Q1238 2 1238 26V864Q1238 888 1214 888H26Q2 888 2 864V26Q2 2 26 2Z" />
        <path className="nt-holes" d="M26 26h.1M1214 26h.1M26 864h.1M1214 864h.1" />
        <g className="nt-wires">
          <path d="M620 24V72M592 24V58L578 72M648 24V58L662 72M620 888V826M578 888V826M662 888V826" />
          <path className="nt-via" d="M620 72a8 8 0 1 1-.1 0M574 72a8 8 0 1 1-.1 0M666 72a8 8 0 1 1-.1 0M620 810a8 8 0 1 1-.1 0M578 810a8 8 0 1 1-.1 0M662 810a8 8 0 1 1-.1 0" />
          {TOOLS.map(([name], i) => <path key={name} className={chip === i ? "is-on" : undefined} d={wires(i).join("")} />)}
        </g>
        {on && <g key={tool} className="nt-signal">{wires(chip).map((d) => <path key={d} pathLength="100" d={d} />)}</g>}
      </svg>

      {TOOLS.map(([name, tools], i) => (
        <section key={name} className={`nt-chip nt-${LOOKS[i]}${chip === i ? " is-on" : ""}`}>
          {LOOKS[i] === "web" && <p className="nt-bar" aria-hidden="true"><i /><i /><i /><span>/{chip === i ? tool.toLowerCase().replace(" ", "-") : ""}</span></p>}
          <h3>{name}</h3>
          {ART[LOOKS[i]] && <div key={chip === i ? tool : ""} className="nt-art" aria-hidden="true">{ART[LOOKS[i]]}</div>}
          <ul>
            {tools.map((t) => (
              <li key={t}>
                <button
                  type="button"
                  aria-pressed={tool === t}
                  onClick={() => pick(i, t)}
                  // A short wait, so that the mouse can cross other tools on its way to the links in the middle.
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    clearTimeout(wait.current);
                    wait.current = window.setTimeout(() => setOn([i, t]), 130);
                  }}
                  onPointerLeave={() => clearTimeout(wait.current)}
                >
                  {LOOKS[i] === "card" && <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3H17V18H2Z" /><path className="nt-tick" pathLength="100" d="M5 10L9 14L18 2" /></svg>}
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="nt-core" aria-live="polite">
        <div key={tool}>
          <p className="nt-name">{tool || "Pick a tool"}</p>
          <p className="nt-hint">{!tool ? "and see where I used it" : list.length ? "I used it in" : "it is on"}</p>
          {tool && (
            <ul>
              {some.map(([slug, label]) => <li key={slug}><Link href={`/projects/${slug}`}>{label}</Link></li>)}
              {list.length > some.length && <li><Link href="/projects">and {list.length - some.length} more</Link></li>}
              {!list.length && <li><ResumeLink>my resume</ResumeLink></li>}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
