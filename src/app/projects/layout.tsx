import type { ReactNode } from "react";

/** `modal` holds the story pop-up. A link on the Projects page opens it; the same address opened directly shows the story page. */
export default function ProjectsLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
