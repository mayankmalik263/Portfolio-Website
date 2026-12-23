"use client";

import { memo, type CSSProperties, type ReactNode } from "react";
import { PAGES } from "./book-pages";
import { WORLDS } from "./book-scenes";

export type Turn = { at: string; to: string; phase: "rest" | "fold" | "turn" | "open"; back: boolean };

const Half = ({ slug, right }: { slug: string; right?: boolean }) => (
  <div className="g-book-half" data-right={right || undefined} style={{ background: PAGES[slug].paper }}>
    <svg viewBox="0 0 1200 640">{WORLDS[slug].ground}</svg>
  </div>
);

/** The paper pages: both halves of the open page and, during a turn, the leaf between them. */
const Paper = memo(function Paper({ at, to, turning, back }: { at: string; to: string; turning: boolean; back: boolean }) {
  const next = turning ? to : at;
  return (
    <>
      <Half slug={back ? next : at} />
      <Half slug={back ? at : next} right />
      {turning ? (
        <div className="g-book-leaf" data-back={back || undefined}>
          <Half slug={at} right={!back} />
          <Half slug={to} right={back} />
        </div>
      ) : null}
    </>
  );
});

/** Three divs for each piece: the mouse moves the first, folding moves the second, its own motion moves the third. */
const Pieces = memo(function Pieces({ slug }: { slug: string }): ReactNode {
  return WORLDS[slug].pieces.map((p, i) => (
    <div key={i} className="g-book-layer" data-depth={p.depth}>
      <div className="g-book-fold" style={{ transformOrigin: `50% ${(p.base / 640) * 100}%`, "--i": i } as CSSProperties}>
        <div className={p.move ? `g-book-move g-book-${p.move}` : undefined}>
          <svg viewBox="0 0 1200 640">{p.art}</svg>
        </div>
      </div>
    </div>
  ));
});

export default function BookPicture({ at, to, phase, back }: Turn) {
  // The next world is already there during a turn, but not visible: its pictures load before it stands up.
  const slugs = phase === "fold" ? [at, to] : phase === "turn" ? [to] : [at];
  return (
    <>
      <Paper at={at} to={to} turning={phase === "turn"} back={back} />
      <div className="g-book-crease" />
      {slugs.map((slug) => (
        <div key={slug} style={{ visibility: slug === at ? undefined : "hidden" }}>
          <Pieces slug={slug} />
        </div>
      ))}
    </>
  );
}
