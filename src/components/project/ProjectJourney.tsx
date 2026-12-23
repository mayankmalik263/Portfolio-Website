import Image from "next/image";
import GraphSection from "@/components/graph/GraphSection";
import type { Stage } from "@/data/project-docs";

/** The stages of a project as a small bento: a stage with a picture is wide, a stage without one is narrow. */
export default function ProjectJourney({ stages }: { stages: Stage[] }) {
  return (
    <GraphSection id="journey" lane="work" title="How it grew" titleSize="sm">
      <ol className="m-0 grid list-none gap-3 p-0 lg:grid-cols-5 lg:gap-4">
        {stages.map((s, i) => {
          const last = i === stages.length - 1;
          return (
            <li
              key={s.name}
              data-tile
              className={
                "g-tile flex flex-col overflow-hidden " +
                (last ? "lg:col-span-5 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : s.image ? "lg:col-span-3" : "lg:col-span-2")
              }
            >
              <div className={"flex flex-col gap-3 p-6 sm:p-8 " + (s.image ? "" : "h-full")}>
                <span className="text-sm text-[var(--g-muted)]">{s.when}</span>
                <h3 className="g-display m-0 text-[26px] font-medium leading-[1.15] tracking-[-0.015em]">{s.name}</h3>
                <p className="m-0 text-pretty text-base text-[var(--g-ink-2)]">{s.text}</p>
                <ul className={"m-0 flex list-none flex-wrap gap-1.5 p-0 pt-2 " + (s.image ? "" : "mt-auto")}>
                  {s.points.map((p) => (
                    <li key={p} className="rounded-full bg-[var(--g-ground-3)] px-3 py-1 text-sm">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              {s.image ? (
                <span className={"relative mt-auto block aspect-[16/10] " + (last ? "" : "lg:aspect-[16/8]")}>
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 50vw, 88vw" className="object-cover object-top" />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </GraphSection>
  );
}
