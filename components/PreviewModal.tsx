"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  Monitor,
  Smartphone,
  Tablet,
  X,
  Maximize2,
} from "lucide-react";
import { usePreview } from "@/context/PreviewContext";
import { useLanguage } from "@/context/LanguageContext";
import { dualStartingLabel, startingPriceLabel, type InviteType } from "@/lib/config";
import { getInviteTemplate, templateToEditor, type InviteEditorData } from "@/data/inviteTemplates";
import WhatsAppButton from "@/components/WhatsAppButton";
import { customizedOrderMessage, shareInviteMessage } from "@/lib/whatsapp";
import { applyDynamicSampleDates, syncDateFields } from "@/lib/invite-data";
import { burstOnElement } from "@/lib/effects";
import VideoInvitePreview from "@/components/VideoInvitePreview";

const InviteWebsite = dynamic(() => import("@/components/invite/InviteWebsite"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-[#faf7f2] text-sm text-zinc-500">
      Loading invite…
    </div>
  ),
});

type DeviceView = "phone" | "tablet" | "desktop";

export default function PreviewModal() {
  const { isOpen, design, closePreview, goNext, goPrev, hasNext, hasPrev } = usePreview();
  const { t, locale } = useLanguage();
  const [view, setView] = useState<DeviceView>("phone");
  const [menuOpen, setMenuOpen] = useState(false);
  const [inviteType, setInviteType] = useState<InviteType>("website");
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const menuId = useId();
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const seedEditor = useMemo(() => {
    if (!design) return null;
    const defaults = templateToEditor(getInviteTemplate(design.category), locale);
    let seeded = applyDynamicSampleDates(defaults, design.category, locale);
    try {
      const raw = sessionStorage.getItem("invitehub-free-preview-draft");
      if (raw) {
        const draft = JSON.parse(raw) as {
          designId?: string;
          names?: string;
          date?: string;
          time?: string;
          venue?: string;
          address?: string;
          city?: string;
        };
        if (draft.designId === design.id) {
          seeded = {
            ...seeded,
            names: draft.names?.trim() || seeded.names,
            dateLabel: draft.date?.trim() || seeded.dateLabel,
            timeLabel: draft.time?.trim() || seeded.timeLabel,
            venue: draft.venue?.trim() || seeded.venue,
            address:
              [draft.address, draft.city].filter(Boolean).join(", ").trim() || seeded.address,
          };
        }
      }
    } catch {
      /* ignore */
    }
    return seeded;
  }, [design, locale]);

  const [editor, setEditor] = useState<InviteEditorData | null>(null);
  const activeEditor = editor ?? seedEditor;

  useEffect(() => {
    if (!isOpen || !seedEditor) {
      if (!isOpen) setEditor(null);
      return;
    }
    setEditor(seedEditor);
  }, [isOpen, seedEditor]);

  useEffect(() => {
    if (!isOpen) return;
    setMenuOpen(false);
    setInviteType("website");
    setView("phone");
  }, [isOpen, design?.id]);

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        if (menuOpen) {
          setMenuOpen(false);
          return;
        }
        closePreview();
      }
      if (e.key === "ArrowRight" && !menuOpen) goNext();
      if (e.key === "ArrowLeft" && !menuOpen) goPrev();
    },
    [isOpen, menuOpen, closePreview, goNext, goPrev]
  );

  useEffect(() => {
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onKey]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!isOpen || !design || !activeEditor) return null;

  const title = locale === "hi" ? design.titleHi : design.title;
  const qs = new URLSearchParams({
    names: activeEditor.names,
    date: activeEditor.dateLabel,
    venue: activeEditor.venue,
  }).toString();
  const orderMsg = customizedOrderMessage(locale, design, activeEditor, inviteType);
  const shareMsg = shareInviteMessage(locale, design, activeEditor, inviteType);
  const immersive = view === "phone";

  function patch(partial: Partial<InviteEditorData>) {
    setEditor((prev) => {
      if (!prev) return prev;
      return { ...prev, ...syncDateFields(partial) };
    });
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="relative flex h-[100dvh] w-full max-w-[100vw] flex-col outline-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={(e) => {
              if (menuOpen) return;
              const target = e.target as Element | null;
              if (target?.closest("button, a, input, textarea, select, [data-preview-scroll]")) {
                touchStart.current = null;
                return;
              }
              touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }}
            onTouchEnd={(e) => {
              if (menuOpen || !touchStart.current) return;
              const dx = e.changedTouches[0].clientX - touchStart.current.x;
              const dy = e.changedTouches[0].clientY - touchStart.current.y;
              touchStart.current = null;
              if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
              if (dx > 0) goPrev();
              else goNext();
            }}
          >
            {/* Top chrome — title + compact menu + close */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between gap-2 px-3 pt-[max(0.65rem,env(safe-area-inset-top))] sm:px-4">
              <div className="pointer-events-none min-w-0 max-w-[48%] rounded-full bg-black/40 px-3 py-1.5 text-white backdrop-blur-md sm:max-w-[55%]">
                <h2 id={titleId} className="truncate font-heading text-xs font-semibold sm:text-sm">
                  {title}
                </h2>
                <p className="truncate text-[10px] text-gold/90 sm:text-[11px]">
                  {startingPriceLabel(locale, inviteType)}
                </p>
              </div>
              <div className="pointer-events-auto flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white shadow-lg backdrop-blur-md transition hover:bg-black/70"
                  aria-label={t("designs.menu")}
                  aria-expanded={menuOpen}
                  aria-controls={menuId}
                >
                  <Menu className="h-4 w-4" strokeWidth={2.25} />
                </button>
                <button
                  type="button"
                  onClick={closePreview}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white shadow-lg backdrop-blur-md transition hover:bg-black/70"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Full-screen invite (phone) or framed (tablet/desktop) */}
            <div
              className={`relative flex min-h-0 flex-1 overflow-hidden ${
                immersive
                  ? "items-stretch justify-stretch p-0"
                  : "items-center justify-center px-3 pb-4 pt-[calc(4.25rem+env(safe-area-inset-top))] sm:px-6"
              }`}
            >
              <button
                type="button"
                onClick={goPrev}
                disabled={!hasPrev}
                className={`absolute top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md transition hover:bg-black/55 disabled:opacity-20 ${
                  immersive ? "left-2" : "left-1 sm:left-3 sm:h-10 sm:w-10"
                }`}
                aria-label="Previous"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!hasNext}
                className={`absolute top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md transition hover:bg-black/55 disabled:opacity-20 ${
                  immersive ? "right-2" : "right-1 sm:right-3 sm:h-10 sm:w-10"
                }`}
                aria-label="Next"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div
                data-preview-scroll
                className={
                  immersive
                    ? "h-full w-full"
                    : view === "tablet"
                      ? "h-full max-h-full w-full max-w-[480px]"
                      : "h-full max-h-full w-full max-w-[920px]"
                }
              >
                {immersive ? (
                  <div className="h-full w-full overflow-hidden bg-white">
                    {inviteType === "video" ? (
                      <VideoInvitePreview design={design} data={activeEditor} />
                    ) : (
                      <InviteWebsite design={design} data={activeEditor} fullscreen className="h-full" />
                    )}
                  </div>
                ) : (
                  <DeviceFrame view={view} className="h-full w-full">
                    {inviteType === "video" ? (
                      <VideoInvitePreview design={design} data={activeEditor} />
                    ) : (
                      <InviteWebsite design={design} data={activeEditor} className="h-full" />
                    )}
                  </DeviceFrame>
                )}
              </div>
            </div>

            {/* Compact bottom sheet */}
            <AnimatePresence>
              {menuOpen && (
                <>
                  <motion.button
                    type="button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-40 bg-black/50"
                    aria-label="Close menu"
                    onClick={() => setMenuOpen(false)}
                  />
                  <motion.div
                    id={menuId}
                    role="dialog"
                    aria-label="Preview controls"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 32, stiffness: 360 }}
                    className="absolute inset-x-0 bottom-0 z-50 max-h-[min(58dvh,520px)] overflow-y-auto rounded-t-2xl border-t border-white/10 bg-zinc-950/98 text-white shadow-2xl backdrop-blur-xl"
                  >
                    <div className="sticky top-0 z-10 border-b border-white/10 bg-zinc-950/95 px-4 pb-3 pt-2 backdrop-blur">
                      <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-white/25" aria-hidden />
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{title}</p>
                          <p className="text-[11px] text-white/45">{startingPriceLabel(locale, inviteType)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setMenuOpen(false)}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/15"
                          aria-label="Close menu"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4 px-4 py-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
                      <div className="flex rounded-full border border-white/12 bg-white/5 p-0.5">
                        {(["website", "video"] as const).map((key) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setInviteType(key)}
                            className={`flex-1 rounded-full px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                              inviteType === key
                                ? "bg-gold text-maroon-deep"
                                : "text-white/65 hover:text-white"
                            }`}
                            aria-pressed={inviteType === key}
                          >
                            {key === "website" ? t("pricing.websiteTab") : t("pricing.videoTab")}
                          </button>
                        ))}
                      </div>

                      <div className="hidden gap-2 sm:flex">
                        <DeviceBtn active={view === "phone"} onClick={() => setView("phone")} label="Phone">
                          <Smartphone className="h-4 w-4" />
                        </DeviceBtn>
                        <DeviceBtn active={view === "tablet"} onClick={() => setView("tablet")} label="Tablet">
                          <Tablet className="h-4 w-4" />
                        </DeviceBtn>
                        <DeviceBtn active={view === "desktop"} onClick={() => setView("desktop")} label="Desktop">
                          <Monitor className="h-4 w-4" />
                        </DeviceBtn>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href={`/request-invite?design=${design.id}&type=${inviteType}`}
                          className="btn-maroon col-span-2 rounded-full px-4 py-2.5 text-center text-sm"
                          onClick={closePreview}
                        >
                          {t("designs.requestDesign")}
                        </Link>
                        <Link
                          href={`/design/${design.id}`}
                          className="rounded-full border border-white/18 px-3 py-2.5 text-center text-xs font-semibold hover:border-gold sm:text-sm"
                          onClick={closePreview}
                        >
                          {t("designs.viewDetails")}
                        </Link>
                        <Link
                          href={`/preview/${design.id}?${qs}`}
                          className="inline-flex items-center justify-center gap-1 rounded-full border border-white/18 px-3 py-2.5 text-xs font-semibold hover:border-gold sm:text-sm"
                          onClick={closePreview}
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          Full page
                        </Link>
                        <div className="col-span-2">
                          <WhatsAppButton
                            message={orderMsg}
                            toBusiness
                            allowEdit
                            label={t("common.orderOnWhatsApp")}
                            ariaLabel={t("common.orderOnWhatsApp")}
                            className="w-full justify-center py-2.5"
                            onOpen={(el) => burstOnElement(el)}
                          />
                        </div>
                        <div className="col-span-2">
                          <WhatsAppButton
                            message={shareMsg}
                            toBusiness={false}
                            variant="outline"
                            label={t("common.shareOnWhatsApp")}
                            ariaLabel={t("common.shareOnWhatsApp")}
                            className="w-full justify-center border-white/25 py-2.5 text-white hover:bg-white/10"
                          />
                        </div>
                      </div>

                      <details className="rounded-xl border border-white/10 bg-white/[0.04] open:pb-1">
                        <summary className="cursor-pointer list-none px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-white/50 marker:content-none [&::-webkit-details-marker]:hidden">
                          Live editor
                        </summary>
                        <div className="space-y-2.5 px-3 pb-3">
                          <Field label="Names / title" value={activeEditor.names} onChange={(v) => patch({ names: v })} />
                          <Field label="Date" value={activeEditor.dateLabel} onChange={(v) => patch({ dateLabel: v })} />
                          <Field label="Time" value={activeEditor.timeLabel} onChange={(v) => patch({ timeLabel: v })} />
                          <Field label="Venue" value={activeEditor.venue} onChange={(v) => patch({ venue: v })} />
                          <Field label="Address" value={activeEditor.address} onChange={(v) => patch({ address: v })} />
                          <Field label="Host" value={activeEditor.host} onChange={(v) => patch({ host: v })} />
                          <Field label="Message" value={activeEditor.message} onChange={(v) => patch({ message: v })} />
                          <p className="pt-1 text-[11px] text-gold/90">{dualStartingLabel(locale)}</p>
                        </div>
                      </details>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DeviceFrame({
  view,
  className,
  children,
}: {
  view: DeviceView;
  className: string;
  children: React.ReactNode;
}) {
  if (view === "desktop") {
    return (
      <div className={`flex flex-col overflow-hidden rounded-xl border border-zinc-600 bg-zinc-800 shadow-2xl ${className}`}>
        <div className="flex items-center gap-1.5 border-b border-zinc-700 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 h-5 flex-1 rounded bg-zinc-700/80 px-2 text-[10px] leading-5 text-zinc-400">
            invitehub.app/invite
          </span>
        </div>
        <div className="min-h-0 flex-1 bg-white">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-[2rem] border-[10px] border-zinc-900 bg-zinc-900 shadow-2xl ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-4 w-24 -translate-x-1/2 rounded-full bg-zinc-800" aria-hidden />
      <div className="min-h-0 flex-1 overflow-hidden rounded-[1.35rem] bg-white pt-5">
        <div className="h-full min-h-0">{children}</div>
      </div>
    </div>
  );
}

function DeviceBtn({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 transition-colors ${
        active
          ? "border-gold bg-gold text-maroon-deep"
          : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block text-xs">
      <span className="mb-1 block text-white/50">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-base text-white outline-none focus:border-gold sm:text-sm"
      />
    </label>
  );
}
