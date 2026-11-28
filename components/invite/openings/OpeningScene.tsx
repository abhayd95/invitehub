"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { OpeningType } from "@/data/invitePresentation";
import { getTemplateAsset } from "@/lib/templateAssets";
import TapHint from "@/components/invite/openings/TapHint";

export interface OpeningSceneProps {
  type: OpeningType;
  category: string;
  names: string;
  accent: string;
  gradient: string;
  hi?: boolean;
  /** Auto-open after 1.2s (card / non-fullscreen) */
  autoOpen?: boolean;
  onOpen: () => void;
}

/**
 * Distinct tap-to-open cover for each OpeningType.
 * Reduced-motion → simple fade button.
 */
export default function OpeningScene(props: OpeningSceneProps) {
  const { type, autoOpen, onOpen, hi, names, accent, gradient } = props;
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "opening" | "done">("idle");

  useEffect(() => {
    if (!autoOpen || reduce) return;
    const t = window.setTimeout(() => begin(), 1200);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoOpen, reduce]);

  function begin() {
    if (phase !== "idle") return;
    if (reduce) {
      onOpen();
      return;
    }
    setPhase("opening");
    window.setTimeout(() => {
      setPhase("done");
      onOpen();
    }, 1600);
  }

  if (reduce) {
    return (
      <button
        type="button"
        className="absolute inset-0 z-30 flex flex-col items-center justify-center"
        style={{ background: gradient }}
        onClick={onOpen}
        aria-label={hi ? "निमंत्रण खोलें" : "Open invitation"}
      >
        <p className="font-heading text-xl font-semibold" style={{ color: accent }}>
          {names}
        </p>
        <TapHint hi={hi} />
      </button>
    );
  }

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="absolute inset-0 z-30"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <button
            type="button"
            className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
            style={{ background: gradient }}
            onClick={begin}
            aria-label={hi ? "निमंत्रण खोलें" : "Open invitation"}
            disabled={phase === "opening"}
          >
            {type === "envelope-seal" && (
              <EnvelopeSeal {...props} opening={phase === "opening"} />
            )}
            {type === "curtain-arch" && (
              <CurtainArch {...props} opening={phase === "opening"} />
            )}
            {type === "double-door" && (
              <DoubleDoor {...props} opening={phase === "opening"} />
            )}
            {type === "scroll" && <ScrollOpen {...props} opening={phase === "opening"} />}
            {type === "gift-box" && <GiftBox {...props} opening={phase === "opening"} />}
            {type === "balloon-pop" && (
              <BalloonPop {...props} opening={phase === "opening"} />
            )}
            {type === "lantern-release" && (
              <LanternRelease {...props} opening={phase === "opening"} />
            )}
            {type === "book-open" && <BookOpen {...props} opening={phase === "opening"} />}
            {type === "ticket-tear" && (
              <TicketTear {...props} opening={phase === "opening"} />
            )}
            {type === "diya-light" && <DiyaLight {...props} opening={phase === "opening"} />}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function initialsFromNames(names: string): string {
  const parts = names.split(/[&+,]| and /i).map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
  }
  return names.slice(0, 2).toUpperCase() || "IH";
}

/* ——— Scenes ——— */

