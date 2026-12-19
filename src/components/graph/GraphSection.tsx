import type { CSSProperties, ReactNode } from "react";
import RiseText from "@/components/motion/RiseText";
import type { Lane } from "@/data/home";

/** The node on the rail. Its colour says which lane the section belongs to. */
export function Node({ lane = "main", head = false }: { lane?: Lane; head?: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-node={head ? undefined : ""}
      className={"g-node" + (head ? " g-node--head" : "")}
      style={{ "--lane": `var(--g-${lane})` } as CSSProperties}
    />
  );
}

/**
 * One section of the home page: a node on the rail at the left, the content on the right.
 * The heading rises word by word when it scrolls in (RiseText).
 */
export default function GraphSection({
  id,
  lane = "main",
  title,
  titleSize = "lg",
  aside,
  label,
  children,
}: {
  id?: string;
  lane?: Lane;
  title?: string;
  /** lg: section title (56 px); sm: small title (30 px). */
  titleSize?: "lg" | "sm";
  /** Shown at the right of the title, for example a link to all projects. */
  aside?: ReactNode;
  /** Accessible name when the section has no visible title. */
  label?: string;
  children: ReactNode;
}) {
  const headingId = id ? `${id}-h` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      aria-label={title ? undefined : label}
      className="grid scroll-mt-24 grid-cols-[var(--g-col)_minmax(0,1fr)] pb-24 pr-5 sm:pr-10 lg:pb-32 lg:pr-14"
    >
      <div className={"flex justify-center " + (titleSize === "lg" ? "pt-4 lg:pt-6" : "pt-2.5")}>
        <Node lane={lane} />
      </div>
      <div className="flex min-w-0 flex-col gap-8 lg:gap-10">
        {title ? (
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <RiseText
              as="h2"
              text={title}
              onScroll
              className={
                "g-display m-0 " +
                (titleSize === "lg"
                  ? "text-[clamp(38px,5vw,56px)] font-bold leading-[1.02] tracking-[-0.025em]"
                  : "text-[clamp(24px,2.6vw,30px)] font-medium tracking-[-0.015em]")
              }
              id={headingId}
            />
            {aside}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
