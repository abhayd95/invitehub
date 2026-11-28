"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Design } from "@/data/designs";
import DesignCard from "@/components/DesignCard";

interface TrendingCarouselProps {
  designs: Design[];
}

/**
 * Trending row — hand drag / swipe left-right + arrow buttons.
 * Auto-scroll pauses while hovering, dragging, focused, or off-screen.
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

  function scrollByDir(dir: "left" | "right") {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    let raf = 0;
    let last = performance.now();
    const SPEED = 36;

    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;

      if (inViewRef.current && !pauseRef.current && !drag.current.active) {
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
    };
  }, [designs]);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    // Touch: native horizontal scroll. Mouse/pen: drag-to-scroll.
    if (e.pointerType === "touch") {
      pauseRef.current = true;
      return;
    }
    if (e.button !== 0) return;
    const el = ref.current;
    if (!el) return;

    drag.current = {
      active: true,
      moved: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    pauseRef.current = true;
    el.setPointerCapture(e.pointerId);
    el.classList.add("cursor-grabbing");
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.active || drag.current.pointerId !== e.pointerId) return;
    const el = ref.current;
    if (!el) return;

    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    el.scrollLeft = drag.current.scrollLeft - dx;
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") {
      pauseRef.current = false;
      return;
    }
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
    window.setTimeout(() => {
      if (!drag.current.active) pauseRef.current = false;
    }, wasMoved ? 180 : 0);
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
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByDir("left")}
          className="flex h-10 w-10 items-center justify-center rounded-full surface-card"
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByDir("right")}
          className="flex h-10 w-10 items-center justify-center rounded-full surface-card"
          aria-label="Scroll right"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={ref}
        role="list"
        aria-label="Trending designs"
        className="flex cursor-grab gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 pl-1 pr-[18%] touch-pan-x select-none sm:pr-[12%] md:pr-8"
        style={{ WebkitOverflowScrolling: "touch" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          // After a real drag, block accidental link/button clicks
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
      >
        {designs.map((d) => (
          <div key={d.id} className="w-[240px] shrink-0 snap-start sm:w-[260px]" role="listitem">
            <DesignCard design={d} list={designs} />
          </div>
        ))}
        <div className="w-4 shrink-0 snap-end" aria-hidden />
      </div>
    </div>
  );
}
