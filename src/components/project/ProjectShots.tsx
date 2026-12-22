"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import MediaViewer, { type Shot } from "./MediaViewer";

/** Column span of picture `i` of `n`: four or more pictures open with one full-width picture. */
function span(i: number, n: number) {
  if (n > 3 && i === 0) return "sm:col-span-12";
  const rest = n > 3 ? n - 1 : n;
  const k = n > 3 ? i - 1 : i;
  // The first row takes two pictures when the rest does not divide by three.
  const twos = rest % 3 === 0 ? 0 : rest % 3 === 2 ? 2 : 4;
  return k < twos ? "sm:col-span-6" : "sm:col-span-4";
}

/** Project pictures as tiles. A click opens the full-screen viewer. */
export default function ProjectShots({ shots }: { shots: Shot[] }) {
  const [view, setView] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => {
    setView(null);
    opener.current?.focus();
  }, []);

  return (
    <>
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-12 lg:gap-4">
        {shots.map((shot, i) => (
          <li key={shot.src} data-tile className={"g-tile overflow-hidden " + span(i, shots.length)}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setView(i);
              }}
              data-cursor="View"
              aria-label={`Open picture: ${shot.label}`}
              className="block w-full text-left"
            >
              <span className="g-shot relative block aspect-[16/10] overflow-hidden bg-[var(--g-ground-3)]">
                <Image
                  src={shot.src}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes={i === 0 && shots.length > 3 ? "92vw" : "(min-width: 640px) 45vw, 92vw"}
                  className="object-contain"
                />
              </span>
              <span className="block border-t border-[var(--g-line)] px-4 py-3 text-sm text-[var(--g-ink-2)]">{shot.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <MediaViewer index={view} shots={shots} onClose={close} onIndex={setView} />
    </>
  );
}
