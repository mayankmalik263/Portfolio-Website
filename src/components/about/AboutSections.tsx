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
    <GraphSection id="teams" title="Teams and communities I worked with" titleSize="sm">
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

/** Recognition, as a ruled list: what, with whom, the result. */
export function AboutRecognition() {
  return (
    <GraphSection id="recognition" lane="work" title="Recognition">
      <div data-tile className="g-tile px-6 sm:px-10">
        <ol className="g-dim m-0 list-none p-0">
          {RECOGNITION.map((row) => (
            <li
              key={row.name}
              className="grid gap-3 border-b border-[var(--g-line)] py-6 last:border-b-0 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8"
            >
              <strong className="g-display text-[19px] font-medium tracking-[-0.01em]">{row.name}</strong>
              <dl className="m-0 flex flex-col gap-2">
                {row.items.map(([withWho, result]) => (
                  <div key={withWho + result} className="grid gap-1 sm:grid-cols-2 sm:gap-6">
                    <dt className="text-[15px] text-[var(--g-muted)]">{withWho}</dt>
                    <dd className="m-0 text-[15px]">{result}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </GraphSection>
  );
}

/** Roles, each a tile: what I did, then the role and the team. */
export function AboutRoles() {
  return (
    <GraphSection id="roles" lane="lead" title="Teams that counted on me">
      <ul className="m-0 grid list-none grid-cols-12 gap-3 p-0 lg:gap-4">
        {ROLES.map((r) => (
          <li key={r.text} data-tile className="g-tile col-span-12 flex flex-col gap-6 p-6 sm:p-8 md:col-span-6">
            <p className="m-0 text-pretty text-[clamp(17px,1.4vw,19px)] leading-[1.5]">{r.text}</p>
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
