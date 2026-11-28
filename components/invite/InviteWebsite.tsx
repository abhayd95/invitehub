"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Design } from "@/data/designs";
import {
  getInviteTemplate,
  type InviteEditorData,
  type InviteTemplate,
} from "@/data/inviteTemplates";
import {
  DRESS_CODE_CATEGORIES,
  getGalleryLayout,
  getLightboxEffect,
  getOpeningType,
} from "@/data/invitePresentation";
import { getCategoryMusic } from "@/data/inviteMusic";
import { getDesignIcon } from "@/lib/design-theme";
import { PreviewIcon } from "@/lib/icons";
import { SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "@/context/LanguageContext";
import ContainerReveal from "@/components/invite/ContainerReveal";
import { CATEGORY_SCENES, getImages } from "@/lib/images";
import { computeCountdown, parseInviteDate } from "@/lib/dates";
import { crackerBurst, confettiCannon, fireworks } from "@/lib/effects";
import OpeningScene from "@/components/invite/openings/OpeningScene";
import MusicButton, { startInviteMusic } from "@/components/invite/MusicButton";
import Atmosphere from "@/components/invite/Atmosphere";
import ScheduleSection from "@/components/invite/sections/ScheduleSection";
import VenueSection from "@/components/invite/sections/VenueSection";
import DressCodeSection from "@/components/invite/sections/DressCodeSection";
import RsvpSection from "@/components/invite/sections/RsvpSection";
import PhotoSection from "@/components/invite/sections/PhotoSection";
import InviteGallery from "@/components/invite/gallery/InviteGallery";

export interface InviteWebsiteProps {
  design: Design;
  data: InviteEditorData;
  fullscreen?: boolean;
  bottomPad?: boolean;
  className?: string;
  /** Lightweight mode — no timers/maps/audio/lightbox */
  thumbnail?: boolean;
  scrollMarker?: boolean;
}

function useCountdown(iso: string, dateLabel: string, enabled: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [enabled]);

  const target = useMemo(() => {
    const parsed = parseInviteDate(iso) || parseInviteDate(dateLabel);
    return parsed ? parsed.getTime() : NaN;
  }, [iso, dateLabel]);

  if (Number.isNaN(target)) {
    return { status: "past" as const, dateLabel };
  }
  return computeCountdown(target, now, dateLabel);
}

/**
 * Complete scrollable mini invitation website, themed by design.
 */
