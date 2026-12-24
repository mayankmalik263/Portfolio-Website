"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type CSSProperties } from "react";
import MediaViewer from "@/components/project/MediaViewer";
import { behind } from "../Frame";
import type { Picture } from "./data";

/** All pictures of a project, each in its own shape. In a row, all pictures have the same height. A click shows one on the full screen. */
export default function Pictures({ shots }: { shots: Picture[] }) {
  const [view, setView] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => {
    setView(null);
    opener.current?.focus({ preventScroll: true });
  }, []);
  return (
    <>
      <ul className="ns-shots">
        {shots.map((m, i) => (
          <li key={m.src} style={{ "--r": m.width / m.height, "--turn": `${[-0.8, 0.7, 0.6, -0.6][i % 4]}deg` } as CSSProperties}>
            <button type="button" aria-label={`Open picture: ${m.label}`} onClick={(e) => ((opener.current = e.currentTarget), setView(i))}>
              <Image src={m.src} alt="" width={m.width} height={m.height} sizes="(max-width: 899px) 90vw, 40vw" style={behind(m)} />
              <span>{m.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <MediaViewer index={view} shots={shots} onClose={close} onIndex={setView} />
    </>
  );
}
