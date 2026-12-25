"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Drawing } from "./art";
import { at, behind, Edges, End, Menu, useClickLines } from "./Frame";
import type { Shot } from "./Notebook";
import ToolBoard, { type Uses } from "./ToolBoard";
import "./work.css";

type Role = { title: string; start: string; end?: string; description?: string[] };
type Log = [string, { name: string; positions: Role[] }[]][];

/** One thing from a job: name, text on the card, then a picture (key of `shots`) or the name of a drawing. */
type Item = [string, string, string];
const KASA: Item[] = [
  ["KASA Office", "One app in place of WhatsApp groups and shared Excel sheets. Release 1 is live.", "office"],
  ["Sales CRM", "A sales activity log and a pipeline that the Founder approves.", "sales"],
  ["Audit log", "Every change goes to a log that nobody can edit.", "log"],
  ["Nightly backups", "Encrypted, with a restore check each month.", "backup"],
];
const IET: Item[] = [
  ["System Crash", "A 3-hour system design simulation for teams. Unstop was the sponsor.", "crash"],
  ["Carlsen Checkmate", "A chess tournament with 5 rounds.", "knight"],
  ["Campus X Corporate", "Close to 150 registrations. I was the host of the live event.", "badge"],
  ["Core team of 13", "PR, sponsorship and social media. I built and trained the team.", "crowd"],
];
const LAUNCH7: Item[] = [
  ["launch7.in", "About 15 pages, designed and built by hand, with a live backend.", "site"],
  ["Admin panel", "Clients, boards, files, people and work in one place.", "panel"],
  ["Capability Packs", "The data work for the core product, with 50 sample skills.", "packs"],
];
const NEWCYCL: Item[] = [
  ["Rawbin.in", "The live site for a smart composter. I fixed its dark mode and made it installable.", "rawbin/01"],
  ["Live reels", "Instagram reels come through the server. They play under the mouse.", "reel"],
  ["SEO rework", "A sitemap for 11 routes, product data and share pictures.", "rawbin/03"],
  ["Newcycl site", "A new brand look for the whole company site.", "brush"],
];

const QUESTS: { shot: string; tag: string; stack: string; text: string; turn: number }[] = [
  { shot: "parakh/02", tag: "AI agents", stack: "Four agents, a Critic & plain Python", text: "An AI co-founder for student founders in India", turn: 2 },
  { shot: "agent-fleet/03", tag: "AI agents", stack: "Claude Code, Opus, Sonnet & Haiku", text: "A team of coding agents that you can watch and steer", turn: 0 },
  { shot: "outreach-agent/04", tag: "AI agents", stack: "Claude over MCP", text: "Finds founders and writes one personal email for each. You approve it", turn: 2 },
  { shot: "samiksha/06", tag: "AI agents", stack: "A council of AI analysts", text: "The bull case and the bear case for an Indian stock, in one briefing", turn: -1 },
  { shot: "apix/01", tag: "Data", stack: "6 routes, 5 booking windows", text: "A daily price index for air fares in India", turn: -1 },
];

/** Bars and squares for the printed parts. They are a pattern only: a scanner cannot read them. */
const BARS = Array.from({ length: 34 }, (_, i) => [i * 4.5 + ((i * 7) % 3) * 0.6, 1 + ((i * i * 5 + 3) % 7) * 0.55]);
const DOTS = Array.from({ length: 11 * 27 }, (_, i) => i).filter((i) => (i * i * 7 + i * 13 + ((i / 11) | 0) * 5) % 11 < 6);

