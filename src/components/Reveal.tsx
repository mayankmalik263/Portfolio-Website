"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

// Shared scroll reveal: one timing for every section so motion feels like one system.
export const EASE = [0.23, 1, 0.32, 1] as const;

export default function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 32, clipPath: "inset(0 0 18% 0)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      // Drop the clip once in, so focus rings and popovers are never cut off.
      onAnimationComplete={() => {
        if (ref.current) ref.current.style.clipPath = "none";
      }}
    >
      {children}
    </motion.div>
  );
}
