"use client";

import { useEffect, useRef, type ComponentProps } from "react";
import { lockScroll } from "@/lib/scroll-lock";
import "./resume.css";

const ASK = "resume-ask";
const FILES = [
  { href: "/resume-ai-ml.pdf", name: "AI/ML Engineer", text: "Models, data and retrieval" },
  { href: "/resume-applied-ai.pdf", name: "Applied AI Engineer", text: "Agents, MCP and evaluation" },
  { href: "/resume-full-stack.pdf", name: "Full Stack Engineer", text: "Web apps, databases and APIs" },
];

/** Opens the pop-up. */
export const openResume = () => void window.dispatchEvent(new Event(ASK));

/** A link to the resume. It opens the pop-up; without JavaScript it opens the first file. */
export const ResumeLink = (props: ComponentProps<"a">) => (
  <a {...props} href={FILES[0].href} aria-haspopup="dialog" onClick={(e) => { e.preventDefault(); openResume(); }} />
);

/** The pop-up with the three resumes. It is in the root layout. The old address /resume.pdf goes to /#resume, which opens it too. */
export default function Resume({ fonts }: { fonts: string }) {
  const box = useRef<HTMLDialogElement>(null);
  const release = useRef<() => void>(undefined);

  useEffect(() => {
    const open = () => {
      if (box.current!.open) return;
      box.current!.showModal();
      release.current = lockScroll();
    };
    if (location.hash === "#resume") {
      history.replaceState(history.state, "", location.pathname + location.search);
      open();
    }
    window.addEventListener(ASK, open);
    return () => window.removeEventListener(ASK, open);
  }, []);

  const close = () => box.current?.close();
  return (
    <dialog ref={box} aria-labelledby="rs-title" className={"rs-pop " + fonts} onClose={() => release.current?.()} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="rs-sheet">
        <h2 id="rs-title">Which resume?</h2>
        <p>Pick the one that fits your role.</p>
        <ul>
          {FILES.map((f) => (
            <li key={f.href}>
              <a href={f.href} target="_blank" rel="noopener" onClick={close}>
                <svg aria-hidden="true" viewBox="0 0 48 60"><path className="is-page" d="M6 5L31 4 43 16 42 56 5 55Z" /><path d="M31 4V17L43 16M13 27H34M13 36L35 35M13 45H27" /></svg>
                <span><b>{f.name}</b>{f.text}</span>
              </a>
            </li>
          ))}
        </ul>
        <button type="button" onClick={close}>Close</button>
      </div>
    </dialog>
  );
}
