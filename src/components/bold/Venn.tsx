/** Three overlapping rings: the work sits where agents, products and leadership meet. */
export default function Venn() {
  const ring = "absolute aspect-square w-1/2 rounded-full border border-[#4A4944]";
  const label = "absolute font-mono text-xs leading-snug text-bone sm:text-sm";

  return (
    <section aria-labelledby="venn" className="shell flex flex-col items-center gap-10 pb-28 sm:pb-36">
      <h2
        id="venn"
        className="text-center font-display text-[clamp(2.75rem,7vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-[0.005em]"
      >
        I work where
        <br />
        these three meet
      </h2>
      <div className="relative aspect-[4/3] w-full max-w-[560px]" role="img" aria-label="Three overlapping circles: AI agents, full-stack products and leading teams. A yellow dot marks where all three meet.">
        <span aria-hidden="true" className={`${ring} left-1/4 top-0`} />
        <span aria-hidden="true" className={`${ring} left-[7.14%] top-1/3`} />
        <span aria-hidden="true" className={`${ring} left-[42.86%] top-1/3`} />
        <span aria-hidden="true" className={`${label} left-1/2 top-[15%] -translate-x-1/2`}>
          AI agents
        </span>
        <span aria-hidden="true" className={`${label} left-[14%] top-[70%]`}>
          Full-stack
          <br />
          products
        </span>
        <span aria-hidden="true" className={`${label} right-[16%] top-[70%] text-right`}>
          Leading
          <br />
          teams
        </span>
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[55.5%] size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sodium sm:size-8"
        />
      </div>
    </section>
  );
}
