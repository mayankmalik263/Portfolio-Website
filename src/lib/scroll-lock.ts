/** Sent to `window` when the lock closes or opens. */
export const LOCK = "scroll-lock";
let owners = 0;

export const isLocked = () => owners > 0;

/** Stops the page scroll. The page scrolls again when every owner has called its own release. */
export function lockScroll() {
  let mine = true;
  const change = (by: number) => {
    owners += by;
    document.documentElement.classList.toggle("is-locked", isLocked());
    window.dispatchEvent(new Event(LOCK));
  };
  change(1);
  return () => {
    if (mine) change(-1);
    mine = false;
  };
}
