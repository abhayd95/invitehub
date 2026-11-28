"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "down" | "left" | "right" | "none";
}

/**
 * Fade/slide reveal with framer-motion.
 * Reduced-motion / first paint stays fully visible (never stuck invisible).
 */
export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  from = "up",
}: ScrollRevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const offset =
    from === "up"
      ? { y: 28, x: 0 }
      : from === "down"
        ? { y: -28, x: 0 }
        : from === "left"
          ? { x: 28, y: 0 }
          : from === "right"
            ? { x: -28, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.01, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -32px 0px" }}
      transition={{ duration: 0.55, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
