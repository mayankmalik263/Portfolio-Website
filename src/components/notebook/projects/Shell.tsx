"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { Edges, End, Menu, useClickLines, useScroll } from "../Frame";
import type { Item } from "./data";
import "./shell.css";

/** Frame of the Projects page and of each story page. */
export default function Shell({ fonts, move, children }: { fonts: string; move?: (el: HTMLDivElement, u: number) => void; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useClickLines(root);
  useScroll(root, move);
  return (
    <div ref={root} className={"nb np " + fonts}>
      <Edges />
      <div className="nb-stage">
        <Menu />
        {children}
        <End />
      </div>
    </div>
  );
}

/** Name, full text, tools and links of one project. */
export function About({ p }: { p: Item }) {
  return (
    <div className="np-about">
      <h2>{p.name}</h2>
      <p className="np-long">{p.long}</p>
      <p className="np-context">{p.context}</p>
      <p>{p.text}</p>
      <p className="np-tags">{p.tags.join(", ")}</p>
      <p className="np-links">
        <Link href={`/projects/${p.slug}`} prefetch scroll={false} className="np-main">Read the full story</Link>
        {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.name}</a>)}
      </p>
    </div>
  );
}
