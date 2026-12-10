import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

/** An endless row that scrolls sideways. Pauses on hover; still with reduced motion. */
export default function Marquee({
  items,
  className,
  duration = 40,
  separator = "✦",
  label,
}: {
  items: ReactNode[];
  className?: string;
  duration?: number;
  separator?: ReactNode;
  label?: string;
}) {
  const row = (copy: number) =>
    items.map((item, i) => (
      <span
        key={`${copy}-${i}`}
        aria-hidden={copy === 1 ? true : undefined}
        className="flex shrink-0 items-center gap-6 pr-6"
      >
        {item}
        <span className="text-sodium" aria-hidden="true">
          {separator}
        </span>
      </span>
    ));

  return (
    <div
      className={cn("group flex overflow-hidden", className)}
      role={label ? "region" : undefined}
      aria-label={label}
    >
      <div
        className="animate-marquee flex w-max shrink-0 group-hover:[animation-play-state:paused]"
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
