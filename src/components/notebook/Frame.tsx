"use client";

// The parts that all notebook pages share: stamps at the edges, menu, click lines and the end of the page.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { EMAIL, LINKS, WHO } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { Drawing, Face, Stamps } from "./art";
import { ResumeLink } from "./Resume";
import "./notebook.css";

/** Place on the 1440 px wide sheet: left, top, width, turn. On phones the CSS ignores it. */
export const at = (x: number, y: number, w: number, r = 0) => ({ "--x": x, "--y": y, "--w": w, "--r": `${r}deg` }) as CSSProperties;

/** The tiny copy of a picture, behind it until it arrives. */
export const behind = (shot: { blur?: string }): CSSProperties => (shot.blur ? { backgroundImage: `url(${shot.blur})`, backgroundSize: "100% 100%" } : {});

/** Each menu word has small drawings around it: name, left, top, width, then the distance that they come from. */
const NAV: { label: string; href: string; deco?: [string, number, number, number, number, number][] }[] = [
  { label: "about", href: "/about", deco: [["star", 547.5, 136, 31, 19, 7], ["ticks", 555.5, 200.5, 31, 11, 4], ["curl", 645.5, 150, 27, -10, 10]] },
  { label: "work", href: "/work", deco: [["badge", 667.5, 50.8, 88, 0, 29], ["pointer", 755.5, 113.8, 20, 10, 36]] },
  { label: "contact", href: "/contact" },
];

const SOCIAL = [
  { name: "linkedin", href: LINKS.linkedin, turn: 10 },
  { name: "email", href: `mailto:${EMAIL}`, turn: -11 },
  { name: "github", href: LINKS.github, turn: -15 },
];

/** Four short lines that run away from a mouse click. */
const CLICK_LINES = ["M48.500 36.500C56 29 62 26 72.600 12.400", "M42.500 34C40 26 45 12 42.500 0", "M36.500 36.500C29 33 22 20 12.400 12.400", "M34 42.500C26 45 12 40 0 42.500"];

export function useClickLines(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const click = (e: globalThis.MouseEvent) => {
      if (!e.detail) return; // From the keyboard: there is no place to show it.
      const box = root.current!.getBoundingClientRect();
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "nb-click");
      svg.setAttribute("aria-hidden", "true");
      svg.style.left = `${e.clientX - box.left - 42.5}px`;
      svg.style.top = `${e.clientY - box.top - 42.5}px`;
      svg.innerHTML = CLICK_LINES.map((d) => `<path pathLength="1" d="${d}"/>`).join("");
      root.current!.append(svg);
      setTimeout(() => svg.remove(), 700);
    };
    // Capture: a drag stops the click before it gets to the page.
    window.addEventListener("click", click, true);
    return () => window.removeEventListener("click", click, true);
  }, [root]);
}

/** Runs `move` on each scroll step and on a new window size. It also moves the stamps at the edges. Off for reduced motion and on phones. */
export function useScroll(root: RefObject<HTMLDivElement | null>, move?: (el: HTMLDivElement, u: number) => void) {
  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const strips = el.querySelectorAll(".nb-strip");
      const go = () => {
        const u = el.querySelector<HTMLElement>(".nb-stage")!.offsetWidth / 1440;
        gsap.set(strips, { y: -((window.scrollY / 2) % (488 * u)) });
        move?.(el, u);
      };
      go();
      window.addEventListener("scroll", go, { passive: true });
      window.addEventListener("resize", go);
      return () => {
        window.removeEventListener("scroll", go);
        window.removeEventListener("resize", go);
      };
    });
    return () => mm.revert();
  }, [root, move]);
}

const RING = <svg aria-hidden="true" viewBox="0 0 109 46" className="nb-ring nb-ink"><path pathLength={1} d="M78 6C46 0 12 8 12 24S46 44 70 40 102 26 92 14 50 2 32 8" /></svg>;

export function Edges() {
  return (
    <>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <filter id="nb-rough"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="3" xChannelSelector="R" yChannelSelector="G" /></filter>
      </svg>
      <div className="nb-edge" aria-hidden="true"><div className="nb-strip"><Stamps /></div></div>
      <div className="nb-edge is-right" aria-hidden="true"><div className="nb-strip"><Stamps /></div></div>
    </>
  );
}

