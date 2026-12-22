import Link from "next/link";

/**
 * Button of the source: a round dot and a mono label (the CSS is .pill in about.css).
 * Hover: the label drops out, a copy drops in from above; the dot splits into three dots that make one wave.
 */
export default function Pill({ href, children, chip = false }: { href: string; children: string; chip?: boolean }) {
  return (
    <Link href={href} className="pill relative inline-flex h-12 items-center font-mono text-[13px] uppercase !no-underline">
      {chip ? <span aria-hidden="true" className="pill-bg absolute inset-0 rounded bg-chip" /> : null}
      <span className={"relative flex items-center gap-4 " + (chip ? "px-5" : "")}>
        <span aria-hidden="true" className="relative block size-2">
          <span className="pill-dot absolute inset-0 rounded-full bg-paper" />
          <span className="pill-dd pill-dd-1" />
          <span className="pill-dd pill-dd-2" />
          <span className="pill-dd pill-dd-3" />
        </span>
        <span className="relative block overflow-hidden">
          <span className="pill-label block">{children}</span>
          <span aria-hidden="true" className="pill-label-copy absolute inset-0 block">
            {children}
          </span>
        </span>
      </span>
    </Link>
  );
}
