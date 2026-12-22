"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted demo loop on top of a card picture. It plays while the mouse is over the tile (`.g-tile`)
 * or a link in it has keyboard focus. The file loads on the first hover only.
 * Touch screens and reduced motion keep the picture.
 */
export default function HoverVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const tile = video?.closest(".g-tile");
    if (!video || !tile) return;

    const start = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // play() rejects when the pointer leaves before the file is ready: the picture stays.
      video.play().catch(() => {});
    };
    const stop = () => {
      video.pause();
      video.currentTime = 0;
      setLive(false);
    };
    const onEnter = (e: Event) => (e as PointerEvent).pointerType === "mouse" && start();
    const onFocus = (e: Event) => (e.target as HTMLElement).matches(":focus-visible") && start();
    const onBlur = (e: Event) => !tile.contains((e as FocusEvent).relatedTarget as Node | null) && stop();

    tile.addEventListener("pointerenter", onEnter);
    tile.addEventListener("pointerleave", stop);
    tile.addEventListener("focusin", onFocus);
    tile.addEventListener("focusout", onBlur);
    return () => {
      tile.removeEventListener("pointerenter", onEnter);
      tile.removeEventListener("pointerleave", stop);
      tile.removeEventListener("focusin", onFocus);
      tile.removeEventListener("focusout", onBlur);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      aria-hidden="true"
      onPlaying={() => setLive(true)}
      className={
        "pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 " +
        (live ? "opacity-100" : "opacity-0")
      }
    />
  );
}
