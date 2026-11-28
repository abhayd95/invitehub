"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Warm light beam + capped dust sparkles inside the invite.
 * Pauses when off-screen or tab hidden.
 */
export default function Atmosphere({
  accent,
  active,
  scrollProgress = 0,
}: {
  accent: string;
  active: boolean;
  scrollProgress?: number;
}) {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visible = useRef(true);

  useEffect(() => {
    if (!active || reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(parent);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.4,
      s: 0.15 + Math.random() * 0.35,
      a: 0.15 + Math.random() * 0.45,
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent!.clientWidth;
      const h = parent!.clientHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function tick() {
      raf = requestAnimationFrame(tick);
      if (!visible.current || document.hidden || !ctx || !canvas) return;
      const w = parent!.clientWidth;
      const h = parent!.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y -= p.s * 0.002;
        if (p.y < -0.02) p.y = 1.02;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 220, 140, ${p.a})`;
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      io.disconnect();
    };
  }, [active, reduce]);

  if (!active || reduce) return null;

  const parallax = scrollProgress * 12;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `conic-gradient(from 200deg at 50% 20%, transparent, ${accent}22, transparent 40%)`,
          mixBlendMode: "soft-light",
          transform: `translateY(${parallax}px)`,
        }}
      />
      <div
        className="absolute left-1/2 top-0 h-[45%] w-[55%] -translate-x-1/2 opacity-50"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,220,140,0.35), rgba(255,200,80,0.08), transparent)",
          filter: "blur(18px)",
          mixBlendMode: "screen",
          transform: `translateY(${parallax * 0.5}px)`,
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
