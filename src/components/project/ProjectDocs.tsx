import type { CSSProperties } from "react";
import GraphSection from "@/components/graph/GraphSection";
import type { DocTable, ProjectDoc } from "@/data/project-docs";

/** Width of one graph lane in viewBox units; the CSS width comes from --lane-w. */
const W = 28;
const x = (i: number) => i * W + W / 2;

/** The steps as a commit graph: one lane for each actor, and a line that changes lane at each handover. */
function Flow({ lanes, steps }: Pick<ProjectDoc, "lanes" | "steps">) {
  const at = (id: string) => lanes.findIndex((l) => l.id === id);
  const width = lanes.length * W;

  return (
    <div data-tile className="g-tile overflow-hidden [--lane-w:18px] sm:[--lane-w:28px]">
      <ul aria-label="Who does each step" className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 border-b border-[var(--g-line)] px-5 py-4 sm:px-8">
        {lanes.map((l) => (
          <li key={l.id} className="flex items-center gap-2 text-sm text-[var(--g-ink-2)]">
            <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: `var(--g-${l.color})` }} />
            {l.label}
          </li>
        ))}
      </ul>
      <ol className="m-0 list-none px-5 py-3 sm:px-8 sm:py-5">
        {steps.map((s, i) => {
          const a = at(s.lane);
          const lane = lanes[a];
          const next = steps[i + 1];
          const b = next ? at(next.lane) : a;
          return (
            <li key={s.name} className="grid grid-cols-[calc(var(--lane-w)*3)_minmax(0,1fr)] gap-x-4 sm:gap-x-6">
              <span aria-hidden="true" className="relative block">
                {next ? (
                  <svg
                    className="absolute left-0 top-[26px] h-full w-full overflow-visible"
                    viewBox={`0 0 ${width} 100`}
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <path
                      d={`M${x(a)} 0C${x(a)} 60 ${x(b)} 40 ${x(b)} 100`}
                      stroke={`var(--g-${lanes[b].color})`}
                      strokeWidth="2"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                ) : null}
                <span
                  className="absolute top-[26px] z-[1] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[var(--g-ground-2)]"
                  style={{ left: `calc(var(--lane-w) * ${a + 0.5})`, background: `var(--g-${lane.color})`, boxShadow: `0 0 0 2px var(--g-${lane.color})` } as CSSProperties}
                />
              </span>
              <div className="grid gap-x-6 gap-y-1 py-3 lg:grid-cols-[220px_minmax(0,1fr)_140px] lg:items-baseline">
                <strong className="g-display text-[18px] font-medium leading-[1.55] tracking-[-0.01em]">
                  <span className="sr-only">{lane.label}: </span>
                  {s.name}
                </strong>
                <span className="text-pretty text-[15px] leading-[1.55] text-[var(--g-ink-2)]">{s.detail}</span>
                {s.tool ? <code className="g-code text-xs text-[var(--g-muted)] lg:text-right">{s.tool}</code> : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** A two-column table. On phones each row stacks: the name, then its text. */
function Table({ table, wide = false }: { table: DocTable; wide?: boolean }) {
  return (
    <div data-tile className="g-tile px-5 py-3 sm:px-8 sm:py-5">
      <table role="table" className="w-full border-collapse text-left">
        <caption className={wide ? "sr-only" : "g-display py-3 text-left text-[22px] font-medium tracking-[-0.015em]"}>{table.title}</caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row" className="border-b border-[var(--g-line-2)] text-[13px] text-[var(--g-muted)]">
            {table.head.map((h, i) => (
              <th key={h} role="columnheader" scope="col" className={"py-3 font-normal " + (i === 0 ? (wide ? "w-[30%] pr-6" : "w-[38%] pr-6") : "")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {table.rows.map(([name, ...cells]) => (
            <tr key={name} role="row" className="border-b border-[var(--g-line)] align-baseline last:border-b-0 max-sm:block max-sm:py-3.5">
              <th role="rowheader" scope="row" className="pr-6 text-base font-medium max-sm:block sm:py-3.5">
                {name}
              </th>
              {cells.map((c) => (
                <td key={c} role="cell" className="text-pretty text-[15px] leading-[1.55] text-[var(--g-ink-2)] max-sm:block max-sm:pt-0.5 sm:py-3.5">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Diagram and tables of a project, as real text in the site look. */
export default function ProjectDocs({ doc }: { doc: ProjectDoc }) {
  return (
    <>
      <GraphSection id="how" lane="work" title="How it works" titleSize="sm">
        <Flow lanes={doc.lanes} steps={doc.steps} />
      </GraphSection>
      <GraphSection id="features" lane="build" title={doc.features.title} titleSize="sm">
        <Table table={doc.features} wide />
      </GraphSection>
      <GraphSection id="inside" lane="lead" title="Under the hood" titleSize="sm">
        <div className="grid items-start gap-3 lg:grid-cols-2 lg:gap-4">
          {doc.more.map((t) => (
            <Table key={t.title} table={t} />
          ))}
        </div>
      </GraphSection>
    </>
  );
}
