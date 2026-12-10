const LINES = ["I build AI agents", "and the products", "around them"];

/**
 * Home hero: three lines of condensed type rise out of their own masks, once.
 * Plain CSS (see .bold-rise in globals.css), so the text shows before JavaScript loads.
 */
export default function BoldHero({
  description,
  status,
}: {
  description: string;
  status: string;
}) {
  return (
    <section className="shell flex flex-col items-center gap-8 pb-20 pt-24 text-center sm:pb-28 sm:pt-36">
      <h1 className="font-display text-[clamp(3.25rem,11vw,7rem)] font-extrabold uppercase leading-[0.92] tracking-[0.005em] [text-wrap:balance]">
        {LINES.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[0.04em]">
            <span className="bold-rise block" style={{ animationDelay: `${100 + i * 80}ms` }}>
              {line}
            </span>
          </span>
        ))}
      </h1>
      <div className="bold-fade flex max-w-xl flex-col items-center gap-5">
        <p className="font-mono text-sm leading-relaxed text-[#A8A59E]">{description}</p>
        <p className="flex items-center gap-2.5 font-mono text-xs text-bone">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-sodium" />
          {status}
        </p>
      </div>
    </section>
  );
}