function EnvelopeSeal({
  category,
  names,
  accent,
  hi,
  opening,
}: OpeningSceneProps & { opening: boolean }) {
  const env = getTemplateAsset(category, "envelope");
  const seal = getTemplateAsset(category, "seal") || getTemplateAsset("_shared", "seal");
  const initials = initialsFromNames(names);

  return (
    <div className="relative flex h-full w-full max-w-sm flex-col items-center justify-center px-4">
      <motion.div
        className="relative aspect-[9/16] w-[72%] max-w-[260px] overflow-hidden rounded-sm shadow-2xl"
        style={{
          background: "linear-gradient(160deg,#f5efe6,#e8dcc8)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Embossed vines (SVG) */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-35" aria-hidden>
          <defs>
            <pattern id="vine" width="40" height="80" patternUnits="userSpaceOnUse">
              <path
                d="M20 0c-6 12-6 20 0 32s6 20 0 32"
                fill="none"
                stroke="#c4a574"
                strokeWidth="1"
              />
              <circle cx="14" cy="20" r="3" fill="#d4af37" opacity="0.5" />
              <circle cx="26" cy="48" r="3" fill="#d4af37" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="18%" height="100%" fill="url(#vine)" />
          <rect x="82%" width="18%" height="100%" fill="url(#vine)" />
        </svg>

        {env && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={env}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-90"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        )}

        {/* Flap */}
        <motion.div
          className="absolute left-0 right-0 top-0 origin-top"
          style={{
            height: "42%",
            background: "linear-gradient(180deg,#efe6d8,#e0d2bc)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          }}
          animate={opening ? { rotateX: -118, opacity: 0.85 } : { rotateX: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Golden beam */}
        <motion.div
          className="pointer-events-none absolute inset-x-[20%] top-[28%] h-[50%] rounded-full"
          style={{
            background:
              "linear-gradient(180deg,rgba(255,220,140,0.85),rgba(255,200,80,0.15),transparent)",
            mixBlendMode: "screen",
            filter: "blur(8px)",
          }}
          initial={{ opacity: 0, scaleY: 0.2 }}
          animate={opening ? { opacity: 1, scaleY: 1.2 } : { opacity: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        />

        {/* Seal */}
        <motion.div
          className="absolute left-1/2 top-[38%] z-10 flex h-16 w-16 -translate-x-1/2 items-center justify-center"
          animate={
            opening
              ? { scale: [1, 1.15, 0.9], opacity: [1, 1, 0], filter: ["brightness(1)", "brightness(1.4)", "brightness(1)"] }
              : { scale: 1 }
          }
          transition={{ duration: 0.85 }}
        >
          <div
            className="relative flex h-full w-full items-center justify-center rounded-full shadow-lg"
            style={{
              background: "radial-gradient(circle at 35% 30%, #9a2a45, #5c1528 70%)",
              boxShadow: `0 0 0 2px ${accent}55, 0 8px 18px rgba(0,0,0,0.35)`,
            }}
          >
            {seal && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={seal}
                alt=""
                className="absolute inset-0 h-full w-full rounded-full object-cover opacity-90"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            )}
            <span className="relative font-heading text-sm font-bold text-[#f0d48a]">{initials}</span>
            {/* Shine pass */}
            <motion.span
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
              aria-hidden
            >
              <motion.span
                className="absolute -left-1/2 top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                animate={opening ? { left: ["-50%", "120%"] } : {}}
                transition={{ duration: 0.6 }}
              />
            </motion.span>
          </div>
        </motion.div>

        {/* Card slide up */}
        <motion.div
          className="absolute bottom-[8%] left-[12%] right-[12%] rounded-md bg-[#faf6ef] px-3 py-4 text-center shadow-md"
          style={{ color: "#5c1528" }}
          initial={{ y: 40, opacity: 0 }}
          animate={opening ? { y: -30, opacity: 1 } : { y: 40, opacity: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
        >
          <p className="font-heading text-sm font-semibold text-balance">{names}</p>
        </motion.div>
      </motion.div>
      {!opening && <TapHint hi={hi} />}
    </div>
  );
}

function CurtainArch({
  category,
  names,
  accent,
  hi,
  opening,
}: OpeningSceneProps & { opening: boolean }) {
  const arch = getTemplateAsset(category, "arch");
  return (
    <div className="relative h-full w-full overflow-hidden">
      {arch ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={arch} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#c9b8a0] to-[#8a7358]" />
      )}
      {/* Dust particles */}
      {[...Array(10)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-[#f5e6c8]"
          style={{ left: `${10 + i * 8}%`, top: `${20 + (i % 5) * 10}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 3 + i * 0.2, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 origin-left bg-gradient-to-r from-[#d4c4a8] to-[#c4b090]/80 backdrop-blur-[2px]"
        animate={opening ? { x: "-100%" } : { x: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ boxShadow: "inset -20px 0 40px rgba(0,0,0,0.2)" }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 origin-right bg-gradient-to-l from-[#d4c4a8] to-[#c4b090]/80 backdrop-blur-[2px]"
        animate={opening ? { x: "100%" } : { x: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ boxShadow: "inset 20px 0 40px rgba(0,0,0,0.2)" }}
      />
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p className="font-heading text-2xl font-bold text-[#f5e6c8] drop-shadow" style={{ color: accent }}>
          {names}
        </p>
        {!opening && <TapHint hi={hi} light />}
      </div>
    </div>
  );
}

function DoubleDoor({ names, accent, hi, opening, gradient }: OpeningSceneProps & { opening: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ perspective: 1200, background: gradient }}>
      <div className="relative h-[70%] w-[70%] max-w-xs" style={{ transformStyle: "preserve-3d" }}>
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 origin-left rounded-l-lg border border-white/20"
          style={{ background: "linear-gradient(135deg,#4a5568,#2d3748)", backfaceVisibility: "hidden" }}
          animate={opening ? { rotateY: -105 } : { rotateY: 0 }}
          transition={{ duration: 1.1 }}
        >
          <DoorPanel side="left" accent={accent} />
        </motion.div>
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2 origin-right rounded-r-lg border border-white/20"
          style={{ background: "linear-gradient(225deg,#4a5568,#2d3748)", backfaceVisibility: "hidden" }}
          animate={opening ? { rotateY: 105 } : { rotateY: 0 }}
          transition={{ duration: 1.1 }}
        >
          <DoorPanel side="right" accent={accent} />
        </motion.div>
        <div className="absolute inset-0 flex items-center justify-center px-8 text-center">
          <p className="font-heading text-lg font-semibold" style={{ color: accent }}>
            {names}
          </p>
        </div>
      </div>
      {!opening && (
        <div className="absolute bottom-16">
          <TapHint hi={hi} />
        </div>
      )}
    </div>
  );
}

function DoorPanel({ side, accent }: { side: "left" | "right"; accent: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-3">
      <div className="h-[40%] w-[70%] rounded border" style={{ borderColor: `${accent}66` }} />
      <div
        className={`h-3 w-3 rounded-full ${side === "left" ? "self-end mr-2" : "self-start ml-2"}`}
        style={{ background: accent }}
      />
    </div>
  );
}

function ScrollOpen({ names, accent, hi, opening, gradient }: OpeningSceneProps & { opening: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center" style={{ background: gradient }}>
      <motion.div
        className="relative w-[70%] max-w-[240px] overflow-hidden rounded-sm bg-[#f3e8d4] shadow-xl"
        style={{ color: "#3d2b1f" }}
        animate={opening ? { height: 320 } : { height: 56 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full"
          style={{ background: accent }}
          animate={opening ? { y: -30, opacity: 0, rotate: 20 } : {}}
        />
        <div className="flex h-full flex-col items-center justify-center px-4 py-6 text-center">
          <p className="font-heading text-lg font-semibold text-balance">{names}</p>
        </div>
      </motion.div>
      {!opening && <TapHint hi={hi} />}
    </div>
  );
}

function GiftBox({ names, accent, hi, opening, gradient }: OpeningSceneProps & { opening: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center" style={{ background: gradient }}>
      <div className="relative h-40 w-40">
        <motion.div
          className="absolute inset-x-4 bottom-0 h-24 rounded-md"
          style={{ background: `linear-gradient(160deg, ${accent}, #1a1a1a)` }}
        />
        <motion.div
          className="absolute inset-x-2 top-8 h-10 rounded-sm"
          style={{ background: accent, boxShadow: "0 4px 12px rgba(0,0,0,0.25)" }}
          animate={opening ? { y: -70, rotate: -8, opacity: 0.9 } : { y: 0 }}
          transition={{ duration: 0.85 }}
        />
        <motion.div
          className="absolute left-1/2 top-6 h-28 w-3 -translate-x-1/2"
          style={{ background: "#f0d48a" }}
          animate={opening ? { scaleY: 0, opacity: 0 } : {}}
        />
        {opening &&
          [...Array(12)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
              style={{ background: i % 2 ? accent : "#f0d48a" }}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: Math.cos((i / 12) * Math.PI * 2) * 60,
                y: Math.sin((i / 12) * Math.PI * 2) * 60,
                opacity: 0,
              }}
              transition={{ duration: 0.8 }}
            />
          ))}
      </div>
      <p className="mt-6 font-heading text-xl font-semibold" style={{ color: accent }}>
        {names}
      </p>
      {!opening && <TapHint hi={hi} />}
    </div>
  );
}

function BalloonPop({ names, accent, hi, opening, gradient }: OpeningSceneProps & { opening: boolean }) {
  const colors = ["#f9a8d4", "#fcd34d", "#fda4af", "#c4b5fd", "#86efac"];
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center" style={{ background: gradient }}>
      <div className="relative mb-8 h-40 w-56">
        {colors.map((c, i) => (
          <motion.div
            key={i}
            className="absolute h-14 w-11 rounded-[50%]"
            style={{
              background: c,
              left: `${8 + i * 18}%`,
              top: `${(i % 3) * 18}%`,
              boxShadow: "inset -6px -8px 12px rgba(0,0,0,0.15)",
            }}
            animate={
              opening
                ? { scale: [1, 1.2, 0], opacity: [1, 1, 0] }
                : { y: [0, -8, 0] }
            }
            transition={
              opening
                ? { delay: i * 0.12, duration: 0.35 }
                : { repeat: Infinity, duration: 2 + i * 0.2 }
            }
          />
        ))}
      </div>
      <motion.p
        className="font-heading text-xl font-semibold"
        style={{ color: accent }}
        initial={{ opacity: 0 }}
        animate={opening ? { opacity: 1 } : { opacity: 0.35 }}
      >
        {names}
      </motion.p>
      {!opening && <TapHint hi={hi} />}
    </div>
  );
}

function LanternRelease({
  names,
  accent,
  hi,
  opening,
  gradient,
}: OpeningSceneProps & { opening: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden" style={{ background: gradient }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="absolute h-12 w-8 rounded-t-full"
          style={{
            left: `${12 + i * 16}%`,
            bottom: "30%",
            background: `linear-gradient(180deg, ${accent}, #7c2d12)`,
            boxShadow: `0 0 16px ${accent}88`,
          }}
          animate={
            opening
              ? { y: -280, x: (i - 2) * 30, opacity: 0.3 }
              : { y: [0, -10, 0] }
          }
          transition={
            opening
              ? { duration: 1.2, delay: i * 0.08 }
              : { repeat: Infinity, duration: 2.5, delay: i * 0.2 }
          }
        />
      ))}
      <p className="relative z-10 font-heading text-xl font-semibold" style={{ color: accent }}>
        {names}
      </p>
      {!opening && <TapHint hi={hi} />}
    </div>
  );
}

function BookOpen({ names, accent, hi, opening, gradient }: OpeningSceneProps & { opening: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center" style={{ perspective: 1400, background: gradient }}>
      <div className="relative h-48 w-56" style={{ transformStyle: "preserve-3d" }}>
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 origin-right rounded-l-md"
          style={{ background: "#5c1528", border: `1px solid ${accent}` }}
          animate={opening ? { rotateY: -150 } : { rotateY: 0 }}
          transition={{ duration: 1.1 }}
        />
        <div
          className="absolute inset-y-0 right-0 flex w-1/2 items-center justify-center rounded-r-md bg-[#faf6ef] px-2 text-center"
          style={{ color: "#5c1528" }}
        >
          <p className="font-heading text-xs font-semibold text-balance">{names}</p>
        </div>
      </div>
      {!opening && <TapHint hi={hi} />}
    </div>
  );
}

function TicketTear({ names, accent, hi, opening, gradient }: OpeningSceneProps & { opening: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center" style={{ background: gradient }}>
      <motion.div
        className="relative w-[78%] max-w-[280px] overflow-hidden rounded-lg bg-[#faf6ef] shadow-xl"
        style={{ color: "#1a1a1a" }}
        animate={opening ? { x: [0, -8, 40], opacity: [1, 1, 0], rotate: [0, -2, 6] } : {}}
        transition={{ duration: 0.9 }}
      >
        <div className="border-b border-dashed border-neutral-400 px-4 py-3">
          <p className="text-[10px] uppercase tracking-widest opacity-60">Admit one</p>
          <p className="font-heading text-lg font-bold" style={{ color: accent }}>
            {names}
          </p>
        </div>
        <div className="px-4 py-3 text-xs opacity-70">Event ticket · InviteHub</div>
        <div
          className="absolute inset-y-0 right-[22%] w-0 border-l border-dashed border-neutral-400"
          aria-hidden
        />
      </motion.div>
      {!opening && <TapHint hi={hi} />}
    </div>
  );
}

function DiyaLight({ names, accent, hi, opening }: OpeningSceneProps & { opening: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#1a0508]">
      <div className="mb-10 flex gap-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div key={i} className="relative flex flex-col items-center">
            <motion.div
              className="h-6 w-3 rounded-full"
              style={{ background: "radial-gradient(circle,#ffd27a,#f59e0b)" }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={opening ? { opacity: [0, 1, 0.85], scale: [0.4, 1.2, 1] } : { opacity: 0.15 }}
              transition={{ delay: i * 0.18, duration: 0.4 }}
            />
            <div
              className="mt-0.5 h-4 w-8 rounded-b-full"
              style={{ background: `linear-gradient(180deg, ${accent}, #3b0a12)` }}
            />
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={opening ? { opacity: 1 } : { opacity: 0.4 }}
        transition={{ delay: 0.7 }}
        className="text-center"
      >
        <p className="font-heading text-xl font-semibold text-[#f5e6c8]">{names}</p>
      </motion.div>
      {!opening && <TapHint hi={hi} light />}
    </div>
  );
}
