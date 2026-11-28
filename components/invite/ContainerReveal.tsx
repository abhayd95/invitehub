"use client";

import type { ReactNode, RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Scroll-triggered reveal using a custom scroll root (device frame), not the window. */
export default function ContainerReveal({
  children,
  scrollRoot,
  className = "",
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  scrollRoot: RefObject<Element | null>;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right" | "none";
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const offset =
    from === "up"
      ? { y: 24, x: 0 }
      : from === "left"
        ? { x: 20, y: 0 }
        : from === "right"
          ? { x: -20, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.05, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ root: scrollRoot, once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
