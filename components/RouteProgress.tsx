"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

/** Slim top progress bar on client-side route changes. */
export default function RouteProgress() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setActive(true);
      setTick((n) => n + 1);
    });
    const t = setTimeout(() => setActive(false), 520);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(t);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={tick}
          className="pointer-events-none fixed left-0 right-0 top-0 z-[180] h-0.5 origin-left bg-gradient-to-r from-maroon via-gold to-maroon"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
        />
      )}
    </AnimatePresence>
  );
}
