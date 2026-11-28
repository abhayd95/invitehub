"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { Design } from "@/data/designs";
import type { InviteEditorData } from "@/data/inviteTemplates";
import { getInviteTemplate } from "@/data/inviteTemplates";
import { useLanguage } from "@/context/LanguageContext";

interface VideoInvitePreviewProps {
  design: Design;
  data: InviteEditorData;
  /** Optional real mp4 under /public/videos/ */
  videoSrc?: string;
  className?: string;
}

const SCENE_MS = 3200;
const TOTAL_SCENES = 6;

/**
 * Code-generated 9:16 “video invite” — Stories-style progress, Ken Burns, no mp4 required.
 */
export default function VideoInvitePreview({
  design,
  data,
  videoSrc,
  className = "",
}: VideoInvitePreviewProps) {
  const { locale } = useLanguage();
  const hi = locale === "hi";
  const tpl = getInviteTemplate(design.category);
  const reduce = useReducedMotion();
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useRef(true);
  const { theme } = design;

  const names = data.names || (hi ? tpl.namesHi : tpl.names);
  const scenes = [
    { label: hi ? "शीर्षक" : "Title", body: names },
    { label: hi ? "तारीख" : "Date", body: `${data.dateLabel}\n${data.timeLabel}` },
    { label: hi ? "स्थान" : "Venue", body: `${data.venue}\n${data.city}` },
    {
      label: hi ? "कार्यक्रम" : "Schedule",
      body: tpl.schedule
        .slice(0, 2)
        .map((s) => `${s.time} · ${hi ? s.titleHi : s.title}`)
        .join("\n"),
    },
    {
      label: hi ? "संदेश" : "Blessing",
      body: data.message || (hi ? tpl.aboutHi : tpl.about),
    },
    {
      label: hi ? "मिलते हैं" : "See you there",
      body: data.host || (hi ? tpl.hostHi : tpl.host),
    },
  ];

  function go(dir: 1 | -1) {
    setScene((s) => (s + dir + TOTAL_SCENES) % TOTAL_SCENES);
    setProgress(0);
  }

  // Autoplay scenes
  useEffect(() => {
    if (!playing || reduce || videoSrc) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      if (!inView.current || document.hidden) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(1, (now - start) / SCENE_MS);
      setProgress(p);
      if (p >= 1) {
        setScene((s) => (s + 1) % TOTAL_SCENES);
        setProgress(0);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, scene, reduce, videoSrc]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting;
      if (!e.isIntersecting) setPlaying(false);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    function onVis() {
      if (document.hidden) setPlaying(false);
    }
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const bg = `linear-gradient(165deg, ${theme.gradientFrom}, ${theme.gradientVia ?? theme.gradientFrom}, ${theme.gradientTo})`;

  if (videoSrc) {
    return (
      <div ref={rootRef} className={`relative aspect-[9/16] w-full overflow-hidden bg-black ${className}`}>
        <video
          src={videoSrc}
          poster=""
          controls
          playsInline
          muted={muted}
          loop
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const current = scenes[scene]!;

  return (
    <div
      ref={rootRef}
      className={`relative aspect-[9/16] w-full select-none overflow-hidden ${className}`}
      style={{ background: bg, color: theme.textColor }}
    >
      {/* Stories progress */}
      <div className="absolute inset-x-0 top-0 z-20 flex gap-1 px-2 pt-2">
        {scenes.map((_, i) => (
          <div key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full bg-white transition-[width] duration-100"
              style={{
                width: i < scene ? "100%" : i === scene ? `${progress * 100}%` : "0%",
              }}
            />
          </div>
        ))}
      </div>

      {/* Tap zones */}
      <button
        type="button"
        className="absolute inset-y-0 left-0 z-10 w-1/3"
        aria-label="Previous scene"
        onClick={() => go(-1)}
      />
      <button
        type="button"
        className="absolute inset-y-0 right-0 z-10 w-1/3"
        aria-label="Next scene"
        onClick={() => go(1)}
      />

      {/* Scene content with Ken Burns */}
      <div
        key={scene}
        className="flex h-full flex-col items-center justify-center px-8 text-center animate-card-in"
        style={{
          transform: reduce ? undefined : `scale(${1 + progress * 0.06})`,
          transition: "transform 0.1s linear",
        }}
      >
        <p
          className="mb-3 text-[10px] uppercase tracking-[0.3em] opacity-70"
          style={{ color: theme.accentColor }}
        >
          {current.label}
        </p>
        <p
          className="font-heading whitespace-pre-line text-balance text-2xl font-bold leading-snug sm:text-3xl"
          style={{ color: theme.accentColor, overflowWrap: "normal" }}
        >
          {current.body}
        </p>
        <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute text-lg"
              style={{
                color: theme.accentColor,
                left: `${15 + i * 30}%`,
                top: `${20 + (i % 2) * 40}%`,
              }}
            >
              ✦
            </span>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2 bg-gradient-to-t from-black/50 to-transparent px-3 pb-3 pt-8 text-white">
        <button
          type="button"
          className="rounded-full bg-white/15 p-2 backdrop-blur"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <span className="text-[10px] font-medium opacity-90">Sample ~{Math.round((TOTAL_SCENES * SCENE_MS) / 1000)}s</span>
        <button
          type="button"
          className="rounded-full bg-white/15 p-2 backdrop-blur"
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={() => setMuted((m) => !m)}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
