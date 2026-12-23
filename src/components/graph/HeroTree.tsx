"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { COMMITS } from "@/data/home";
import { REDUCE } from "@/lib/gsap";
import type { createTree } from "./hero-tree";

type Tree = Awaited<ReturnType<typeof createTree>>;

/**
 * The hero: the intro text beside the commit history as a 3D tree.
 * The 3D code loads after the page. The list, the text and the links work without it.
 */
export default function HeroTree({ children }: { children: ReactNode }) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const tree = useRef<Tree | null>(null);
  const [at, setAt] = useState(0);
  /** The visitor picked a commit: from now on, screen readers read each change. */
  const [picked, setPicked] = useState(false);
  const [failed, setFailed] = useState(false);
  const [wide, setWide] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const set = () => setWide(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (wide === null) return;
    let gone = false;
    import("./hero-tree")
      .then(({ createTree }) =>
        gone || !box.current
          ? null
          : createTree(box.current, {
              commits: COMMITS,
              calm: window.matchMedia(REDUCE).matches,
              wide,
              onAt: setAt,
              onOpen: (i) => COMMITS[i].slug && router.push(`/projects/${COMMITS[i].slug}`),
            }),
      )
      .then((made) => {
        if (gone) return made?.dispose();
        tree.current = made;
      })
      // No WebGL: show the text in place of the picture.
      .catch((e) => {
        console.warn("The 3D tree did not start:", e);
        if (!gone) setFailed(true);
      });
    return () => {
      gone = true;
      tree.current?.dispose();
      tree.current = null;
    };
  }, [wide, router]);

  const a = COMMITS[at];
  return (
    <div className="g-hero">
      <div data-hero-tile className="g-hero-text flex flex-col gap-6">
        {children}
      </div>
      <div ref={box} hidden={failed} className="g-tree" />
      <div className="g-hero-text">
        <ul aria-label="Commits, newest first" className="m-0 flex list-none flex-wrap gap-x-6 p-0">
          {COMMITS.map((c, i) => (
            <li key={c.hash} className="g-commit-row">
              <button
                type="button"
                aria-pressed={i === at}
                onClick={() => {
                  setPicked(true);
                  setAt(i);
                  tree.current?.go(i);
                }}
                style={{ "--lane": `var(--g-${c.lane})` } as CSSProperties}
                className="g-pick"
              >
                {c.short}
              </button>
            </li>
          ))}
        </ul>
        <div aria-live={picked ? "polite" : "off"} className={"mt-3 flex min-h-[184px] flex-col gap-2 sm:min-h-[150px]" + (failed ? "" : " lg:sr-only")}>
          <p className="g-code m-0 text-xs text-[var(--g-muted)]">
            <span style={{ color: `var(--g-${a.lane})` }}>{a.hash}</span> {a.when}
          </p>
          <h2 className="g-display m-0 text-[24px] font-medium leading-[1.1] tracking-[-0.015em]">{a.title}</h2>
          <p className="m-0 max-w-[34rem] text-[15px] leading-[1.6] text-[var(--g-ink-2)]">{a.body}</p>
        </div>
        <p className="m-0 flex min-h-11 flex-wrap items-center gap-x-5 text-[15px]">
          {a.slug ? (
            <Link href={`/projects/${a.slug}`} className="inline-flex min-h-11 items-center underline">
              Open {a.short}
            </Link>
          ) : null}
          {failed ? null : (
            <span className="hidden text-[13px] text-[var(--g-muted)] lg:[@media(hover:hover)]:inline">Scroll on the tree to move through the history.</span>
          )}
        </p>
      </div>
    </div>
  );
}
