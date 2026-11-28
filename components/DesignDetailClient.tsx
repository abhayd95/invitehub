"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Design } from "@/data/designs";
import InvitePreview from "@/components/InvitePreview";
import DesignCard from "@/components/DesignCard";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { dualStartingLabel, fromPriceChip, getPublicSiteUrl, type InviteType } from "@/lib/config";
import { usePreview } from "@/context/PreviewContext";
import { getInviteTemplate, templateToEditor, type InviteEditorData } from "@/data/inviteTemplates";
import { applyDynamicSampleDates } from "@/lib/invite-data";
import { designEnquiryMessage, shareInviteMessage } from "@/lib/whatsapp";
import { burstOnElement, crackerBurst } from "@/lib/effects";
import VideoInvitePreview from "@/components/VideoInvitePreview";
import { Maximize2 } from "lucide-react";

const InviteWebsite = dynamic(() => import("@/components/invite/InviteWebsite"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-[var(--muted)]">Loading…</div>
  ),
});

interface DesignDetailClientProps {
  design: Design;
  categoryName: string;
  categorySlug: string;
  similar: Design[];
}

export default function DesignDetailClient({
  design,
  categoryName,
  categorySlug,
  similar,
}: DesignDetailClientProps) {
  const { t, locale } = useLanguage();
  const { openPreview } = usePreview();
  const title = locale === "hi" ? design.titleHi : design.title;
  const [editor, setEditor] = useState<InviteEditorData>(() =>
    templateToEditor(getInviteTemplate(design.category), locale)
  );
  const [inviteType, setInviteType] = useState<InviteType>("website");
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    const base = templateToEditor(getInviteTemplate(design.category), locale);
    const id = requestAnimationFrame(() => {
      setEditor(applyDynamicSampleDates(base, design.category, locale));
    });
    return () => cancelAnimationFrame(id);
  }, [design.category, locale]);

  const orderMsg = designEnquiryMessage(locale, design, { type: inviteType });
  const shareMsg = shareInviteMessage(locale, design, undefined, inviteType);
  const pageUrl = `${getPublicSiteUrl()}/design/${design.id}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[var(--muted)]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-maroon dark:hover:text-gold">
              {t("nav.home")}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/category/${categorySlug}`} className="hover:text-maroon dark:hover:text-gold">
              {categoryName}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="line-clamp-1 text-[var(--foreground)]" aria-current="page">
            {title}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        <ScrollReveal from="left">
          <button
            type="button"
            className="w-full text-left"
            onClick={() => openPreview(design, [design, ...similar])}
            aria-label={`Preview ${title}`}
          >
            <InvitePreview design={design} size="lg" />
          </button>
        </ScrollReveal>

        <ScrollReveal from="right" delay={100}>
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                {fromPriceChip("website", locale)}
              </span>
              <span className="rounded-full bg-maroon/10 px-2.5 py-1 text-xs font-bold text-maroon dark:bg-gold/15 dark:text-gold">
                {fromPriceChip("video", locale)}
              </span>
              <Link
                href={`/category/${categorySlug}`}
                className="rounded-full surface-card px-2.5 py-1 text-xs capitalize"
              >
                {categoryName}
              </Link>
              <span className="rounded-full surface-card px-2.5 py-1 text-xs">
                {t(`styles.${design.style}`)}
              </span>
            </div>

            <h1 className="font-heading text-3xl font-bold text-[var(--accent)] dark:text-gold md:text-4xl">
              {title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
              {design.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-maroon/5 px-2.5 py-1 text-xs text-[var(--muted)] dark:bg-gold/10"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <p className="mt-4 text-sm font-semibold text-maroon dark:text-gold">
              {dualStartingLabel(locale)}
            </p>

            <div className="mt-4 flex max-w-xs rounded-full border border-[var(--card-border)] bg-[var(--card)] p-1">
              {(["website", "video"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setInviteType(key)}
                  className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    inviteType === key
                      ? "bg-maroon text-gold-light dark:bg-gold dark:text-maroon-deep"
                      : "text-[var(--muted)]"
                  }`}
                  aria-pressed={inviteType === key}
                >
                  {key === "website" ? t("pricing.websiteTab") : t("pricing.videoTab")}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>*]:w-full sm:[&>*]:w-auto">
              <button
                type="button"
                className="rounded-full border border-[var(--card-border)] px-6 py-3.5 text-sm font-semibold hover:border-gold"
                onClick={() => openPreview(design, [design, ...similar])}
              >
                See as website
              </button>
              <Link
                href={`/request-invite?design=${design.id}&type=${inviteType}`}
                className="btn-maroon rounded-full px-6 py-3.5 text-center text-sm"
                onClick={(e) => crackerBurst(e.clientX, e.clientY)}
              >
                {t("designs.useDesign")}
              </Link>
              <Link
                href={`/request-invite?design=${design.id}&type=${inviteType}`}
                className="btn-gold rounded-full px-6 py-3.5 text-center text-sm"
              >
                {t("designs.requestDesign")}
              </Link>
              <WhatsAppButton
                message={orderMsg}
                toBusiness
                allowEdit
                label={t("common.orderOnWhatsApp")}
                ariaLabel={t("common.orderOnWhatsApp")}
                className="px-6 py-3.5"
                onOpen={(el) => burstOnElement(el)}
              />
            </div>

            <div className="mt-8 border-t border-[var(--card-border)] pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Share
              </p>
              <div className="flex flex-wrap gap-2">
                <WhatsAppButton
                  message={shareMsg}
                  toBusiness={false}
                  variant="soft"
                  label={t("common.shareOnWhatsApp")}
                  ariaLabel={t("common.shareOnWhatsApp")}
                />
                <button
                  type="button"
                  className="rounded-full surface-card px-4 py-2 text-sm hover:border-gold"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(pageUrl);
                      setLinkCopied(true);
                      window.setTimeout(() => setLinkCopied(false), 2000);
                    } catch {
                      /* ignore */
                    }
                  }}
                >
                  {linkCopied ? t("common.copied") : t("common.copyLink")}
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <section className="mt-16 md:mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <SectionHeading title="See it as a website" subtitle="Scroll inside each frame" align="left" className="mb-0" />
          <Link
            href={`/preview/${design.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-maroon underline underline-offset-4 dark:text-gold"
          >
            <Maximize2 className="h-4 w-4" />
            Open full screen
          </Link>
        </div>
        <div className="grid grid-cols-1 items-stretch justify-items-center gap-8 lg:grid-cols-[280px_1fr]">
          <div className="flex h-[min(68vh,560px)] w-full max-w-[280px] flex-col overflow-hidden rounded-[2rem] border-[8px] border-zinc-900 bg-zinc-900 shadow-xl sm:border-[10px]">
            <div className="mx-auto mt-2 mb-1 h-1.5 w-16 shrink-0 rounded-full bg-zinc-700" aria-hidden />
            <div className="min-h-0 flex-1 overflow-hidden rounded-[1.2rem] bg-white">
              {inviteType === "video" ? (
                <VideoInvitePreview design={design} data={editor} />
              ) : (
                <InviteWebsite design={design} data={editor} />
              )}
            </div>
          </div>
          <div className="hidden h-[min(70vh,560px)] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-zinc-600 bg-zinc-800 shadow-xl lg:flex">
            <div className="flex shrink-0 items-center gap-1.5 border-b border-zinc-700 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="min-h-0 flex-1 bg-white">
              {inviteType === "video" ? (
                <div className="mx-auto h-full max-w-[280px]">
                  <VideoInvitePreview design={design} data={editor} />
                </div>
              ) : (
                <InviteWebsite design={design} data={editor} />
              )}
            </div>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="mt-16 md:mt-24">
          <SectionHeading title={t("sections.similar")} align="left" />
          <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((d) => (
              <DesignCard key={d.id} design={d} list={[design, ...similar]} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
