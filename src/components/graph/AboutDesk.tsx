"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type FocusEvent,
  type ReactNode,
} from "react";
import { STATEMENT } from "@/data/home";

/** The drawing is large, so it loads on its own after the page. */
const DeskPicture = dynamic(() => import("./DeskPicture"), { ssr: false });

const TOOLS: Record<string, string> = {
  Claude: "#f0a35e",
  MCP: "#ee7f93",
  LangGraph: "#c9a6ff",
  FastAPI: "#8fd0e6",
  "Next.js": "#e9b64f",
  Supabase: "#9cc28d",
};
const WORDS = STATEMENT.split(
  new RegExp(`((?:${Object.keys(TOOLS).join("|").replace(".", "\\.")})[,.]?)`),
);

type Item = { name: string; say: string };

/**
 * The statement, the GitHub figures (children) and the desk.
 * At rest nothing moves. Under the mouse the lamp gets brighter, near layers move more than far layers,
 * and the line below the picture tells what the object is. A tool in the statement lifts its book.
 */
export default function AboutDesk({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const slide = useRef<HTMLDivElement>(null);
  const lit = useRef<Element | null>(null);
  const [item, setItem] = useState<Item | null>(null);

  const show = useCallback((el: Element | null | undefined) => {
    const next = el ?? null;
    if (next === lit.current) return;
    lit.current?.classList.remove("on");
    next?.classList.add("on");
    lit.current = next;
    const d = (next as SVGElement | null)?.dataset;
    setItem(d?.name ? { name: d.name, say: d.say ?? "" } : null);
  }, []);
  const book = (tool: string) =>
    show(root.current?.querySelector(`[data-tool="${tool}"] .g-desk-obj`));
  const at = (e: PointerEvent | FocusEvent) =>
    show(
      (e.target as Element).closest(".g-desk-obj") ??
        (e.target as Element).querySelector?.(":scope > .g-desk-obj"),
    );

  // On a phone the picture is wider than the screen: start at the middle, with the person.
  useEffect(() => {
    const s = slide.current!;
    s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2;
  }, []);

  return (
    <div ref={root} className="g-desk">
      <div className="g-desk-text">
        <h2 className="g-display m-0 text-[clamp(26px,3.1vw,42px)] font-medium leading-[1.2] tracking-[-0.02em]">
          {WORDS.map((w, i) => {
            const tool = w.replace(/[,.]$/, "");
            if (!TOOLS[tool]) return w;
            return (
              <span key={i} className="whitespace-nowrap">
                <button
                  type="button"
                  className="g-desk-word"
                  data-on={item?.name === tool || undefined}
                  style={{ "--c": TOOLS[tool] } as React.CSSProperties}
                  onPointerEnter={() => book(tool)}
                  onPointerLeave={() => show(null)}
                  onFocus={() => book(tool)}
                  onBlur={() => show(null)}
                  onClick={() => book(tool)}
                >
                  {tool}
                </button>
                {w.slice(tool.length)}
              </span>
            );
          })}
        </h2>
        {children}
      </div>
      <div ref={slide} className="g-desk-slide">
        <div
          className="g-desk-pic"
          onPointerOver={at}
          onPointerDown={at}
          onPointerLeave={(e) => e.pointerType === "mouse" && show(null)}
          onFocus={at}
          onBlur={() => show(null)}
        >
          <DeskPicture />
        </div>
      </div>
      <p className="g-desk-say" aria-live="polite">
        {item ? (
          <>
            <b>{item.name}</b> {item.say}
          </>
        ) : (
          <>
            <span className="md:hidden">
              Slide the picture and tap an object. A project opens its page.
            </span>
            <span className="hidden md:inline">
              These objects come from my life and my work. Point at one to read
              about it. Click a project to open it.
            </span>
          </>
        )}
      </p>
    </div>
  );
}
