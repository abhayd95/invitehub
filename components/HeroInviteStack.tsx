"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { getDesignsByCategory, getTrendingDesigns, type Design } from "@/data/designs";
import InvitePreview from "@/components/InvitePreview";
import { LogoIcon } from "@/components/Logo";
import { usePreview } from "@/context/PreviewContext";
import { whenSplashReady } from "@/lib/splash";
import { crackerBurst } from "@/lib/effects";

type Phase = "waiting" | "deck" | "dealt" | "idle";

const DEAL_STAGGER = 350;
const FLIP_STAGGER = 450;
const FLIP_MS = 700;
const LOOP_MS = 9000;

/** Fan slots — enough gap so invite text isn’t clipped by neighbours */
const FAN = [
  { left: "18%", y: "12%", rot: -10, z: 10 },
  { left: "50%", y: "0%", rot: 0, z: 20 },
  { left: "82%", y: "12%", rot: 10, z: 30 },
] as const;

function initialTrio(): Design[] {
  const prefer = ["wedding", "birthday", "festival"].map(
    (slug) => getDesignsByCategory(slug)[0]
  );
  if (prefer.every(Boolean)) return prefer as Design[];
  return getTrendingDesigns(3);
}

/**
 * Playing-card deal + 3D flip stack for the home hero.
 * Starts after splash; loops every ~9s with the next trending trio.
 */
