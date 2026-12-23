"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { BRANCHES } from "@/data/home";
import type { Turn } from "./BookPicture";
import { PAGES, type Page } from "./book-pages";

/** The drawings are large, so they load on their own after the page. */
const BookPicture = dynamic(() => import("./BookPicture"), { ssr: false });

const TIME = { fold: 520, turn: 1000, open: 1700 };
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

/** The place and the colours of the text on a page, as CSS variables. */
const place = ({ text: [x, y, w, h], paper, ink, link }: Page) =>
  ({
    "--x": pct(x, 1200),
    "--y": pct(y, 640),
    "--w": pct(w, 1200),
    "--h": pct(h, 640),
    "--paper": paper,
    "--ink": ink,
    "--link": link,
  }) as CSSProperties;

/**
 * "Branches I shipped" as a pop-up book: one double page for each project, one coloured tab for each page.
 * At rest nothing moves. A tab folds the pieces down, turns the page and stands the next pieces up.
 * Under the mouse, near pieces move more than far pieces.
 */
export default function WorkBook() {
  const book = useRef<HTMLDivElement>(null);
  const slide = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [turn, setTurn] = useState<Turn>({ at: BRANCHES[0].slug, to: BRANCHES[0].slug, phase: "rest", back: false });
  const { at, to, phase } = turn;
  const index = BRANCHES.findIndex((b) => b.slug === to);
  const shown = BRANCHES.find((b) => b.slug === at)!;

  const go = (slug: string) => {
    if (slug === to) return;
    window.clearTimeout(timer.current);
    // A click during a turn lets that turn end at once.
    const from = phase === "turn" ? to : at;
    const back = BRANCHES.findIndex((b) => b.slug === slug) < BRANCHES.findIndex((b) => b.slug === from);
    if (from === slug || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTurn({ at: slug, to: slug, phase: "rest", back });
      return;
    }
    setTurn({ at: from, to: slug, phase: "fold", back });
    timer.current = window.setTimeout(() => {
      setTurn({ at: from, to: slug, phase: "turn", back });
      timer.current = window.setTimeout(() => {
        setTurn({ at: slug, to: slug, phase: "open", back });
        timer.current = window.setTimeout(() => setTurn({ at: slug, to: slug, phase: "rest", back }), TIME.open);
      }, TIME.turn);
    }, TIME.fold);
  };

  const keys = (e: KeyboardEvent) => {
    const n = BRANCHES.length;
    const next = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const slug = BRANCHES[(next + n) % n].slug;
    go(slug);
    document.getElementById(`book-tab-${slug}`)?.focus();
  };

  // On a phone the picture is wider than the screen: start at the best part of it.
  useEffect(() => {
    const s = slide.current!;
    s.scrollLeft = (PAGES[at].view / 1200) * s.scrollWidth - s.clientWidth / 2;
  }, [at]);

  useEffect(() => {
    const el = book.current!;
    const goal = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let id = 0;
    let last = 0;
    const frame = (t: number) => {
      const k = Math.min(1, ((t - last) / 1000) * 2.4);
      last = t;
      now.x += (goal.x - now.x) * k;
      now.y += (goal.y - now.y) * k;
      const done = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) < 0.003;
      if (done) Object.assign(now, goal);
      el.querySelectorAll<HTMLElement>("[data-depth]").forEach((l) => {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate(${(-now.x * d).toFixed(2)}px, ${(-now.y * d * 0.4).toFixed(2)}px)`;
      });
      id = done ? 0 : requestAnimationFrame(frame);
    };
    const run = () => {
      if (id) return;
      last = performance.now();
      id = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const b = el.getBoundingClientRect();
      goal.x = ((e.clientX - b.left) / b.width) * 2 - 1;
      goal.y = ((e.clientY - b.top) / b.height) * 2 - 1;
      run();
    };
    const leave = () => {
      Object.assign(goal, { x: 0, y: 0 });
      run();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(timer.current);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="g-book">
      <div className="g-book-body">
        <div ref={book} className="g-book-main" data-phase={phase}>
          <div ref={slide} className="g-book-slide">
            <div className="g-book-cover" style={{ "--l": index + 1, "--r": BRANCHES.length - index } as CSSProperties}>
              <div className="g-book-stage" style={{ background: PAGES[at].paper }}>
                <BookPicture {...turn} />
              </div>
              <div className="g-book-label" aria-hidden="true" style={place(PAGES[at])}>
                <span className="g-code">{shown.branch}</span>
                <span className="g-display">{shown.name}</span>
                <p>{shown.line}</p>
              </div>
            </div>
          </div>
          {BRANCHES.map((b) => {
            const p = PAGES[b.slug];
            return (
              <div
                key={b.slug}
                id={`book-page-${b.slug}`}
                role="tabpanel"
                aria-labelledby={`book-tab-${b.slug}`}
                hidden={b.slug !== at}
                className="g-book-place"
                data-wide={p.wide}
                style={place(p)}
              >
                <div className="g-book-text">
                  <div>
                    <span className="g-code">{b.branch}</span>
                    <h3 className="g-display">{b.name}</h3>
                  </div>
                  <div>
                    <p>{b.line}</p>
                    {b.proof ? <p className="g-book-proof">{b.proof}</p> : null}
                    <div className="g-book-links">
                      <Link href={`/projects/${b.slug}`}>Project page</Link>
                      {b.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="g-book-tabs" role="tablist" aria-label="Projects in the book" onKeyDown={keys}>
          {BRANCHES.map((b) => (
            <button
              key={b.slug}
              id={`book-tab-${b.slug}`}
              type="button"
              role="tab"
              aria-selected={b.slug === to}
              aria-controls={`book-page-${b.slug}`}
              tabIndex={b.slug === to ? 0 : -1}
              style={{ "--c": PAGES[b.slug].color } as CSSProperties}
              onClick={() => go(b.slug)}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>
      <noscript>
        <ul>
          {BRANCHES.slice(1).map((b) => (
            <li key={b.slug}>
              <a href={`/projects/${b.slug}`}>{b.name}</a>: {b.line}
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  );
}
