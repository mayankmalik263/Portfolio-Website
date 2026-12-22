import Image from "next/image";
import Link from "next/link";
import GraphSection from "@/components/graph/GraphSection";
import { RECOGNITION, ROLES, SERVICES, TEAMS } from "@/data/about";

/** Three things I build, each a tile with a picture of real work. */
export function AboutServices() {
  return (
    <GraphSection
      id="services"
      lane="build"
      title="I can help you with"
      aside={
        <Link href="/projects" className="text-[15px] underline">
          See the projects
        </Link>
      }
    >
      <ul className="m-0 grid list-none grid-cols-12 gap-3 p-0 lg:gap-4">
        {SERVICES.map((s) => (
          <li key={s.text} data-tile className="g-tile col-span-12 flex flex-col overflow-hidden md:col-span-4">
            <span className="g-shot relative block h-[180px] overflow-hidden border-b border-[var(--g-line)] bg-[var(--g-ground-3)]">
              <Image src={s.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover object-top" />
            </span>
            <div className="flex flex-col gap-3 p-6">
              <h3 className="g-display m-0 text-[clamp(24px,2.2vw,30px)] font-bold leading-[1.05] tracking-[-0.02em]">
                {s.title.join(" ")}
              </h3>
              <p className="m-0 text-[15px] leading-[1.55] text-[var(--g-ink-2)]">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </GraphSection>
  );
}

/** Teams and communities, as one tile of logos and names. */
export function AboutTeams() {
  return (
    <GraphSection id="teams" title="Teams and communities" titleSize="sm">
      <div data-tile className="g-tile p-4 sm:p-6">
        <ul className="g-dim m-0 grid list-none grid-cols-1 gap-x-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {TEAMS.map((t) => (
            <li key={t.name} className="flex items-center gap-3 py-2.5">
              <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-[var(--g-ink)]">
                <Image src={t.logo} alt="" fill sizes="32px" className="object-cover" />
              </span>
              <span className="text-[16px]">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </GraphSection>
  );
}

/** Recognition, as a ruled list: what, then where. */
export function AboutRecognition() {
  return (
    <GraphSection id="recognition" lane="work" title="Recognition">
      <div data-tile className="g-tile px-6 sm:px-10">
        <ul className="g-dim m-0 list-none p-0">
          {RECOGNITION.map(([what, where]) => (
            <li key={what} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-[var(--g-line)] py-6 last:border-b-0">
              <strong className="g-display text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.01em]">{what}</strong>
              <span className="text-[15px] text-[var(--g-muted)]">{where}</span>
            </li>
          ))}
        </ul>
      </div>
    </GraphSection>
  );
}

/** Roles, each a tile: one number, then the role and the team. */
export function AboutRoles() {
  return (
    <GraphSection id="roles" lane="lead" title="Teams that counted on me">
      <ul className="m-0 grid list-none grid-cols-12 gap-3 p-0 lg:gap-4">
        {ROLES.map((r) => (
          <li key={r.text} data-tile className="g-tile col-span-12 flex flex-col gap-6 p-6 sm:p-8 md:col-span-6">
            <p className="m-0 flex flex-col gap-2 text-[17px] text-[var(--g-ink-2)]">
              <span className="g-display text-[clamp(56px,6vw,80px)] font-bold leading-none tracking-[-0.03em] text-[var(--g-ink)]">{r.stat}</span>
              {r.text}
            </p>
            <div className="mt-auto flex items-center gap-3">
              <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-[var(--g-ink)]">
                <Image src={r.logo} alt="" fill sizes="36px" className="object-cover" />
              </span>
              <p className="m-0 text-[15px] leading-[1.4]">
                {r.role}
                <br />
                <span className="text-[var(--g-muted)]">{r.org}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </GraphSection>
  );
}
