"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LogoIcon } from "@/components/Logo";
import { fireworks } from "@/lib/effects";
import { markSplashDone, wasSplashSeen } from "@/lib/splash";

const MAX_MS = 4000;

/**
 * Premium splash once per session — skippable, fireworks on finish.
 * Signals hero via markSplashDone() when complete.
 */
export default function SplashLoader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;

    if (wasSplashSeen()) {
      markSplashDone();
      return;
    }

    if (reduce) {
      markSplashDone();
      return;
    }

    const startId = requestAnimationFrame(() => {
      if (cancelled) return;
      setShow(true);
      const start = performance.now();

      const tick = (now: number) => {
        if (cancelled) return;
        const p = Math.min(1, (now - start) / MAX_MS);
        setProgress(Math.round(p * 100));
        if (p < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          finish();
        }
      };
      raf = requestAnimationFrame(tick);
    });

    function finish() {
      markSplashDone();
      fireworks({ intensity: "full" });
      setTimeout(() => {
        if (!cancelled) setShow(false);
      }, 200);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(startId);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  function skip() {
    markSplashDone();
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex cursor-pointer flex-col items-center justify-center bg-gradient-to-br from-maroon-deep via-burgundy to-purple-deep"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.9 }}
          transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1] }}
          aria-live="polite"
          aria-busy="true"
          role="status"
          onClick={skip}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            {[...Array(16)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-1 w-1 rounded-full bg-gold"
                style={{ left: `${6 + i * 6}%`, top: `${12 + (i % 6) * 12}%` }}
                animate={{ opacity: [0.15, 1, 0.15], scale: [0.7, 1.5, 0.7] }}
                transition={{ duration: 1.5 + (i % 3) * 0.25, repeat: Infinity, delay: i * 0.08 }}
              />
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <motion.div
              initial={{ rotate: -8 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.8 }}
            >
              <LogoIcon className="h-24 w-24 drop-shadow-xl" />
            </motion.div>
            <motion.div
              className="absolute -right-7 top-7 h-12 w-8 origin-left rounded-sm border border-gold/70 bg-gradient-to-br from-gold-light to-gold shadow-lg"
              initial={{ x: -14, opacity: 0, rotate: -18, scaleY: 0.6 }}
              animate={{ x: 14, opacity: 1, rotate: 14, scaleY: 1 }}
              transition={{ delay: 0.55, duration: 0.75, ease: "easeOut" }}
              aria-hidden
            />
          </motion.div>

          <motion.p
            className="relative mt-7 overflow-hidden font-heading text-3xl font-bold"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <span className="text-gold-light">Invite</span>
            <span className="bg-gradient-to-r from-gold-light via-gold to-amber-500 bg-clip-text text-transparent">
              Hub
            </span>
            <motion.span
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: "120%" }}
              transition={{ delay: 0.7, duration: 1.1, repeat: 2, repeatDelay: 0.45 }}
              aria-hidden
            />
          </motion.p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-gold-light/65">
            Digital Invitations
          </p>

          <div className="mt-10 h-1.5 w-56 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-gold-light via-gold to-amber-600"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-xs tabular-nums text-gold-light/55">{progress}%</p>
          <p className="mt-2 text-[10px] text-gold-light/40">Tap to skip</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
