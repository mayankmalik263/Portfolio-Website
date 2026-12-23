// The full story of one project, on one sheet of paper. The pop-up and the story page both use it.
import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";
import type { DocTable, ProjectDoc } from "@/data/project-docs";
import { BUILDINGS, tree, Walker } from "./buildings";
import type { StoryData } from "./data";
import Pictures from "./Pictures";
import "./story.css";

const LANE = 40;
const mid = (i: number) => i * LANE + LANE / 2;

/** One part of the story: a title in handwriting, then the content. */
const Part = ({ title, children }: { title: string; children: ReactNode }) => <section className="ns-part"><h2>{title}</h2>{children}</section>;

/** The steps of the project as stops on a road. The road has one side for each of the three who do the work. */
function Steps({ lanes, steps }: Pick<ProjectDoc, "lanes" | "steps">) {
  const at = (id: string) => lanes.findIndex((l) => l.id === id);
  return (
    <>
      <ul className="ns-who" aria-label="Who does each step">{lanes.map((l, i) => <li key={l.id} className={`ns-l${i}`}><i aria-hidden="true" />{l.label}</li>)}</ul>
      <ol className="ns-steps">
        {steps.map((s, i) => {
          const a = at(s.lane);
          const b = steps[i + 1] ? at(steps[i + 1].lane) : a;
          return (
            <li key={s.name} className={`ns-l${a}`}>
              <span className="ns-lane" aria-hidden="true">
                {steps[i + 1] && <svg viewBox={`0 0 ${LANE * 3} 100`} preserveAspectRatio="none"><path d={`M${mid(a)} 0C${mid(a)} 60 ${mid(b)} 40 ${mid(b)} 100`} vectorEffect="non-scaling-stroke" /></svg>}
                <i style={{ left: `${((a + 0.5) / 3) * 100}%` }} />
              </span>
              <div><h3><span className="ns-only-read">{lanes[a].label}: </span>{s.name}</h3><p>{s.detail}</p>{s.tool && <code>{s.tool}</code>}</div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

/** On phones each row is one block: the name, then its text. */
function Table({ table, title }: { table: DocTable; title?: boolean }) {
  return (
    <table role="table" className={title ? "is-small" : undefined}>
      <caption className={title ? undefined : "ns-only-read"}>{table.title}</caption>
      <thead role="rowgroup"><tr role="row">{table.head.map((h) => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr></thead>
      <tbody role="rowgroup">{table.rows.map(([name, ...cells]) => <tr key={name} role="row"><th role="rowheader" scope="row">{name}</th>{cells.map((c) => <td key={c} role="cell">{c}</td>)}</tr>)}</tbody>
    </table>
  );
}

export default function Story({ p, popup }: { p: StoryData; popup?: boolean }) {
  const next = <><span>Next stop</span><b>{p.next.name}</b><svg aria-hidden="true" viewBox="0 0 160 142" className="nb-ink">{BUILDINGS[p.next.slug]}</svg></>;
  return (
    <article className="ns-sheet" aria-labelledby="story">
      <div className="ns-top">
        <div>
          <h1 id="story">{p.name}</h1>
          <p className="ns-long">{p.long}</p>
          <p className="ns-context">{p.context}</p>
          <p className="ns-lead">{p.text}</p>
          {p.links.length > 0 && <p className="ns-links">{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{{ Website: "See it live", Source: "See the code" }[l.name] ?? l.name}</a>)}</p>}
          <p className="ns-tags"><b>Built with</b> {p.tags.join(", ")}</p>
        </div>
        <svg aria-hidden="true" viewBox="-40 -14 240 178" className="nb-ink ns-house"><path d="M-36 141C40 137 120 144 196 140M-20 156H20M50 158H96M128 155H170" />{tree(-20, 138, 0.8)}{tree(184, 138, 1)}{BUILDINGS[p.slug]}</svg>
      </div>

      {p.film && (
        <Part title="Watch the demo">
          <figure className="ns-film">
            <video controls muted loop playsInline preload="metadata" poster={p.film.poster} aria-label={p.film.alt}><source src={p.film.src} type="video/mp4" /></video>
            {p.film.label && <figcaption>{p.film.label}</figcaption>}
          </figure>
        </Part>
      )}
      {p.details.length > 0 && <Part title="The story"><div className="ns-text">{p.details.map((t) => <p key={t}>{t}</p>)}</div></Part>}
      {p.journey && (
        <Part title="How it grew">
          <ol className="ns-grew">
            {p.journey.map((s) => (
              <li key={s.name} className={s.image ? "has-image" : undefined}>
                <div><span>{s.when}</span><h3>{s.name}</h3><p>{s.text}</p><ul>{s.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
                {s.image && <Image src={s.image.src} alt={s.image.alt} width={1600} height={1000} sizes="(max-width: 899px) 90vw, 40vw" />}
              </li>
            ))}
          </ol>
        </Part>
      )}
      <Part title="Pictures"><Pictures shots={p.pictures} /></Part>
      {p.doc && (
        <>
          <Part title="How it works"><Steps lanes={p.doc.lanes} steps={p.doc.steps} /></Part>
          <Part title={p.doc.features.title}><Table table={p.doc.features} /></Part>
          <Part title="Under the hood"><div className="ns-more">{p.doc.more.map((t) => <Table key={t.title} table={t} title />)}</div></Part>
        </>
      )}
      <div className="ns-next">
        <svg aria-hidden="true" viewBox="-30 -100 60 104" className="nb-ink"><Walker /></svg>
        {/* In the pop-up, one step back always closes it. On a story page, a normal link opens the next page. */}
        {popup ? <Link href={`/projects/${p.next.slug}`} prefetch replace scroll={false}>{next}</Link> : <a href={`/projects/${p.next.slug}`}>{next}</a>}
      </div>
    </article>
  );
}
