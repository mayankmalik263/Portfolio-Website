"use client";

import { EASE } from "@/components/Reveal";
import { motion } from "framer-motion";

// Re-mounts on every route change: a sodium bar runs across the top (status),
// and the page fades in fast (150 ms) so a click never feels slow.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-sodium"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.6, ease: EASE },
          opacity: { duration: 0.3, delay: 0.55 },
        }}
      />
      <motion.div
        data-reveal
        className="flex grow flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </>
  );
}
