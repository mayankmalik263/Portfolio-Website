"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import "./cookies.css";

const KEY = "cookie-choice";
const ASK = "cookie-ask";
type Choice = "yes" | "no" | null;

// A browser can block the storage. Then the note shows on each visit and nothing is counted without a yes.
const read = (): Choice => { try { const v = localStorage.getItem(KEY); return v === "yes" || v === "no" ? v : null; } catch { return null; } };
const save = (v: "yes" | "no") => { try { localStorage.setItem(KEY, v); } catch {} };

/** Deletes the Google Analytics cookies, also those from before this note existed. */
function clear() {
  const host = location.hostname;
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

/** Asks before Google Analytics starts. Nothing from Google loads without "Allow". */
export default function Cookies({ gtm, ga, fonts }: { gtm?: string; ga?: string; fonts: string }) {
  const [choice, setChoice] = useState<Choice>(null);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const running = useRef(false); // Google Analytics runs in this page.
  const stale = useRef(false); // It runs, but the answer is "no" now.

  useEffect(() => {
    const saved = read();
    // The answer is only in the browser, so the page can read it only after it is on the screen.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(saved);
    setOpen(!saved);
    if (saved !== "yes") clear();
    const ask = () => setOpen(true);
    // The visitor answered in another tab.
    const other = (e: StorageEvent) => {
      if (e.key !== KEY && e.key !== null) return;
      const v = read();
      setOpen(!v);
      if (v === "yes") return setChoice(v);
      clear();
      stale.current = running.current;
      // A letter that is not sent yet must not get lost. Then the new load waits for the next page.
      const typed = [...document.querySelectorAll<HTMLInputElement>("input, textarea")].some((f) => f.value);
      if (!stale.current) setChoice(v);
      else if (!typed) location.reload();
    };
    window.addEventListener(ASK, ask);
    window.addEventListener("storage", other);
    return () => {
      window.removeEventListener(ASK, ask);
      window.removeEventListener("storage", other);
    };
  }, []);

  useEffect(() => { running.current = choice === "yes"; }, [choice]);
  useEffect(() => { if (stale.current) location.reload(); }, [path]);

  const answer = (v: "yes" | "no") => {
    save(v);
    stale.current = false;
    setOpen(false);
    setChoice(v);
    if (v === "no") {
      clear();
      if (choice === "yes") location.reload(); // Google Analytics already runs in this page. Only a new load stops it.
    }
  };

  if (!gtm && !ga) return null;
  return (
    <>
      {open ? (
        <section aria-label="Cookies" className={"ck-note " + fonts}>
          <svg aria-hidden="true" viewBox="0 0 100 100">
            <path className="is-dough" d="M54 9C28 6 8 26 9 51c1 25 21 42 44 40 22-2 38-19 38-40-8 3-15-2-15-10-10 2-17-5-14-14-8-1-12-9-8-18Z" />
            <path d="M34 34l1 1M58 48l1 1M31 58l1 1M52 72l1 1M72 64l1 1" strokeWidth={9} />
          </svg>
          <p className="ck-ask">Can I count your visit?</p>
          <p>Google Analytics uses cookies for this. The site works the same without them. <Link href="/privacy">Read more</Link></p>
          <div>
            <button type="button" onClick={() => answer("no")}>No thanks</button>
            <button type="button" onClick={() => answer("yes")}>Allow</button>
          </div>
        </section>
      ) : null}
      {choice === "yes" && gtm ? (
        <Script id="gtm-base" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
        </Script>
      ) : null}
      {choice === "yes" && ga ? (
        <>
          <Script id="ga4-src" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${ga}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}

/** Shows the note again. Used on the Privacy page. */
export const CookieButton = () => <button type="button" className="nv-cookie" onClick={() => window.dispatchEvent(new Event(ASK))}>Change my cookie choice</button>;
