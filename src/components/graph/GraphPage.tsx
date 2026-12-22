import type { ReactNode } from "react";
import RiseText from "@/components/motion/RiseText";
import GraphMotion from "./GraphMotion";
import { Node } from "./GraphSection";

/**
 * Frame of an inner page, in the home page look: the rail at the left, a head node,
 * a title tile with a git command line, an optional side tile, then the page's GraphSections.
 */
export default function GraphPage({
  cmd,
  title,
  note,
  aside,
  children,
}: {
  /** Shown as "$ <cmd>" above the title. */
  cmd: string;
  title: string;
  note?: string;
  /** Side tile at the right of the title tile (desktop) or under it (phone). */
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <GraphMotion>
      <div className="relative">
        <div aria-hidden="true" className="g-rail">
          <span className="g-rail-fill" />
        </div>
        <section
          aria-labelledby="page-h"
          className="grid grid-cols-[var(--g-col)_minmax(0,1fr)] pb-16 pr-5 pt-4 sm:pr-10 lg:pb-24 lg:pr-14 lg:pt-8"
        >
          <div className="flex justify-center pt-10 lg:pt-12">
            <Node head />
          </div>
          <div className="grid min-w-0 grid-cols-12 gap-3 lg:gap-4">
            <div data-hero-tile className={"g-tile col-span-12 flex flex-col gap-6 p-6 sm:p-10 " + (aside ? "lg:col-span-8" : "")}>
              <code className="g-code break-all text-[13px] text-[var(--g-muted)]">$ {cmd}</code>
              <RiseText
                as="h1"
                id="page-h"
                text={title}
                delay={0.2}
                className="g-display m-0 max-w-[18ch] text-[clamp(40px,5.6vw,76px)] font-bold leading-[0.98] tracking-[-0.03em] [text-wrap:balance]"
              />
              {note ? (
                <p className="m-0 max-w-[36rem] text-[clamp(18px,1.6vw,21px)] leading-[1.45] text-[var(--g-ink-2)]">{note}</p>
              ) : null}
            </div>
            {aside ? (
              <div data-hero-tile className="g-tile col-span-12 flex flex-col overflow-hidden lg:col-span-4">
                {aside}
              </div>
            ) : null}
          </div>
        </section>
        {children}
      </div>
    </GraphMotion>
  );
}