/** The list of notable work. The name under the mouse stays bright and its card comes up. */
function Notable({ items, shots, x, y }: { items: Item[]; shots: Record<string, Shot>; x: number; y: number }) {
  const [on, setOn] = useState(-1);
  const [last, setLast] = useState(0);
  const show = (i: number) => {
    setOn(i);
    setLast(i);
  };
  // The mouse or the keyboard leaves: the other one can still be on a name.
  const rest = (el: Element, still: string) => {
    const i = [...el.closest(".nw-list")!.querySelectorAll("li")].findIndex((li) => li.matches(still));
    if (i < 0) setOn(-1);
    else show(i);
  };
  const [, text, art] = items[last];
  const shot = shots[art];
  return (
    <div className="nw-list nb-at" data-on={on} style={at(x, y, 184)} onMouseLeave={(e) => rest(e.currentTarget, ":has(:focus-visible)")}>
      <h3>Notable work</h3>
      <ul>
        {items.map(([name, line], i) => (
          <li key={name} className={on === i ? "is-on" : undefined} onMouseEnter={() => show(i)}>
            <button type="button" onFocus={() => show(i)} onBlur={(e) => rest(e.currentTarget, ":hover")}>{name}<span>{line}</span></button>
          </li>
        ))}
      </ul>
      <div className="nw-card" data-pose={last} aria-hidden="true">
        {shot ? <Image src={shot.src} width={shot.width} height={shot.height} alt="" sizes="320px" style={behind(shot)} /> : <div className="nw-art"><Drawing name={art} /></div>}
        <p>{text}</p>
      </div>
    </div>
  );
}

function Job({ name, children }: { name: string; children: ReactNode }) {
  return <section className="nw-job" aria-label={name}>{children}</section>;
}

