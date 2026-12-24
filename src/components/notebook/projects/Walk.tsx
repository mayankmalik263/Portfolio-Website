"use client";

// The Projects page (since 23 Dec 2026): one long road through the town. The scroll moves Mayank; each project is open next to its building.
import Image from "next/image";
import Link from "next/link";
import { BUILDINGS, tree, Walker } from "./buildings";
import { behind } from "../Frame";
import type { Group } from "./data";
import Shell, { About } from "./Shell";
import "./walk.css";

// `prefetch` on the links loads the whole story in advance, so a click opens it at once, also while pictures still load.
/** Size of one part of the road, and how far it swings from the middle. The buildings are left and right in turn. */
const H = 660;
const SWING = 62;
const side = (i: number) => (i % 2 ? 1 : -1);
const bend = (i: number) => 150 + SWING * side(i);
/** Middle of the road at the height y (0 to H) of part i. It is the same curve as in `road`. */
function middle(i: number, y: number) {
  let [a, b] = [0, 1];
  for (let k = 0; k < 20; k++) {
    const t = (a + b) / 2;
    if (1.5 * t * (1 - t) + t ** 3 < y / H) a = t;
    else b = t;
  }
  const t = a;
  const s = 1 - t;
  return bend(i) * (s ** 3 + 3 * s * s * t) + bend(i + 1) * (3 * s * t * t + t ** 3);
}
const road = (i: number) => `M${bend(i)} -1C${bend(i)} ${H / 2} ${bend(i + 1)} ${H / 2} ${bend(i + 1)} ${H + 1}`;

/** Puts Mayank on the road at 62 % of the screen height, and lights up the building next to him. */
function move(el: HTMLDivElement, u: number) {
  const rows = el.querySelectorAll<HTMLElement>(".nl-row");
  const man = el.querySelector<HTMLElement>(".nl-man")!;
  const top = rows[0].parentElement!.getBoundingClientRect().top;
  const y = Math.min(rows.length * H - 24, Math.max(156, (innerHeight * 0.62 - top) / u));
  const i = Math.min(rows.length - 1, Math.floor(y / H));
  man.style.transform = `translate(${middle(i, y - i * H) * u}px, ${y * u}px)`;
  rows.forEach((r, k) => r.classList.toggle("is-near", k === i));
  if (Math.abs(y - Number(man.dataset.y ?? y)) > 1) {
    man.classList.add("is-walking");
    window.clearTimeout(Number(man.dataset.stop));
    man.dataset.stop = String(window.setTimeout(() => man.classList.remove("is-walking"), 160));
  }
  man.dataset.y = String(y);
}

export default function Walk({ groups, fonts }: { groups: Group[]; fonts: string }) {
  const all = groups.flatMap((g) => g.items.map((p, k) => ({ p, group: k ? null : g })));
  return (
    <Shell fonts={fonts} move={move}>
      <header className="np-head"><h1>A walk through my projects</h1><p>Every building is one project. Scroll<span className="nl-wide">, and I walk with you</span>.</p></header>
      <nav className="nl-signs" aria-label="All projects">
        {groups.map((g) => <p key={g.id}><b>{g.title}</b>{g.items.map((p) => <a key={p.slug} href={"#w-" + p.slug}>{p.name}</a>)}</p>)}
      </nav>
      <div className="nl-town">
        {all.map(({ p, group }, i) => {
          const wide = p.pictures.filter((m) => m.width > m.height).slice(0, 2);
          return (
            <section key={p.slug} id={"w-" + p.slug} className={"nl-row" + (i % 2 ? " is-right" : "")} aria-label={p.name}>
              {group && <span id={group.id} className="nl-anchor" />}
              <svg aria-hidden="true" viewBox={`0 0 300 ${H}`} className="nb-ink nl-road">
                <path className="nl-edge" d={road(i)} /><path className="nl-top" d={road(i)} /><path className="nl-line" d={road(i)} />
                {tree(i % 2 ? 40 : 262, 96, 0.9)}{tree(i % 2 ? 268 : 34, 560, 1.1)}{tree(i % 2 ? 238 : 66, 590, 0.75)}
              </svg>
              <div className="nl-place">
                <svg aria-hidden="true" viewBox="0 0 160 142" className="nb-ink nl-house"><path d="M-14 140C40 137 120 143 178 140" />{BUILDINGS[p.slug]}</svg>
                <Link href={`/projects/${p.slug}`} prefetch scroll={false} tabIndex={-1} aria-hidden="true" className="nl-shots">{wide.map((m) => <Image key={m.src} src={m.src} alt="" width={m.width} height={m.height} sizes="(max-width: 899px) 80vw, 30vw" style={behind(m)} />)}</Link>
              </div>
              <div className="nl-text">
                {group && <div className="nl-sign"><b>{group.title}</b><p>{group.text}</p></div>}
                <About p={p} />
              </div>
            </section>
          );
        })}
        <svg aria-hidden="true" viewBox="-30 -100 60 104" className="nb-ink nl-man"><Walker /></svg>
      </div>
    </Shell>
  );
}
