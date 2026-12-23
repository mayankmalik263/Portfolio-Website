"use client";

import { MotionConfig } from "framer-motion";

/** Every framer-motion movement stops when the visitor asks for less motion. */
export default function ReducedMotion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