export default function InviteWebsite({
  design,
  data: dataProp,
  fullscreen = false,
  bottomPad = false,
  className = "",
  thumbnail = false,
  scrollMarker = false,
}: InviteWebsiteProps) {
  const { locale } = useLanguage();
  const hi = locale === "hi";
  const tpl = getInviteTemplate(design.category);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [opened, setOpened] = useState(thumbnail || !!reduce);
  const [scrollProgress, setScrollProgress] = useState(0);
  const data = dataProp;

  const openingType = getOpeningType(design.category, design.id);
  const galleryLayout = getGalleryLayout(design.category, design.id);
  const lightboxEffect = getLightboxEffect(design.category, design.id);
  const musicSrc = data.musicSrc || getCategoryMusic(design.category);

  const countdown = useCountdown(data.dateISO, data.dateLabel, !thumbnail && opened);
  const icon = getDesignIcon(design);
  const { theme } = design;

  // Card / embedded: auto-open 1.2s. Fullscreen: tap only.
  const autoOpen = !fullscreen && !thumbnail && !reduce;

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || thumbnail) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setScrollProgress(max > 0 ? el.scrollTop / max : 0);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [thumbnail, opened]);

  function openInvite() {
    if (opened) return;
    setOpened(true);
    if (reduce || thumbnail) return;
    startInviteMusic(musicSrc);
    const festive = ["wedding", "festival", "birthday", "party", "engagement"].includes(
      design.category
    );
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 3;
    crackerBurst(cx, cy);
    confettiCannon();
    if (festive) fireworks({ intensity: "soft" });
  }

  const mapsQuery = encodeURIComponent(data.address || data.venue || tpl.mapsQuery);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const embedUrl = `https://maps.google.com/maps?q=${mapsQuery}&output=embed`;

  const accent = theme.accentColor;
  const bg = `linear-gradient(165deg, ${theme.gradientFrom}, ${theme.gradientVia ?? theme.gradientFrom}, ${theme.gradientTo})`;
  const gallery = getImages(
    design.category,
    hi ? tpl.galleryLabelsHi : tpl.galleryLabels
  );
  const scenes = CATEGORY_SCENES[design.category] ?? CATEGORY_SCENES.wedding!;
  const palette = data.palette?.length ? data.palette : design.colors;
  const names = data.names || (hi ? tpl.namesHi : tpl.names);

  return (
    <div
      ref={scrollRef}
      data-preview-scroll={scrollMarker ? "true" : undefined}
      className={`relative overflow-y-auto overflow-x-hidden ${
        fullscreen ? "h-full min-h-0" : "h-full"
      } ${bottomPad ? "pb-28" : ""} ${className}`}
      style={{ background: theme.gradientTo, color: theme.textColor }}
    >
      {!thumbnail && opened && (
        <div
          className="sticky top-0 z-20 h-0.5 origin-left bg-current transition-transform"
          style={{
            color: accent,
            transform: `scaleX(${scrollProgress})`,
            opacity: 0.7,
          }}
          aria-hidden
        />
      )}

      {!opened && !thumbnail && (
        <OpeningScene
          type={openingType}
          category={design.category}
          names={names}
          accent={accent}
          gradient={bg}
          hi={hi}
          autoOpen={autoOpen}
          onOpen={openInvite}
        />
      )}

      <motion.div
        initial={false}
        animate={opened || thumbnail ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.55 }}
        className={opened || thumbnail ? "relative" : "pointer-events-none invisible"}
      >
        {!thumbnail && opened && (
          <Atmosphere accent={accent} active={!reduce} scrollProgress={scrollProgress} />
        )}

        <section
          className="relative flex min-h-[70%] flex-col items-center justify-center px-6 py-16 text-center"
          style={{ background: bg }}
        >
          <Ornaments accent={accent} category={design.category} reduce={!!reduce || thumbnail} />
          <span style={{ color: accent }} className="mb-3">
            <PreviewIcon name={icon} className="h-8 w-8" />
          </span>
          <NameReveal text={names} accent={accent} reduce={!!reduce || thumbnail} />
          <p className="mt-3 text-sm opacity-80 text-balance">
            {data.dateLabel} · {data.city || (hi ? tpl.cityHi : tpl.city)}
          </p>
          <p className="mt-1 text-xs opacity-60">{hi ? tpl.subtitleHi : tpl.subtitle}</p>
          {!thumbnail && (
            <p className="mt-8 text-[10px] uppercase tracking-[0.25em] opacity-50">Scroll</p>
          )}
        </section>

        <section className="px-5 py-10" style={{ background: theme.gradientFrom }}>
          <ContainerReveal scrollRoot={scrollRef}>
            <p className="text-center text-xs uppercase tracking-widest opacity-60">
              {countdown.status === "past"
                ? hi
                  ? "मनाया गया"
                  : "Celebrated on"
                : countdown.status === "today"
                  ? hi
                    ? "आज!"
                    : "Today!"
                  : hi
                    ? "उत्सव शुरू होने में"
                    : "The Celebration Begins In"}
            </p>
            <p className="mt-1 text-center text-sm opacity-80">{data.dateLabel}</p>
            <p className="text-center text-xs opacity-70">{data.timeLabel}</p>

            {countdown.status === "live" ? (
              <div className="mt-6 grid grid-cols-4 gap-1.5 text-center sm:gap-2">
                {(
                  [
                    [countdown.days, hi ? "दिन" : "Days"],
                    [countdown.hours, hi ? "घंटे" : "Hrs"],
                    [countdown.mins, hi ? "मिनट" : "Min"],
                    [countdown.secs, hi ? "सेकंड" : "Sec"],
                  ] as const
                ).map(([n, label]) => (
                  <div
                    key={label}
                    className="rounded-xl border px-2 py-3"
                    style={{ borderColor: `${accent}55`, background: `${accent}14` }}
                  >
                    <p className="font-heading text-lg font-bold tabular-nums sm:text-2xl" style={{ color: accent }}>
                      {String(n).padStart(2, "0")}
                    </p>
                    <p className="text-[10px] opacity-70">{label}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-center font-heading text-2xl font-bold" style={{ color: accent }}>
                {countdown.status === "today"
                  ? hi
                    ? "आज!"
                    : "Today!"
                  : `${hi ? "मनाया गया" : "Celebrated on"} ${countdown.dateLabel}`}
              </p>
            )}
          </ContainerReveal>
        </section>

        <SectionBlock
          scrollRoot={scrollRef}
          title={hi ? tpl.aboutTitleHi : tpl.aboutTitle}
          accent={accent}
          bg={theme.gradientTo}
        >
          <p className="text-sm leading-relaxed opacity-85">
            {data.message || (hi ? tpl.aboutHi : tpl.about)}
          </p>
        </SectionBlock>

        {!thumbnail && (
          <SectionBlock
            scrollRoot={scrollRef}
            title={hi ? "एक झलक" : "A moment"}
            accent={accent}
            bg={theme.gradientFrom}
          >
            <PhotoSection accent={accent} hi={hi} category={design.category} />
          </SectionBlock>
        )}

        <SectionBlock
          scrollRoot={scrollRef}
          title={hi ? "कार्यक्रम" : "Schedule of Events"}
          accent={accent}
          bg={theme.gradientTo}
        >
          <ScheduleSection
            schedule={tpl.schedule}
            accent={accent}
            hi={hi}
            category={design.category}
            scrollRoot={scrollRef}
          />
        </SectionBlock>

        <SectionBlock
          scrollRoot={scrollRef}
          title={hi ? "स्थान" : "Location"}
          accent={accent}
          bg={theme.gradientFrom}
        >
          <VenueSection
            venue={data.venue}
            address={data.address}
            city={data.city}
            accent={accent}
            surface={theme.gradientFrom}
            mapsUrl={mapsUrl}
            embedUrl={embedUrl}
            thumbnail={thumbnail}
            hi={hi}
            category={design.category}
          />
        </SectionBlock>

        {DRESS_CODE_CATEGORIES.has(design.category) && (
          <SectionBlock
            scrollRoot={scrollRef}
            title={hi ? "ड्रेस कोड" : "Dress Code"}
            accent={accent}
            bg={theme.gradientTo}
          >
            <DressCodeSection
              accent={accent}
              hi={hi}
              category={design.category}
              palette={palette}
            />
          </SectionBlock>
        )}

        <SectionBlock
          scrollRoot={scrollRef}
          title={hi ? "गैलरी" : "Gallery"}
          accent={accent}
          bg={theme.gradientFrom}
        >
          {/* Phone-narrow: always 2-col grid so tiles fill the device frame */}
          <InviteGallery
            images={gallery}
            scenes={scenes}
            layout={fullscreen ? galleryLayout : "masonry"}
            lightboxEffect={lightboxEffect}
            accent={accent}
            from={theme.gradientFrom}
            to={theme.gradientTo}
            scrollRoot={scrollRef}
            thumbnail={thumbnail}
          />
        </SectionBlock>

        {!thumbnail && (
          <SectionBlock
            scrollRoot={scrollRef}
            title={hi ? tpl.rsvpTitleHi : tpl.rsvpTitle}
            accent={accent}
            bg={theme.gradientTo}
          >
            <RsvpSection
              accent={accent}
              textColor={theme.textColor}
              surface={theme.gradientFrom}
              hi={hi}
              category={design.category}
              hostWhatsApp={data.hostWhatsApp}
              eventNames={names}
            />
          </SectionBlock>
        )}

        <footer
          className={`relative z-[2] px-5 py-10 text-center ${bottomPad ? "pb-8" : ""}`}
          style={{ background: bg }}
        >
          <p className="font-script text-2xl" style={{ color: accent }}>
            {hi ? "मिलते हैं!" : "Hope to see you there!"}
          </p>
          <p className="mt-2 font-heading text-base font-semibold opacity-90 text-balance">
            {names}
          </p>
          <p className="mt-2 text-xs opacity-70">{data.host || (hi ? tpl.hostHi : tpl.host)}</p>
          {data.message && <p className="mt-2 text-xs italic opacity-80">&ldquo;{data.message}&rdquo;</p>}
          <p className="mt-6 text-xs opacity-70">
            Made with{" "}
            <Link href="/" className="underline underline-offset-2" style={{ color: accent }}>
              {SITE_CONFIG.name}
            </Link>
          </p>
        </footer>
      </motion.div>

      {!thumbnail && opened && (
        <MusicButton src={musicSrc} enabled={opened && !thumbnail} lifted={bottomPad} />
      )}
    </div>
  );
}

function Ornaments({
  accent,
  category,
  reduce,
}: {
  accent: string;
  category: string;
  reduce: boolean;
}) {
  const rising = category === "birthday" || category === "party";
  const diya = category === "festival" || category === "ceremony";
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          className="absolute text-lg opacity-40"
          style={{
            color: accent,
            left: `${10 + i * 22}%`,
            top: `${12 + (i % 2) * 60}%`,
          }}
          aria-hidden
          animate={
            reduce
              ? undefined
              : rising
                ? { y: [20, -10, 20], opacity: [0.25, 0.55, 0.25] }
                : { y: [-6, 8, -6], opacity: [0.3, 0.55, 0.3] }
          }
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
        >
          {rising ? "○" : diya ? "◉" : "✦"}
        </motion.span>
      ))}
    </>
  );
}

