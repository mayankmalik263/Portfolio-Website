import Clock from "@/components/arena/Clock";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#222]">
      <div className="flex flex-col gap-10 px-5 pb-10 pt-16 sm:px-8 sm:pt-24 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div className="flex flex-col gap-5">
          <p className="flex items-center gap-2.5 font-mono text-xs text-bone">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-sodium" />
            Open to internships and freelance work
          </p>
          <a
            href="mailto:mayankmalik263@gmail.com"
            className="w-fit font-display text-[clamp(4rem,14vw,7.5rem)] font-extrabold uppercase leading-[0.85] tracking-[0.005em] text-bone transition-colors duration-200 hover:text-sodium"
          >
            Let&apos;s talk
          </a>
        </div>
        <div className="flex flex-col gap-5 lg:items-end lg:pb-2">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[13px]">
            <Link href="/contact" className="text-bone underline decoration-line underline-offset-4 hover:text-sodium">
              Contact form
            </Link>
            <a href="/resume.pdf" target="_blank" className="text-bone underline decoration-line underline-offset-4 hover:text-sodium">
              Resume
            </a>
          </div>
          <Socials />
        </div>
      </div>

      <div className="hud flex flex-col gap-4 border-t border-[#1A1A1A] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span>
          &copy; {new Date().getFullYear()} Mayank Malik /{" "}
          <Link href="/privacy" className="text-bone underline decoration-line underline-offset-4 hover:text-sodium">
            Privacy
          </Link>
        </span>
        <Clock />
        <a href="#main" className="group flex items-center gap-2 text-bone transition-colors hover:text-sodium">
          Back to top
          <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-1" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
