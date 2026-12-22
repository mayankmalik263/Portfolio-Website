"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type CSSProperties } from "react";
import MediaViewer, { type Shot } from "./MediaViewer";

/** Rows of two. An odd number ends with a row of three. */
function toRows<T>(items: T[]) {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; ) {
    const take = items.length - i === 3 ? 3 : 2;
    rows.push(items.slice(i, i + take));
    i += take;
  }
  return rows;
}

/**
 * Project pictures in their own shape, with round corners and a short name below.
 * In a row, each picture takes width by its shape, so all pictures of the row have the same height.
 * A click opens the full-screen viewer.
 */
export default function ProjectShots({ shots }: { shots: (Shot & { ratio: number })[] }) {
  const [view, setView] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => {
    setView(null);
    opener.current?.focus();
  }, []);

  return (
    <>
      <div className="flex flex-col gap-10 lg:gap-14">
        {toRows(shots.map((shot, i) => ({ ...shot, i }))).map((row) => (
          <ul key={row[0].src} className="m-0 flex list-none flex-col gap-10 p-0 sm:flex-row sm:gap-6 lg:gap-8">
            {row.map(({ src, label, ratio, i }) => (
              <li
                key={src}
                data-tile
                style={{ "--r": ratio } as CSSProperties}
                className={"min-w-0 sm:flex-[var(--r)_1_0%]" + (ratio < 1 ? " max-sm:w-3/5" : "")}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setView(i);
                  }}
                  data-cursor="View"
                  aria-label={`Open picture: ${label}`}
                  className="block w-full rounded-[2px] text-left"
                >
                  <span
                    className="g-shot relative block overflow-hidden rounded-[2px]"
                    style={{ aspectRatio: ratio }}
                  >
                    <Image src={src} alt="" fill priority={i === 0} sizes="(min-width: 640px) 48vw, 88vw" className="object-cover" />
                  </span>
                  <span className="block pt-3 text-[15px] text-[var(--g-ink-2)]">{label}</span>
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <MediaViewer index={view} shots={shots} onClose={close} onIndex={setView} />
    </>
  );
}
