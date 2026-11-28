"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function TapHint({ hi = false, light = false }: { hi?: boolean; light?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`mt-4 flex flex-col items-center gap-1 ${light ? "text-gold-light/80" : "opacity-75"}`}
      animate={reduce ? undefined : { y: [0, 6, 0] }}
      transition={{ repeat: Infinity, duration: 1.25, ease: "easeInOut" }}
    >
      <span className="text-lg leading-none" aria-hidden>
        ˄
      </span>
      <span className="text-[10px] uppercase tracking-[0.28em]">
        {hi ? "खोलने के लिए टैप करें" : "TAP TO OPEN"}
      </span>
    </motion.div>
  );
}