export function Menu() {
  const path = usePathname();
  const [over, show] = useState(-1);
  const timer = useRef(0);
  const setOver = (i: number) => (window.clearTimeout(timer.current), show(i));
  // The contact icons stay for 1.5 s after the mouse leaves, so that there is time to go to them.
  const leave = () => (window.clearTimeout(timer.current), (timer.current = window.setTimeout(() => show(-1), over === 2 ? 1500 : 0)));
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const word = (i: number) => "nb-word-link" + (over === i ? " is-over" : "");
  return (
    <nav aria-label="Main" className={"nb-nav" + (path === "/" ? "" : " has-home")} data-over={over} onMouseLeave={leave} onBlur={(e) => e.currentTarget.contains(e.relatedTarget) || setOver(-1)}>
      <svg aria-hidden="true" viewBox="0 0 68 64" className="nb-face nb-ink"><Face /></svg>
      {path !== "/" && <Link href="/" className={word(4) + " is-home"} onMouseEnter={() => setOver(4)} onFocus={() => setOver(4)}>{RING}home</Link>}
      {NAV.map((n, i) => (
        <Link key={n.href} href={n.href} className={word(i)} aria-current={path === n.href ? "page" : undefined} onMouseEnter={() => setOver(i)} onFocus={() => setOver(i)}>
          {RING}
          {n.label}
        </Link>
      ))}
      {/* After "contact", so that the Tab key goes to the icons while they show. */}
      <div className={"nb-social" + (over === 2 ? " is-on" : "")} onMouseEnter={() => setOver(2)}>
        <div>
          {SOCIAL.map((s) => <a key={s.name} href={s.href} onFocus={() => setOver(2)}><span style={{ rotate: `${s.turn}deg` }}><Drawing name={s.name} /></span>{s.name}</a>)}
        </div>
      </div>
      <ResumeLink className={word(3)} onMouseEnter={() => setOver(3)} onFocus={() => setOver(3)}>{RING}resume</ResumeLink>
      {NAV.map((n, i) => n.deco?.map(([name, x, y, w, dx, dy]) => (
        <span key={name} aria-hidden="true" className={"nb-deco" + (over === i ? " is-on" : "")} style={{ ...at(x - 557, y - 177, w), "--dx": dx, "--dy": dy, "--from": name === "badge" ? 1.057 : 1 } as CSSProperties}><Drawing name={name} /></span>
      )))}
      <span aria-hidden="true" className={"nb-deco nb-deco-text" + (over === 0 ? " is-on" : "")} style={{ ...at(13, 46, 78), "--dx": 0, "--dy": 0, "--from": 1 } as CSSProperties}>who I am</span>
      <span aria-hidden="true" className={"nb-deco nb-deco-text" + (over === 3 ? " is-on" : "")} style={{ ...at(340, 46, 84), "--dx": 0, "--dy": 0, "--from": 1 } as CSSProperties}>3 versions</span>
    </nav>
  );
}

export function End() {
  return (
    <>
      <div className="nb-song" aria-hidden="true">
        <Drawing name="spark" />
        <div><p>{[0, 1, 2, 3].map((k) => <span key={k}>Next commit: your team. &nbsp; Open to Summer 2027 internships. &nbsp; </span>)}</p></div>
        <Drawing name="spark" />
      </div>
      <div className="nb-end">
        <p className="nb-sign">Mayank</p>
        <p className="nb-who">{WHO}</p>
        <p className="nb-only-read">Open to Summer 2027 internships.</p>
        <p className="nb-links">
          <Link href="/">Home</Link> <Link href="/about">About</Link> <Link href="/work">Work</Link> <Link href="/projects">Projects</Link> <Link href="/contact">Contact</Link> <a href={LINKS.github}>GitHub</a> <a href={LINKS.linkedin}>LinkedIn</a> <ResumeLink>Resume</ResumeLink> <Link href="/privacy">Privacy</Link>
        </p>
      </div>
    </>
  );
}