export default function Work({ shots, fonts, log, uses }: { shots: Record<string, Shot>; fonts: string; log: Log; uses: Uses }) {
  const root = useRef<HTMLDivElement>(null);
  useClickLines(root);

  // The box of a role closes on a click outside it and on Escape, so only one box is open at a time.
  useEffect(() => {
    const close = (e: Event) => {
      const key = e instanceof KeyboardEvent;
      if (key && e.key !== "Escape") return;
      root.current?.querySelectorAll<HTMLDetailsElement>(".nw-log details[open]").forEach((d) => {
        if (!key && d.contains(e.target as Node)) return;
        d.open = false;
        if (key) d.querySelector("summary")?.focus();
      });
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const strips = q(".nb-strip");
        const moving = q<HTMLElement>("[data-speed]");
        const scroll = () => {
          const u = q(".nb-stage")[0].offsetWidth / 1440;
          gsap.set(strips, { y: -((window.scrollY / 2) % (488 * u)) });
          moving.forEach((m) => gsap.set(m, { y: window.scrollY * Number(m.dataset.speed) }));
        };
        scroll();
        window.addEventListener("scroll", scroll, { passive: true });
        window.addEventListener("resize", scroll);
        return () => {
          window.removeEventListener("scroll", scroll);
          window.removeEventListener("resize", scroll);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={"nb nw " + fonts}>
      <Edges />
      <div className="nb-stage">
        <Menu />
        <div className="nw-stamp nb-at" data-speed=".2" style={at(678, 295, 85)} aria-hidden="true">
          <svg viewBox="0 0 85 158">
            <path d="M24 2L38 40M61 2L47 40" />
            <path className="is-full" d="M12 40H73Q83 40 83 50V146Q83 156 73 156H12Q2 156 2 146V50Q2 40 12 40Z" />
            <path className="is-cut" d="M34 50H51M9 62H76V148H9ZM42.500 70a15 16 0 1 1-.1 0M20 126C20 108 30 104 42.500 104S65 108 65 126M37 85h.5M48 85h.5M37 92q5.500 5 11 0M20 134H65M28 141H57" />
          </svg>
        </div>
        <h1>Places I&apos;ve worked, things I&apos;ve shipped</h1>

        <Job name="KASA Traders">
          <div className="nw-back nb-at" style={at(488, 686, 282)} />
          <div className="nw-tag nb-at" style={at(445, 678, 303)}>
            <div className="nw-turn">
              <svg aria-hidden="true" className="nw-string" viewBox="0 0 140 166"><path d="M46 146C22 118 20 84 52 50S128-6 136 24 96 74 60 74 4 84 8 106M46 146c10 12 26 8 28-4" /></svg>
              <svg aria-hidden="true" className="nw-care" viewBox="0 0 215 35"><path d="M4 8H32V28H4ZM10 17l6 6L30 6M52 16H78V32H52ZM57 16V10Q65 0 73 10V16M65 22v5M98 26C88 26 88 14 98 14C100 4 116 4 118 14C128 14 128 26 118 26M108 34V18M102 23l6-6 6 6M153 4a14 14 0 1 1-.1 0M153 10v9l6 4M184 4H212V32H184ZM184 4L212 32M212 4L184 32" /></svg>
              <h2>KASA Traders</h2>
              <p>Tech Intern at a home textiles and furniture trading company in Dubai</p>
              <svg aria-hidden="true" className="nw-bars" viewBox="0 0 154 62" preserveAspectRatio="none">{BARS.map(([x, w]) => <rect key={x} x={x} width={w} height="62" />)}</svg>
              <p className="nw-date">Nov 2026 to now</p>
            </div>
          </div>
          <Notable items={KASA} shots={shots} x={802} y={803} />
          <p className="nw-note nb-at" style={at(802, 1069, 140, -3)}>Joined in sales. After 25 days, KASA moved me to tech.</p>
        </Job>

        <Job name="UPES IET Community">
          <div className="nw-strap nb-at" style={at(227.5, 1303, 985)}>
            <div className="nw-turn">
              <svg aria-hidden="true" viewBox="0 0 505 87" preserveAspectRatio="xMinYMid slice">
                <path className="is-paper" d="M0 0H79V87H0Z" />
                <path className="is-hole" d="M14 20a8.500 8.500 0 1 1-.1 0M14 50a8.500 8.500 0 1 1-.1 0" />
                {/* A chess board for Carlsen Checkmate, then the traces of a circuit board. */}
                <path className="is-hole" d={Array.from({ length: 24 }, (_, i) => [i % 4, (i / 4) | 0]).filter(([x, y]) => (x + y) % 2).map(([x, y]) => `M${31 + x * 12} ${1 + y * 14.5}h12v14.500h-12Z`).join("")} />
                <path className="is-line" d="M79 14H138L160 36H214L238 12H300L322 34H372M79 30H126L152 56H208L230 78H296M79 58H112L134 80H188M79 74H100M252 34H284L306 56H352L374 78H430M262 50H280L304 74H340M388 12H424L446 34H494M352 12H372M404 56H452L470 74H500M186 14H206M176 74L190 60" />
                <path className="is-dot" d="M372 34m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M296 78m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M188 80m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M252 34m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M430 78m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M262 50m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M352 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M388 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M404 56m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M206 14m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0" />
              </svg>
              <div>
                <h2>UPES IET Community</h2>
                <p>Vice President since July 2026.<br />Before that, head of PR and sponsorship</p>
              </div>
              <i aria-hidden="true" />
            </div>
          </div>
          <Notable items={IET} shots={shots} x={961} y={1398} />
          <p className="nw-note nb-at" style={at(454, 1446, 207)}>From Associate Head to Vice President in five months</p>
        </Job>

        <Job name="Launch7">
          <div className="nw-ticket nb-at" style={at(249.5, 1682.5, 942)}>
            <div className="nw-main">
              <svg aria-hidden="true" viewBox="0 0 215 384" preserveAspectRatio="xMidYMax slice">
                <path className="is-ground" d="M0 0H215V384H0Z" />
                <path className="is-line" d="M18 26h16M26 18v16M168 60h12M174 54v12M40 116h10M45 111v10M186 142h12M192 136v12M196 22h.5M66 54h.5M150 28h.5M22 172h.5M60 190h.5M190 200h.5M30 76h.5M184 96h.5" />
                <path className="is-full" d="M108 46C136 76 144 122 138 186H78C72 122 80 76 108 46ZM76 148L52 184 56 214 80 194ZM140 148L164 184 160 214 136 194ZM86 194H130L124 210H92Z" />
                <path className="is-cut" d="M108 98a15 15 0 1 1-.1 0M94 76Q108 82 122 76M82 164H134M100 178h.5M116 178h.5M126 92Q132 122 130 156M120 90Q125 122 123 156" />
                <path className="is-line" d="M98 216Q92 246 108 280Q124 246 118 216M104 218Q102 238 108 256Q114 238 112 218" />
                <path className="is-full" d="M0 332C10 306 36 306 44 316C48 286 84 280 94 300C102 288 118 288 126 300C138 278 172 288 174 314C188 304 208 312 215 330V384H0Z" />
                <path className="is-cut" d="M8 340q14-18 30-8M50 326q16-24 36-8M100 316q12-12 26 0M138 318q18-18 32 4M178 336q14-12 28 2M20 362q20-14 38 0M72 350q22-18 42 0M128 352q20-16 40 2M4 378h26M46 374h40M104 372h38M160 372h46M60 338l10-6M112 336l12-6M150 340l12-4M30 350l8-4" />
              </svg>
              <p className="nw-lines">The full website, by hand. The live backend. The admin panel.{" "}<br />In August, I led the change to a new product: Capability Packs</p>
              <p className="nw-admit">CREW 1</p>
              <p className="nw-role">CRO &amp; Head of Internal Systems</p>
              <p className="nw-seat">Aug to Sep 2026</p>
              <h2>LAUNCH7</h2>
              <p className="nw-year">2026</p>
            </div>
            <div className="nw-stub" aria-hidden="true">
              <p>LAUNCH7 2026 08 09</p>
              <svg viewBox="0 0 11 27">{DOTS.map((i) => <rect key={i} x={i % 11} y={(i / 11) | 0} width="1.050" height="1.050" />)}</svg>
              <p>Internal systems</p>
            </div>
          </div>
          <Notable items={LAUNCH7} shots={shots} x={454} y={2108} />
          <p className="nw-note nb-at" style={at(787, 2131, 202)}>Business plan first, then the code</p>
        </Job>

        <Job name="Newcycl">
          <div className="nw-screen nb-at" style={at(346, 2416, 529)}>
            <div className="nw-glass">
              <div>
                <div><h2>Newcycl</h2><p>Full Stack Intern, Jun to Jul 2026</p></div>
                <p>Two live websites, delivered mostly solo.</p>
              </div>
            </div>
            <div className="nw-case" aria-hidden="true"><i /><b /></div>
          </div>
          <p className="nw-note nb-at" style={at(910, 2534, 150)}>One of the 2 top interns in the group</p>
          <Notable items={NEWCYCL} shots={shots} x={910} y={2646} />
        </Job>

        {([["key", 358, 3297, 104], ["dice", 963, 3278, 80], ["sword", 1126, 3640, 104], ["scroll", 165, 3895, 190], ["potion", 1068, 4045, 118], ["pad", 175, 4474, 191], ["trophy", 1080, 4490, 170]] as const).map(([name, x, y, w]) => (
          <div key={name} className="nb-at nb-decor" data-speed="-.1" style={at(x, y, w)}><Drawing name={name} /></div>
        ))}

        <h2 className="nw-title">Side Quests</h2>
        <div className="nw-pad">
          <div className="nw-spiral" aria-hidden="true" />
          {QUESTS.map((s) => {
            const shot = shots[s.shot];
            return (
              <article key={s.shot}>
                <div>
                  <h3><Link href={shot.href}>{shot.name}</Link></h3>
                  <p className="nw-hand">{s.tag}</p>
                  <p>{s.stack}</p>
                  <p><em>{s.text}</em></p>
                </div>
                <Image src={shot.src} width={shot.width} height={shot.height} alt="" sizes="(max-width: 899px) 90vw, 480px" style={{ rotate: `${s.turn}deg`, ...behind(shot) }} />
              </article>
            );
          })}
          <Link href="/projects" className="nw-more">See all 15 projects</Link>
        </div>

        <h2 className="nw-title is-small">Tools I use</h2>
        <ToolBoard uses={uses} />

        <h2 className="nw-title is-small">Every role, in full</h2>
        <div className="nw-pad nw-log">
          <div className="nw-spiral" aria-hidden="true" />
          {log.map(([title, places]) => (
            <section key={title}>
              <h3>{title}</h3>
              {places.flatMap((p) => p.positions.map((r) => {
                const head = <><span><b>{r.title}</b><em>{p.name}</em></span><time>{r.start === r.end ? r.start : `${r.start} to ${r.end === "Present" ? "now" : r.end}`}</time></>;
                return r.description?.length ? (
                  <details key={p.name + r.title} onToggle={(e) => {
                    // Show the whole box when it opens near the end of the screen.
                    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
                    if (e.currentTarget.open) e.currentTarget.querySelector("ul")?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
                  }}><summary>{head}</summary><ul>{r.description.map((d) => <li key={d}>{d}</li>)}</ul></details>
                ) : <div key={p.name + r.title} className="nw-row">{head}</div>;
              }))}
            </section>
          ))}
        </div>

        <div className="nw-chest"><Drawing name="chest" /></div>
        <End />
      </div>
    </div>
  );
}
