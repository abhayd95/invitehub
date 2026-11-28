"use client";

import Link from "next/link";
import type { Design } from "@/data/designs";
import InviteThumb from "@/components/InviteThumb";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { usePreview } from "@/context/PreviewContext";
import { fromPriceChip } from "@/lib/config";
import { hasDevanagari } from "@/lib/design-theme";
import { designEnquiryMessage } from "@/lib/whatsapp";
import { getCategoryBySlug } from "@/data/categories";

interface DesignCardProps {
  design: Design;
  list?: Design[];
  index?: number;
  animateIn?: boolean;
}

/**
 * Showcase card — full-width phone preview + footer actions.
 */
export default function DesignCard({
  design,
  list,
  index = 0,
  animateIn = false,
}: DesignCardProps) {
  const { locale, t } = useLanguage();
  const { openPreview } = usePreview();
  const title = locale === "hi" ? design.titleHi : design.title;
  const cat = getCategoryBySlug(design.category);
  const catName = cat ? (locale === "hi" ? cat.nameHi : cat.name) : design.category;
  const orderMsg = designEnquiryMessage(locale, design, { type: "website" });
  const delay = Math.min(index % 8, 7) * 50;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[#f3eee6] shadow-[var(--shadow)] dark:bg-[var(--card)] ${
        animateIn ? "animate-card-in" : ""
      }`}
      style={animateIn ? { animationDelay: `${delay}ms` } : undefined}
    >
      {/* Phone mockup — compact, fills card */}
      <div className="relative px-3 pt-3 pb-0.5 sm:px-4 sm:pt-4">
        <div className="relative mx-auto w-full max-w-[180px] overflow-hidden rounded-[1.15rem] border-[4px] border-zinc-900 bg-zinc-900 shadow-md sm:max-w-[200px] sm:rounded-[1.25rem] sm:border-[5px]">
          <div
            className="absolute left-1/2 top-1 z-10 h-2 w-10 -translate-x-1/2 rounded-full bg-zinc-800 sm:top-1.5 sm:h-2.5 sm:w-12"
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-[0.85rem] bg-zinc-900 pt-2.5 sm:rounded-[1rem] sm:pt-3">
            <InviteThumb design={design} className="rounded-none" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
              <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-maroon shadow">
                {t("designs.preview") || "Preview"}
              </span>
            </div>
            <button
              type="button"
              className="absolute inset-0 z-[1]"
              aria-label={`Preview ${title}`}
              onClick={() => openPreview(design, list)}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 px-3 pb-3 pt-2 sm:gap-2 sm:px-4 sm:pb-4">
        <h3
          className={`font-heading text-sm font-semibold leading-snug line-clamp-2 sm:text-[15px] ${
            hasDevanagari(title) ? "font-deva" : ""
          }`}
        >
          {title}
        </h3>
        <p className="text-xs capitalize text-[var(--muted)]">
          {catName} · {t(`styles.${design.style}`)}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
            {fromPriceChip("website", locale)}
          </span>
          <span className="rounded-full bg-maroon/10 px-2 py-0.5 text-[10px] font-semibold text-maroon dark:bg-gold/15 dark:text-gold">
            {fromPriceChip("video", locale)}
          </span>
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-1 sm:flex-row">
          <button
            type="button"
            onClick={() => openPreview(design, list)}
            className="flex-1 rounded-full border border-[var(--card-border)] px-3 py-2 text-xs font-semibold transition hover:border-gold active:scale-[0.97]"
          >
            {t("designs.preview") || "Preview"}
          </button>
          <WhatsAppButton
            message={orderMsg}
            toBusiness
            variant="card"
            label={t("common.orderOnWhatsApp")}
            ariaLabel={`${t("common.orderOnWhatsApp")}: ${title}`}
            className="flex-1 !rounded-full"
          />
        </div>
        <Link href={`/request-invite?design=${design.id}&type=website`} className="sr-only">
          {t("designs.requestDesign")}
        </Link>
      </div>
    </article>
  );
}
