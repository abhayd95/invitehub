"use client";

import { useReducedMotion } from "framer-motion";
import { getTrendingDesigns, DESIGNS, type Design } from "@/data/designs";
import InviteThumb from "@/components/InviteThumb";
import { usePreview } from "@/context/PreviewContext";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

/** Dual-row seamless marquee — fixed thumb size, no clipping / extra width. */
export default function LiveExamples() {
  const { openPreview } = usePreview();
  const { t, locale } = useLanguage();
  const reduce = useReducedMotion();
  const row1 = getTrendingDesigns(12);
  const row2 = [...DESIGNS].sort((a, b) => a.popularity - b.popularity).slice(0, 12);
  const all = [...row1, ...row2];

  return (
    <section className="overflow-x-clip overflow-y-visible py-16 md:py-24">
      <div className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading title={t("sections.liveExamples")} subtitle={t("sections.liveExamplesSub")} />
        </ScrollReveal>
      </div>

      {reduce ? (
        <div className="flex gap-4 overflow-x-auto px-4 pb-2 no-scrollbar">
          {row1.map((d) => (
            <MarqueeCard
              key={d.id}
              design={d}
              locale={locale}
              onOpen={() => openPreview(d, all)}
            />
          ))}
        </div>
      ) : (
        <>
          <MarqueeRow
            designs={row1}
            reverse={false}
            speed="38s"
            locale={locale}
            onOpen={(d) => openPreview(d, all)}
          />
          <div className="h-4" />
          <MarqueeRow
            designs={row2}
            reverse
            speed="46s"
            locale={locale}
            onOpen={(d) => openPreview(d, all)}
          />
        </>
      )}
    </section>
  );
}

function MarqueeRow({
  designs,
  reverse,
  speed,
  locale,
  onOpen,
}: {
  designs: Design[];
  reverse?: boolean;
  speed: string;
  locale: "en" | "hi";
  onOpen: (d: Design) => void;
}) {
  const doubled = [...designs, ...designs];
  return (
    <div
      className="group relative overflow-hidden"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
      }}
    >
      <div
        className={`flex w-max gap-4 px-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"} group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]`}
        style={{ animationDuration: speed }}
      >
        {doubled.map((d, i) => (
          <MarqueeCard
            key={`${d.id}-${i}`}
            design={d}
            locale={locale}
            onOpen={() => onOpen(d)}
          />
        ))}
      </div>
    </div>
  );
}

function MarqueeCard({
  design,
  locale,
  onOpen,
}: {
  design: Design;
  locale: "en" | "hi";
  onOpen: () => void;
}) {
  const title = locale === "hi" ? design.titleHi : design.title;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-40 shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-[var(--card-border)] transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-gold sm:w-[200px]"
      aria-label={title}
    >
      <InviteThumb design={design} eager className="rounded-2xl" />
    </button>
  );
}
