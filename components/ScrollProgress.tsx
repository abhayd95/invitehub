"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Document scroll progress bar under the sticky navbar. */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? doc.scrollTop / max : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (reduce) return null;

  return (
    <div className="pointer-events-none fixed left-0 right-0 top-0 z-[55] h-[2px]">
      <motion.div
        className="h-full bg-gradient-to-r from-maroon via-gold to-maroon"
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
      />
    </div>
  );
}
