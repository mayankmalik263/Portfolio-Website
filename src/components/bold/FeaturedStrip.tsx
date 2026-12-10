import Image from "next/image";
import Link from "next/link";

export type StripItem = {
  slug: string;
  name: string;
  label: string;
  src: string;
  alt: string;
};

/** A row of project screenshots. Grey at rest; colour comes back on hover or focus. */
export default function FeaturedStrip({ items }: { items: StripItem[] }) {
  return (
    <section aria-labelledby="featured-work" className="shell flex flex-col gap-5 pb-28 sm:pb-36">
      <h2 id="featured-work" className="text-center font-mono text-xs text-hud">
        Featured work
      </h2>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item) => (
          <li key={item.src}>
            <Link
              href={`/projects/${item.slug}`}
              className="group flex flex-col gap-2.5 transition-transform duration-150 active:scale-[0.98] motion-reduce:active:scale-100"
            >
              <span className="relative block aspect-[16/10] overflow-hidden border border-[#222] bg-panel">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 190px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover object-top grayscale-[0.6] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-bone">{item.name}</span>
                <span className="font-mono text-[11px] text-hud">{item.label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
