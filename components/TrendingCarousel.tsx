"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Design } from "@/data/designs";
import DesignCard from "@/components/DesignCard";

interface TrendingCarouselProps {
  designs: Design[];
}

/**
 * Trending row — swipe / drag / arrows with smooth scroll.
 * Auto-scroll pauses on hover, focus, drag, or after manual scroll.
 */
export default function TrendingCarousel({ designs }: TrendingCarouselProps) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({
    active: false,
    moved: false,
    pointerId: -1,
    startX: 0,
    scrollLeft: 0,
  });
  const pauseRef = useRef(false);
  const inViewRef = useRef(true);
  const resumeTimer = useRef<number | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  function pauseAuto(ms = 2400) {
    pauseRef.current = true;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      if (!drag.current.active) pauseRef.current = false;
    }, ms);
  }

  function cardStep() {
    const el = ref.current;
    if (!el) return 280;
    const card = el.querySelector<HTMLElement>("[data-carousel-card]");
    const gap = 16;
    return (card?.offsetWidth ?? 240) + gap;
  }

  function scrollByDir(dir: "left" | "right") {
    const el = ref.current;
    if (!el) return;
    pauseAuto();
    el.scrollBy({ left: dir === "left" ? -cardStep() : cardStep(), behavior: "smooth" });
  }

  function updateArrows() {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < max - 8);
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    updateArrows();
    const onScroll = () => {
      updateArrows();
      if (!drag.current.active) pauseAuto(1800);
    };
    el.addEventListener("scroll", onScroll, { passive: true });

    const onWheelNative = (e: WheelEvent) => {
      // Only steal horizontal / shift-wheel — never block normal page scroll.
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!horizontal) return;
      const delta = e.shiftKey && Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 1) return;
      e.preventDefault();
      pauseAuto();
      el.scrollBy({ left: delta, behavior: "smooth" });
    };
    el.addEventListener("wheel", onWheelNative, { passive: false });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    let raf = 0;
    let last = performance.now();
    const SPEED = 28;

    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;

      if (!reduceMotion && inViewRef.current && !pauseRef.current && !drag.current.active) {
        const max = el.scrollWidth - el.clientWidth;
        if (max > 1) {
          const next = el.scrollLeft + (SPEED * dt) / 1000;
          el.scrollLeft = next >= max - 0.5 ? 0 : next;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheelNative);
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, [designs]);

  function isInteractiveTarget(target: EventTarget | null) {
    if (!(target instanceof Element)) return false;
    return Boolean(
      target.closest("button, a, input, textarea, select, label, [role='button']")
    );
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") {
      pauseAuto(3200);
      return;
    }
    if (e.button !== 0) return;
    // Let Preview / WhatsApp / links receive clicks — don't steal the pointer.
    if (isInteractiveTarget(e.target)) return;
    const el = ref.current;
    if (!el) return;

    drag.current = {
      active: true,
      moved: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    pauseAuto(4000);
    // Capture only after the user actually drags (see onPointerMove).
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.active || drag.current.pointerId !== e.pointerId) return;
    const el = ref.current;
    if (!el) return;

    const dx = e.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(dx) > 8) {
      drag.current.moved = true;
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      el.classList.add("cursor-grabbing");
    }
    if (!drag.current.moved) return;
    el.scrollLeft = drag.current.scrollLeft - dx;
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") return;
    if (!drag.current.active || drag.current.pointerId !== e.pointerId) return;
    const el = ref.current;
    const wasMoved = drag.current.moved;
    drag.current.active = false;
    drag.current.pointerId = -1;
    el?.classList.remove("cursor-grabbing");
    try {
      if (el?.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    if (wasMoved) {
      // Soft snap to nearest card after mouse drag
      const step = cardStep();
      if (el && step > 0) {
        const nearest = Math.round(el.scrollLeft / step) * step;
        el.scrollTo({ left: nearest, behavior: "smooth" });
      }
      pauseAuto(2200);
      // Keep moved=true until clickCapture clears it so the click is swallowed.
    } else {
      drag.current.moved = false;
    }
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        pauseRef.current = true;
      }}
      onMouseLeave={() => {
        if (!drag.current.active) pauseRef.current = false;
      }}
      onFocusCapture={() => {
        pauseRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null) && !drag.current.active) {
          pauseRef.current = false;
        }
      }}
    >
      <button
        type="button"
        onClick={() => scrollByDir("left")}
        disabled={!canLeft}
        className="absolute left-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--card)]/95 text-[var(--foreground)] shadow-lg backdrop-blur transition hover:border-gold disabled:pointer-events-none disabled:opacity-30 sm:left-2"
        aria-label="Scroll left"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => scrollByDir("right")}
        disabled={!canRight}
        className="absolute right-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--card)]/95 text-[var(--foreground)] shadow-lg backdrop-blur transition hover:border-gold disabled:pointer-events-none disabled:opacity-30 sm:right-2"
        aria-label="Scroll right"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div
        ref={ref}
        role="list"
        aria-label="Trending designs"
        className="flex cursor-grab gap-4 overflow-x-auto scroll-smooth no-scrollbar snap-x snap-mandatory overscroll-x-contain pb-2 pl-3 pr-3 touch-pan-x select-none sm:pl-4 sm:pr-4 md:pr-6"
        style={{ WebkitOverflowScrolling: "touch" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onTouchStart={() => pauseAuto(3200)}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
      >
        {designs.map((d) => (
          <div
            key={d.id}
            data-carousel-card
            className="w-[min(78vw,260px)] shrink-0 snap-start sm:w-[260px]"
            role="listitem"
          >
            <DesignCard design={d} list={designs} />
          </div>
        ))}
        <div className="w-2 shrink-0 snap-end" aria-hidden />
      </div>
    </div>
  );
}