function NameReveal({
  text,
  accent,
  reduce,
}: {
  text: string;
  accent: string;
  reduce: boolean;
}) {
  const words = text.split(/(\s+)/);
  return (
    <h1
      className="font-heading font-bold leading-tight text-balance"
      style={{
        color: accent,
        overflowWrap: "normal",
        fontSize: "clamp(1.35rem, 6vw, 2.25rem)",
      }}
    >
      {words.map((word, wi) => {
        if (/^\s+$/.test(word)) {
          return <span key={`sp-${wi}`}>{" "}</span>;
        }
        if (reduce) {
          return (
            <span key={`w-${wi}`} className="inline-block max-w-full" style={{ overflowWrap: "anywhere" }}>
              {word}
            </span>
          );
        }
        return (
          <span key={`w-${wi}`} className="inline-block max-w-full" style={{ overflowWrap: "anywhere" }}>
            {word.split("").map((ch, i) => (
              <motion.span
                key={`${wi}-${i}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.03 * (wi * 4 + i), duration: 0.25 }}
                className="inline-block"
              >
                {ch}
              </motion.span>
            ))}
          </span>
        );
      })}
    </h1>
  );
}

function SectionBlock({
  children,
  title,
  accent,
  bg,
  scrollRoot,
}: {
  children: React.ReactNode;
  title: string;
  accent: string;
  bg: string;
  scrollRoot: React.RefObject<Element | null>;
}) {
  return (
    <section className="relative z-[2] px-5 py-10" style={{ background: bg }}>
      <ContainerReveal scrollRoot={scrollRoot}>
        <h2 className="font-heading mb-5 text-center text-xl font-semibold" style={{ color: accent }}>
          {title}
        </h2>
      </ContainerReveal>
      {children}
    </section>
  );
}

export function buildEditorFromTemplate(tpl: InviteTemplate, locale: "en" | "hi"): InviteEditorData {
  const hi = locale === "hi";
  return {
    names: hi ? tpl.namesHi : tpl.names,
    dateLabel: hi ? tpl.dateLabelHi : tpl.dateLabel,
    timeLabel: hi ? tpl.timeLabelHi : tpl.timeLabel,
    venue: hi ? tpl.venueHi : tpl.venue,
    address: hi ? tpl.addressHi : tpl.address,
    city: hi ? tpl.cityHi : tpl.city,
    host: hi ? tpl.hostHi : tpl.host,
    message: "",
    dateISO: tpl.dateISO,
  };
}
