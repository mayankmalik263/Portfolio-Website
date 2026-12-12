import { Experience } from "@/lib/schemas";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/Avatar";
import { Badge } from "./ui/Badge";
import Icon from "./Icon";
import { calculateDuration } from "@/lib/utils";

// calculateDuration starts with a " · " separator; keep only the length.
const duration = (start: string, end?: string | null) =>
  calculateDuration(start, end).replace(/^[\s·]+/, "");

interface Props {
  experience: Experience;
}

export default function TimelineItem({ experience }: Props) {
  const { name, href, logo, positions } = experience;

  return (
    <li className="group/item relative grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-line py-7 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-6">
      {/* A rail runs down from the logo; it brightens while the row is hovered. */}
      <span
        aria-hidden="true"
        className="tl-rail absolute bottom-0 left-6 top-[5.25rem] w-px origin-top bg-line transition-colors duration-300 group-hover/item:bg-paper/60 sm:left-7 sm:top-[5.75rem]"
      />
      <Link
        href={href}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="relative size-12 rounded border border-line bg-white p-1 transition-colors duration-200 hover:border-paper/50 sm:size-14"
      >
        <Avatar className="size-full rounded-none">
          <AvatarImage
            src={logo}
            alt=""
            loading="lazy"
            decoding="async"
            className="object-contain"
          />
          <AvatarFallback className="rounded-none bg-white text-graphite">
            {name[0]}
          </AvatarFallback>
        </Avatar>
      </Link>

      <div className="flex min-w-0 flex-col gap-4">
        <Link
          href={href}
          target="_blank"
          rel="noreferrer"
          className="w-fit transition-colors duration-200 hover:text-paper/60"
        >
          <h2 className="font-display text-lg font-extrabold uppercase leading-tight tracking-[0.005em] sm:text-xl">
            {name}
          </h2>
        </Link>
        <div className="flex flex-col gap-5">
          {positions.map((position) => (
            <div key={`${position.title}-${position.start}`} className="flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-medium leading-snug text-bone">{position.title}</p>
                <time className="hud whitespace-nowrap tabular-nums">
                  {position.start} – {position.end ?? "Present"}
                  {duration(position.start, position.end) && (
                    <span className="text-hud"> / {duration(position.start, position.end)}</span>
                  )}
                </time>
              </div>
              {position.description && (
                <ul className="flex flex-col gap-1.5">
                  {position.description.map((desc, i) => {
                    // A short "Label: " prefix becomes a bold lead-in.
                    const [, label, rest] = desc.match(/^([^:()]{3,40}): ([\s\S]*)$/) ?? [];
                    return (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-bone/75">
                        <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-hud" />
                        <span>
                          {label ? (
                            <>
                              <strong className="font-semibold text-bone">{label}:</strong> {rest}
                            </>
                          ) : (
                            desc
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
              {position.links && position.links.length > 0 && (
                <div className="mt-1 flex flex-row flex-wrap items-start gap-2">
                  {position.links.map((link) => (
                    <Link href={link.href} key={link.href}>
                      <Badge title={link.name} className="flex gap-2 py-1">
                        <Icon name={link.icon} aria-hidden="true" className="size-3" />
                        {link.name}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </li>
  );
}
