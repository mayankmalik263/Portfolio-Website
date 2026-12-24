"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { EMAIL } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Drawing, Working } from "./art";
import { at, behind, Edges, End, Menu, useClickLines } from "./Frame";
import "./notebook.css";

export type Shot = { src: string; width: number; height: number; blur?: string; name: string; href: string };

const WORDS = ["plan", "check", "write", "ship"];
const ROLE = "AI/ML engineer & full-stack builder";
/** Moves a card with the mouse. It stays where it is dropped. A drag does not open the link. Near the top or bottom of the window, the page scrolls with the card. */
function drag(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || e.button || !matchMedia("(min-width: 900px)").matches) return;
  const el = e.currentTarget;
  const u = el.closest<HTMLElement>(".nb-stage")!.offsetWidth / 1440;
  const from = [Number(el.dataset.x ?? 0), Number(el.dataset.y ?? 0)];
  const start = [e.clientX, e.clientY + window.scrollY];
  let [mx, my] = [e.clientX, e.clientY];
  let moved = false;
  const put = () => {
    const [dx, dy] = [mx - start[0], my + window.scrollY - start[1]];
    if (!moved && Math.hypot(dx, dy) < 4) return;
    moved = true;
    el.classList.add("is-out");
    const [x, y] = [from[0] + dx / u, from[1] + dy / u];
    el.dataset.x = String(x);
    el.dataset.y = String(y);
    el.style.translate = `calc(${x} * var(--u)) calc(${y} * var(--u))`;
  };
  // The release can get lost, for example outside the window. Then the next move ends the drag.
  const move = (m: globalThis.PointerEvent) => (m.buttons & 1 ? (([mx, my] = [m.clientX, m.clientY]), put()) : up());
  const EDGE = 70;
  const edge = () => {
    if (!el.isConnected) return up(); // The page changed during the drag.
    const past = Math.min(0, my - EDGE) + Math.max(0, my - window.innerHeight + EDGE);
    if (moved && past) window.scrollBy({ top: gsap.utils.clamp(-18, 18, past / 3), behavior: "instant" });
  };
  gsap.ticker.add(edge);
  window.addEventListener("scroll", put);
  const stop = (c: Event) => (c.preventDefault(), c.stopPropagation());
  const up = () => {
    gsap.ticker.remove(edge);
    window.removeEventListener("scroll", put);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    if (!moved) return;
    window.addEventListener("click", stop, true);
    setTimeout(() => window.removeEventListener("click", stop, true));
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
}

/** A letter under the mouse becomes handwriting. It changes back two seconds after the mouse leaves. */
const timers = new WeakMap<Element, ReturnType<typeof setTimeout>>();
const letterOn = (e: MouseEvent<HTMLElement>) => (clearTimeout(timers.get(e.currentTarget)), e.currentTarget.classList.add("is-hand"));
const letterOff = ({ currentTarget: el }: MouseEvent<HTMLElement>) => timers.set(el, setTimeout(() => el.classList.remove("is-hand"), 2000));

/** [picture, centre x, centre y, width, turn] */
type Place = [string, number, number, number, number];
const SECTIONS: { title: string; note: ReactNode; photos: Place[] }[] = [
  {
    title: "AI agents & LLM apps",
    note: <>Plain code<br />checks every<br />number.</>,
    photos: [["parakh/01", 322, 1960, 396, -4], ["agent-fleet/03", 274, 2398, 452, 1.5], ["outreach-agent/04", 1146, 1944, 428, -2], ["samiksha/04", 1134, 2352, 404, 3]],
  },
  {
    title: "Full-stack web apps",
    note: <>A live site<br />loads fast<br />on a phone.</>,
    photos: [["waffle-da/01", 330, 3000, 350, 4], ["rawbin/01", 304, 3390, 438, -3], ["waffle-da/04", 1086, 2992, 186, -5], ["zero-to-modern-ai/01", 1152, 3410, 450, 2.5]],
  },
  {
    title: "Machine learning & data",
    note: <>Measure on a<br />fixed test set</>,
    photos: [["apix/01", 352, 3985, 330, -3], ["apix/02", 318, 4240, 370, 3], ["aqi/04", 270, 4548, 470, -2], ["mac/04", 1172, 4086, 450, 3], ["apix/03", 1100, 4470, 356, -4]],
  },
];
/** One picture of each project, about 16 px apart, all inside the mat. Phone pictures save space. On phones they follow in this order, two in a row. */
const MAT: Place[] = [
  ["agent-fleet/04", 1213, 5237, 303, 3], ["samiksha/06", 1228, 5450, 286, 5], ["parakh/05", 697, 5304, 155, -5], ["agenda/04", 504, 5307, 159, -6],
  ["hub/01", 859, 5785, 278, 3], ["apix/04", 847, 5572, 295, -4], ["energy-forecast/01", 548, 5580, 265, -3], ["waffle-da/02", 273, 5395, 265, -6],
  ["zero-to-modern-ai/05", 1271, 5721, 151, 4], ["rawbin/06", 1098, 5718, 148, 5], ["outreach-agent/05", 242, 5591, 301, 2], ["jade/04", 234, 5214, 288, -3],
  ["aqi/05", 561, 5786, 271, 4], ["mac/05", 251, 5785, 269, -4], ["momo-pool-point/04", 925, 5313, 197, 6],
];