export default function HeroInviteStack() {
  const reduce = useReducedMotion();
  const { openPreview } = usePreview();
  const wrapRef = useRef<HTMLDivElement>(null);
  const pool = useRef(getTrendingDesigns(12));
  const offset = useRef(0);
  const [trio, setTrio] = useState<Design[]>(initialTrio);
  const [phase, setPhase] = useState<Phase>(reduce ? "idle" : "waiting");
  const [dealt, setDealt] = useState([false, false, false]);
  const [flipped, setFlipped] = useState([false, false, false]);
  const [animating, setAnimating] = useState(false);
  const inView = useRef(true);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const nextTrio = useCallback(() => {
    const list = pool.current;
    if (list.length < 3) return list.slice(0, 3);
    offset.current = (offset.current + 3) % list.length;
    const out: Design[] = [];
    for (let i = 0; i < 3; i++) {
      out.push(list[(offset.current + i) % list.length]!);
    }
    return out;
  }, []);

  const runDealFlip = useCallback((designs: Design[]) => {
    clearTimers();
    setTrio(designs);
    setDealt([false, false, false]);
    setFlipped([false, false, false]);
    setPhase("deck");
    setAnimating(true);

    designs.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setDealt((d) => {
            const n = [...d];
            n[i] = true;
            return n;
          });
        }, 200 + i * DEAL_STAGGER)
      );
    });

    const flipStart = 200 + designs.length * DEAL_STAGGER + 280;
    designs.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setFlipped((f) => {
            const n = [...f];
            n[i] = true;
            return n;
          });
          const el = wrapRef.current?.querySelectorAll("[data-hero-card]")[i];
          if (el) {
            const r = el.getBoundingClientRect();
            crackerBurst(r.left + r.width / 2, r.top + r.height / 3);
          }
          if (i === designs.length - 1) {
            timers.current.push(
              window.setTimeout(() => {
                setPhase("idle");
                setAnimating(false);
              }, FLIP_MS)
            );
          }
        }, flipStart + i * FLIP_STAGGER)
      );
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (reduce) {
      // Defer so we don’t sync-setState inside the effect body (lint)
      const id = requestAnimationFrame(() => {
        if (cancelled) return;
        setDealt([true, true, true]);
        setFlipped([true, true, true]);
        setPhase("idle");
      });
      return () => {
        cancelled = true;
        cancelAnimationFrame(id);
      };
    }
    whenSplashReady().then(() => {
      if (cancelled) return;
      runDealFlip(initialTrio());
    });
    return () => {
      cancelled = true;
      clearTimers();
    };
  }, [reduce, runDealFlip]);

  useEffect(() => {
    if (reduce || phase !== "idle") return;
    const id = window.setInterval(() => {
      if (!inView.current || document.hidden) return;
      setAnimating(true);
      setFlipped([false, false, false]);
      window.setTimeout(() => {
        setDealt([false, false, false]);
        window.setTimeout(() => runDealFlip(nextTrio()), 400);
      }, FLIP_MS);
    }, LOOP_MS);
    return () => window.clearInterval(id);
  }, [phase, reduce, runDealFlip, nextTrio]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || phase !== "idle") return;
    const el = wrapRef.current;
    if (!el) return;
    function onMove(e: MouseEvent) {
      if (window.innerWidth < 1024) return;
      const rect = el!.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el!.querySelectorAll<HTMLElement>("[data-parallax]").forEach((node, i) => {
        const depth = (i + 1) * 5;
        node.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
      });
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce, phase]);

  function toggleCard(i: number) {
    if (animating && phase !== "idle") return;
    setFlipped((f) => {
      const n = [...f];
      n[i] = !n[i];
      return n;
    });
  }

  if (!trio.length) return null;

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-[5/4] w-full max-w-[240px] min-[380px]:max-w-[280px] sm:max-w-md lg:max-w-xl"
      style={{ perspective: 1400 }}
    >
      {phase !== "idle" && phase !== "waiting" && !dealt.every(Boolean) && (
        <div
          className="absolute left-1/2 top-1/2 z-[1] h-[56%] w-[34%] -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          <CardBack className="h-full w-full shadow-2xl" />
        </div>
      )}

      {trio.map((design, i) => {
        const fan = FAN[i]!;
        const isDealt = dealt[i] || !!reduce;
        const isFlipped = flipped[i] || false;
        const floatDelay = i * 0.35;

        return (
          <div
            key={`${design.id}-${i}`}
            className="absolute"
            style={{
              left: isDealt ? fan.left : "50%",
              top: isDealt ? fan.y : "50%",
              width: "34%",
              maxWidth: 168,
              zIndex: fan.z,
              transform: isDealt
                ? `translate3d(-50%, 0, 0) rotate(${fan.rot}deg)`
                : "translate3d(-50%, -50%, 0) scale(0.92)",
              transition: animating
                ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), left 0.55s cubic-bezier(0.22, 1, 0.36, 1), top 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
                : undefined,
              willChange: animating ? "transform" : undefined,
              animation:
                phase === "idle" && !reduce
                  ? `hero-float 3.6s ease-in-out ${floatDelay}s infinite`
                  : undefined,
            }}
          >
            <button
              type="button"
              data-hero-card
              data-parallax={phase === "idle" ? true : undefined}
              aria-label={`Preview ${design.title}`}
              className="block w-full outline-none focus-visible:ring-2 focus-visible:ring-gold"
              style={{ transformOrigin: "center center", transition: "transform 0.2s ease-out" }}
              onClick={() => {
                if (phase !== "idle" && !reduce) return;
                toggleCard(i);
              }}
              onDoubleClick={(e) => {
                e.preventDefault();
                if (phase === "idle" || reduce) openPreview(design, trio);
              }}
              onKeyDown={(e) => {
                if (e.key === " ") {
                  e.preventDefault();
                  toggleCard(i);
                }
                if (e.key === "Enter") {
                  e.preventDefault();
                  openPreview(design, trio);
                }
              }}
            >
              <div
                className="relative aspect-[3/4] w-full rounded-2xl p-[3px]"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFlipped
                    ? "rotateY(180deg) translateY(-10px) scale(1.06)"
                    : "rotateY(0deg)",
                  transition: `transform ${FLIP_MS}ms cubic-bezier(0.4, 0.2, 0.2, 1)`,
                  willChange: animating ? "transform" : undefined,
                  background:
                    "linear-gradient(145deg, #f5e6c8 0%, #d4af37 40%, #8a6a1f 70%, #f5e6c8 100%)",
                  boxShadow: isFlipped
                    ? "0 22px 48px rgba(0,0,0,0.35), 0 0 0 1px rgba(212,175,55,0.35)"
                    : "0 14px 32px rgba(0,0,0,0.28), 0 0 24px rgba(212,175,55,0.18)",
                }}
              >
                <div
                  className="absolute inset-[3px] overflow-hidden rounded-[0.9rem]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <CardBack className="h-full w-full" />
                </div>
                <div
                  className="absolute inset-[3px] overflow-hidden rounded-[0.9rem]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <InvitePreview
                    design={design}
                    size="sm"
                    dense
                    className="!h-full !w-full !rounded-none"
                  />
                </div>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}

function CardBack({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-[0.9rem] bg-gradient-to-br from-maroon-deep via-burgundy to-purple-deep ${className}`}
    >
      <div
        className="absolute inset-2 rounded-lg border border-gold/40"
        aria-hidden
      />
      <div
        className="absolute inset-3 rounded-md opacity-90"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(212,175,55,0.4) 1px, transparent 2px), radial-gradient(circle at 80% 70%, rgba(245,230,200,0.28) 1px, transparent 2px)",
          backgroundSize: "12px 12px",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "linear-gradient(135deg, rgba(245,230,200,0.35) 0%, transparent 40%, transparent 60%, rgba(212,175,55,0.2) 100%)",
        }}
        aria-hidden
      />
      <LogoIcon className="relative h-10 w-10 drop-shadow-md sm:h-12 sm:w-12" />
    </div>
  );
}
