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
 * Showcase card — phone mockup, prices, and stacked actions that stay readable.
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
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-[var(--shadow)] transition-shadow hover:shadow-lg ${
        animateIn ? "animate-card-in" : ""
      }`}
      style={animateIn ? { animationDelay: `${delay}ms` } : undefined}
    >
      <div className="relative bg-[#f3eee6] px-4 pt-4 pb-3 dark:bg-black/20">
        <div className="relative mx-auto w-full max-w-[168px] overflow-hidden rounded-[1.2rem] border-[5px] border-zinc-900 bg-zinc-900 shadow-md">
          <div
            className="absolute left-1/2 top-1.5 z-10 h-2 w-11 -translate-x-1/2 rounded-full bg-zinc-800"
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-[0.9rem] bg-zinc-900 pt-3">
            <InviteThumb design={design} className="rounded-none" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/25 group-hover:opacity-100">
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-maroon shadow">
                {t("designs.preview")}
              </span>
            </div>
            <button
              type="button"
              className="absolute inset-0 z-[1]"
              aria-label={`Preview ${title}`}
              onClick={(e) => {
                e.stopPropagation();
                openPreview(design, list);
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-3.5 pb-3.5 pt-3">
        <div className="min-w-0">
          <h3
            className={`font-heading text-[15px] font-semibold leading-snug line-clamp-2 ${
              hasDevanagari(title) ? "font-deva" : ""
            }`}
          >
            <Link
              href={`/design/${design.id}`}
              className="transition hover:text-maroon dark:hover:text-gold"
              onClick={(e) => e.stopPropagation()}
            >
              {title}
            </Link>
          </h3>
          <p className="mt-1 text-xs capitalize text-[var(--muted)]">
            {catName} · {t(`styles.${design.style}`)}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-950 dark:bg-amber-900/40 dark:text-amber-200">
            {fromPriceChip("website", locale)}
          </span>
          <span className="inline-flex items-center rounded-full bg-maroon/10 px-2.5 py-1 text-[11px] font-semibold text-maroon dark:bg-gold/15 dark:text-gold">
            {fromPriceChip("video", locale)}
          </span>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openPreview(design, list);
            }}
            className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--background)] px-2 text-xs font-semibold transition hover:border-gold hover:text-maroon active:scale-[0.98] dark:hover:text-gold"
          >
            {t("designs.preview")}
          </button>
          <WhatsAppButton
            message={orderMsg}
            toBusiness
            variant="card"
            label={t("common.orderShort")}
            ariaLabel={`${t("common.orderOnWhatsApp")}: ${title}`}
            className="h-10 w-full px-2"
          />
        </div>

        <Link href={`/request-invite?design=${design.id}&type=website`} className="sr-only">
          {t("designs.requestDesign")}
        </Link>
      </div>
    </article>
  );
}