/** The pictures load in this order. */
const ORDER = [...SECTIONS.flatMap((s) => s.photos), ...MAT];

/** Notes: centre in the sticky block, first large on the notebook, then small on one stack. */
const NOTES = [
  { big: [569, 171], small: 258, turn: -4 },
  { big: [870, 170], small: 256, turn: 10 },
  { big: [727, 359], small: 258, turn: 3 },
];
const MID = 720;
/** Scroll positions (px on the 1440 sheet): the notes make a stack, then note 2 and note 3 come to the front. */
const STACK_AT = 1202;
const NEXT_AT = [2260, 3304];

/** A spring as a GSAP ease. The numbers come from the measured movement: it passes the end by 1.5 % after half a second. */
const SPRING = 0.95;
const spring = (p: number) => {
  const t = p * SPRING, w = 10.47, z = 0.8, wd = w * 0.6;
  return p >= 1 ? 1 : 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
};

function Photo({ shot, place: [, x, y, w, r], loose, now, done }: { shot: Shot; place: Place; loose?: boolean; now: boolean; done: () => void }) {
  return (
    <Link href={shot.href} className={"nb-photo" + (loose ? " is-loose" : "")} draggable={false} onPointerDown={loose ? drag : undefined} style={{ ...at(x, y, w, r), "--ratio": shot.height / shot.width } as CSSProperties}>
      <Image src={shot.src} width={shot.width} height={shot.height} alt="" sizes={`(max-width: 899px) ${loose ? 45 : 90}vw, ${Math.ceil(w / 14.4)}vw`} loading={now ? "eager" : "lazy"} onLoad={done} onError={done} style={behind(shot)} draggable={false} />
      <span>{shot.name}</span>
    </Link>
  );
}

