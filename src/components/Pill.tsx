import type { ReactNode } from "react";

/**
 * The source's button: a dark chip, a small round dot, mono caps (12px, 40px high, 4px radius).
 * Hover, measured with reanimate: the label drops out downward and a copy drops in from above
 * about 30 ms later (expo out, 0.6 s); the chip shrinks to 96 %; the dot splits into three dots that make one wave.
 * The CSS for this lives in globals.css (.pill).
 */
export default function Pill({
  href,
  children,
  light = false,
  external = false,
  intro,
  asSpan = false,
  contact = false,
}: {
  href?: string;
  children: string;
  light?: boolean;
  external?: boolean;
  intro?: string;
  /** Render as a plain span (for a pill inside a bigger link). */
  asSpan?: boolean;
  /** Open the contact panel on click (the href stays as the fallback). */
  contact?: boolean;
}) {
  const Tag = asSpan ? "span" : "a";
  return (
    <Tag
      {...(asSpan ? {} : { href })}
      data-intro={intro}
      {...(contact ? { "data-contact": "" } : {})}
      {...(external && !asSpan ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={"pill group relative inline-flex h-10 items-center rounded font-mono text-xs uppercase " + "text-paper"}
    >
      <span aria-hidden="true" className={"pill-bg absolute inset-0 rounded " + (light ? "bg-ink" : "bg-chip")} />
      <span className="relative flex items-center gap-3 px-4">
        <span aria-hidden="true" className="relative block size-1.5">
          <span className="pill-dot absolute inset-0 rounded-full bg-paper" />
          <span className="pill-dd pill-dd-1" />
          <span className="pill-dd pill-dd-2" />
          <span className="pill-dd pill-dd-3" />
        </span>
        <span className="pill-labels relative block overflow-hidden">
          <span className="pill-label block">{children as ReactNode}</span>
          <span aria-hidden="true" className="pill-label-copy absolute inset-0 block">
            {children as ReactNode}
          </span>
        </span>
      </span>
    </Tag>
  );
}