export default function Notebook({ shots, fonts }: { shots: Record<string, Shot>; fonts: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [word, setWord] = useState(0);
  // After the page is ready, the pictures load in page order, four at a time, before the visitor scrolls to them.
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const done = useCallback(() => setLoaded((n) => n + 1), []);
  const now = (p: Place) => ready && ORDER.indexOf(p) < loaded + 4;
  const [picked, setPicked] = useState<number[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setWord((n) => (n + 1) % WORDS.length), 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const start = () => setReady(true);
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => removeEventListener("load", start);
  }, []);

  useClickLines(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ wide: "(min-width: 900px)", still: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { wide, still } = ctx.conditions as { wide: boolean; still: boolean };
        if (!wide) return;
        const q = gsap.utils.selector(root);
        const [fold] = q(".nb-lower");
        const [card] = q(".nb-polaroid");
        const notes = q<HTMLElement>(".nb-note");
        const strips = q(".nb-strip");
        const [rising, sinking] = [q(".is-rising"), q(".is-sinking")];
        let u = 1;
        let front = -1; // -1: the notes lie on the notebook
        let tl: gsap.core.Timeline | undefined;

        const place = (i: number) => (front < 0 ? { x: (NOTES[i].big[0] - MID) * u, y: NOTES[i].big[1] * u, scale: 1.5, rotation: NOTES[i].turn, rotationX: 0 } : { x: 0, y: (i <= front && front > 0 ? 248 : NOTES[i].small) * u, scale: 1, rotation: i === front && i > 0 ? 0 : NOTES[i].turn, rotationX: 0 });
        const order = () => notes.forEach((n, i) => gsap.set(n, { zIndex: i === Math.max(front, 0) ? 9 : 5 - i }));
        const settle = () => (order(), notes.forEach((n, i) => gsap.set(n, place(i))));
        const change = (next: number) => {
          const last = front;
          front = next;
          tl?.kill();
          if (still) return settle();
          tl = gsap.timeline();
          if (last < 0 || next < 0 || Math.abs(next - last) > 1) {
            order();
            notes.forEach((n, i) => tl!.to(n, { ...place(i), duration: SPRING, ease: spring }, 0));
            return;
          }
          // A fast scroll can stop another note half-way. It goes to its place too.
          notes.forEach((n, i) => i !== last && i !== next && tl!.to(n, { ...place(i), duration: 0.36, ease: "sine.inOut" }, 0));
          // The old note tips down and the new one rises behind it. Then they change places.
          const [out, into] = [notes[last], notes[next]];
          tl.to(out, { y: "+=" + 37 * u, rotationX: -26, duration: 0.23, ease: "sine.inOut" }, 0)
            .to(into, { y: "-=" + 49 * u, rotation: NOTES[next].turn * 0.15, duration: 0.23, ease: "sine.inOut" }, 0)
            .call(order, [], 0.23)
            .to(out, { ...place(last), duration: 0.36, ease: "sine.inOut" }, 0.25)
            .to(into, { ...place(next), duration: 0.36, ease: "sine.inOut" }, 0.25);
        };

        // Lower half of the notebook and the photo card: springs (stiffness 400, damping 50) that follow the scroll.
        const follow = (set: (v: number) => void) => ({ v: NaN, speed: 0, to: 0, set });
        const springs = [
          follow((a) => gsap.set(fold, { rotationX: a, transformPerspective: 3310 * u, transformOrigin: "50% 0" })),
          follow((y) => gsap.set(card, { y: y * u })),
        ];
        const step = (_: number, ms: number) => {
          for (const s of springs) {
            if (s.v === s.to) continue;
            if (still || Number.isNaN(s.v)) (s.v = s.to), (s.speed = 0);
            for (let left = Math.min(ms, 64) / 1000; left > 0 && s.v !== s.to; left -= 0.004) {
              const dt = Math.min(left, 0.004);
              s.speed += (400 * (s.to - s.v) - 50 * s.speed) * dt;
              s.v += s.speed * dt;
              if (Math.abs(s.to - s.v) < 0.01 && Math.abs(s.speed) < 0.1) s.v = s.to;
            }
            s.set(s.v);
          }
        };

        const scroll = () => {
          const y = window.scrollY / u;
          springs[0].to = still ? 10 : 60 - 50 * gsap.utils.clamp(0, 1, y / 174);
          // After the visitor pulls the card out, the scroll does not move it any more.
          if (!card.querySelector(".is-out")) springs[1].to = still ? 0 : -114 * (1 - gsap.utils.clamp(0, 1, (y - 5000) / 300));
          gsap.set(strips, { y: still ? 0 : -((window.scrollY / 2) % (488 * u)) });
          // Three drawings move at 90 % or 110 % of the scroll speed.
          gsap.set(rising, { y: still ? 0 : window.scrollY * -0.1 });
          gsap.set(sinking, { y: still ? 0 : window.scrollY * 0.1 });
          const next = y < STACK_AT ? -1 : NEXT_AT.filter((n) => y >= n).length;
          if (next !== front) change(next);
        };
        const measure = () => {
          u = root.current!.querySelector<HTMLElement>(".nb-stage")!.offsetWidth / 1440;
          springs.forEach((s) => (s.v = NaN));
          tl?.kill();
          settle();
          scroll();
        };
        measure();
        gsap.ticker.add(step);
        window.addEventListener("scroll", scroll, { passive: true });
        window.addEventListener("resize", measure);
        return () => {
          gsap.ticker.remove(step);
          window.removeEventListener("scroll", scroll);
          window.removeEventListener("resize", measure);
          gsap.set([fold, card], { clearProps: "transform,transformOrigin" });
        };
      });
    },
    { scope: root },
  );

  const subject = picked.length ? `?subject=${encodeURIComponent(picked.map((i) => SECTIONS[i].title).join(" + "))}` : "";

  return (
    <div ref={root} className={"nb " + fonts}>
      <Edges />
      <div className="nb-stage">
        <Menu />

        {[["cone", 118, 570, 104], ["robot", 1146, 637, 155], ["boat", 75, 1162, 219], ["tree", 1169, 1243, 163], ["helper", 130, 1640, 144], ["plane", 1201, 397, 131], ["hills", 936, 2541, 251], ["shuttle", 130, 3652, 99], ["racket", 322, 3625, 182], ["mast", 961, 3666, 137], ["letter", 106, 4705, 90], ["chart", 1026, 4723, 204], ["pines", 66, 6425, 238], ["kite", 1040, 6330, 121], ["arcade", 625, 6747, 191], ["balloon", 1233, 6700, 207]].map(([name, x, y, w]) => (
          <div key={name} className={"nb-at nb-decor" + (name === "boat" || name === "tree" ? " is-rising" : name === "hills" ? " is-sinking" : "")} style={at(x as number, y as number, w as number)}><Drawing name={name as string} /></div>
        ))}

        <section className="nb-book" aria-label="Mayank Malik">
          <div className="nb-cover">
            <div className="nb-page">
              <p className="nb-sign">Mayank</p>
              <p className="nb-role">
                <span className="nb-only-read">{ROLE}</span>
                <span aria-hidden="true">{ROLE.split(" ").map((w, i) => <span key={i}>{i > 0 && " "}<span className="nb-whole">{w.split("").map((c, k) => <i key={k} onMouseEnter={letterOn} onMouseLeave={letterOff}>{c}</i>)}</span></span>)}</span>
              </p>
              <h1 aria-label="I build agents that plan, check, write and ship">
                I build agents<br />that <span className="nb-word" onClick={() => setWord((n) => (n + 1) % WORDS.length)}>{WORDS[word]}</span>
              </h1>
              <p className="nb-town">Dehradun, India • GMT +5:30</p>
              <div className="nb-hero"><Drawing name="hero" /></div>
            </div>
          </div>
          <div className="nb-lower">
            <div className="nb-page">
              <h2>3 rules I build by</h2>
              <div className="nb-mound"><Drawing name="mound" /></div>
              <div className="nb-grass"><Drawing name="grass" /></div>
            </div>
          </div>
          <svg aria-hidden="true" className="nb-ribbon" viewBox="0 0 88 41"><path d="M88 2L88 16C62 20 40 28 10 40L14 29 0 26C32 14 58 4 88 2Z" /></svg>
          <svg aria-hidden="true" className="nb-ribbon is-right" viewBox="0 0 47 93"><path d="M0 0C18 14 40 34 46 52C48 66 22 78 6 92L10 76C22 66 30 60 28 54C22 42 10 32 0 24Z" /></svg>
          <div className="nb-sprig"><Drawing name="sprig" /></div>
        </section>

        <div className="nb-track">
          <div className="nb-stack">
            {SECTIONS.map((s, i) => (
              <div key={s.title} className={`nb-note is-${i + 1}`} style={{ "--nx": NOTES[i].big[0] - MID, "--ny": NOTES[i].big[1], "--r": `${NOTES[i].turn}deg` } as CSSProperties}>
                <div className="nb-paper"><p>{s.note}</p></div>
                {i === 2 && <svg aria-hidden="true" className="nb-clip" viewBox="0 0 20 48"><path d="M4 14V36a6 6 0 0 0 12 0V10a4.5 4.5 0 0 0-9 0V32" /></svg>}
              </div>
            ))}
          </div>
        </div>

        {SECTIONS.map((s) => (
          <section key={s.title} className="nb-section">
            <h2>{s.title}</h2>
            {s.photos.map((p) => shots[p[0]] && <Photo key={p[0]} shot={shots[p[0]]} place={p} now={now(p)} done={done} />)}
          </section>
        ))}

        <div className="nb-at nb-hill" style={at(526, 4937, 388)}><Drawing name="hill" /></div>
        <div className="nb-about">
          <Link href="/about" className="nb-ask" aria-label="About me" draggable={false}><span>About me</span><span>About me</span></Link>
          <div className="nb-polaroid">
            <div className="nb-grab" onPointerDown={drag}>
              <Image src="/img/me-aws.webp" width={989} height={1057} alt="Mayank with an event badge and two thumbs up" sizes="420px" loading="eager" draggable={false} />
              <span className="nb-sign">Mayank</span>
            </div>
          </div>
        </div>
        <section className="nb-desk">
          <div className="nb-sheet" aria-hidden="true" />
          <div className="nb-mat" aria-hidden="true">
            <ol>{Array.from({ length: 18 }, (_, i) => <li key={i}>{i + 1}</li>)}</ol>
          </div>
          <h2>More from the desk</h2>
          {MAT.map((p) => shots[p[0]] && <Photo key={p[0]} shot={shots[p[0]]} place={p} loose now={now(p)} done={done} />)}
          <Link href="/projects" className="nb-all">See all 15 projects</Link>
        </section>

        <section className="nb-card">
          <div>
            <h2>What can I build for you?</h2>
            {SECTIONS.map((s, i) => (
              <label key={s.title}>
                <input type="checkbox" checked={picked.includes(i)} onChange={() => setPicked((l) => (l.includes(i) ? l.filter((n) => n !== i) : [...l, i].sort()))} />
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4C9 2 16 3 21 3 22 9 21 15 21 21 15 22 9 21 3 21 2 15 3 9 3 4Z" /><path className="nb-tick" pathLength={1} d="M6 12l5 6L21 1" /></svg>
                <span>{s.title}</span>
              </label>
            ))}
            <a className="nb-chat" href={`mailto:${EMAIL}${subject}`}>
              <svg aria-hidden="true" viewBox="0 0 151 51" preserveAspectRatio="none"><path d="M2 5C50 3 100 1 147 2L149 48C100 47 50 50 5 49Z" /></svg>
              write to me
            </a>
          </div>
          <div className="nb-frame">
            <Working />
            <svg aria-hidden="true" className="nb-border" viewBox="0 0 311 308"><path d="M14 16C90 0 220 4 300 24C306 110 300 200 296 292C200 296 110 296 22 300C4 280 6 100 8 22Z" /></svg>
          </div>
        </section>

        <End />
      </div>
    </div>
  );
}
