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
    <div className="flex h-full items-center justify-center text-sm text-white/60">Loading invite…</div>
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
    return applyDynamicSampleDates(defaults, design.category, locale);
  }, [design, locale]);

  const [editor, setEditor] = useState<InviteEditorData | null>(null);
  // Prefer editable state; fall back to seed so Preview never stays blank.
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

  function patch(partial: Partial<InviteEditorData>) {
    setEditor((prev) => {
      if (!prev) return prev;
      return { ...prev, ...syncDateFields(partial) };
    });
  }

  const frameClass =
    view === "phone"
      ? "h-full max-h-full w-full max-w-[380px]"
      : view === "tablet"
        ? "h-full max-h-full w-full max-w-[480px]"
        : "h-full max-h-full w-full max-w-[920px]";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black/95"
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
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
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
            {/* Minimal top chrome */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5">
              <div className="pointer-events-none min-w-0 max-w-[55%] rounded-2xl bg-black/45 px-3 py-2 text-white backdrop-blur-md">
                <h2 id={titleId} className="truncate font-heading text-sm font-semibold sm:text-base">
                  {title}
                </h2>
                <p className="truncate text-[11px] text-gold/90">{startingPriceLabel(locale, inviteType)}</p>
              </div>
              <button
                type="button"
                onClick={closePreview}
                className="pointer-events-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/55 text-white shadow-lg backdrop-blur-md hover:bg-black/75"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Website only */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 pb-4 pt-[calc(4.5rem+env(safe-area-inset-top))] sm:px-4">
              <button
                type="button"
                onClick={goPrev}
                disabled={!hasPrev}
                className="absolute left-1 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-maroon shadow-lg transition hover:scale-105 disabled:opacity-25 sm:left-4 sm:h-11 sm:w-11"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!hasNext}
                className="absolute right-1 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-maroon shadow-lg transition hover:scale-105 disabled:opacity-25 sm:right-4 sm:h-11 sm:w-11"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div data-preview-scroll className={frameClass}>
                <DeviceFrame view={view} className="h-full w-full">
                  {inviteType === "video" ? (
                    <VideoInvitePreview design={design} data={activeEditor} />
                  ) : (
                    <InviteWebsite design={design} data={activeEditor} className="h-full" />
                  )}
                </DeviceFrame>
              </div>
            </div>

            {/* Floating navigation button */}
            {!menuOpen && (
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-gold px-5 py-3.5 text-sm font-semibold text-maroon-deep shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition hover:scale-[1.03] active:scale-[0.98]"
                aria-label={t("designs.menu")}
                aria-expanded={false}
                aria-controls={menuId}
              >
                <Menu className="h-5 w-5" strokeWidth={2.25} />
                {t("designs.menu")}
              </button>
            )}

            {/* Controls sheet */}
            <AnimatePresence>
              {menuOpen && (
                <>
                  <motion.button
                    type="button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-40 bg-black/55"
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
                    transition={{ type: "spring", damping: 28, stiffness: 320 }}
                    className="absolute inset-x-0 bottom-0 z-50 max-h-[min(82dvh,720px)] overflow-y-auto rounded-t-3xl border-t border-white/10 bg-zinc-950 text-white shadow-2xl"
                  >
                    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-zinc-950/95 px-4 py-3 backdrop-blur">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-white/45">Menu</p>
                        <p className="truncate text-sm font-medium">{title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/15"
                        aria-label="Close menu"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="space-y-5 px-4 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                      <section>
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                          Invite type
                        </p>
                        <div className="flex rounded-full border border-white/15 bg-white/5 p-1">
                          {(["website", "video"] as const).map((key) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setInviteType(key)}
                              className={`flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition ${
                                inviteType === key
                                  ? "bg-gold text-maroon-deep"
                                  : "text-white/70 hover:text-white"
                              }`}
                              aria-pressed={inviteType === key}
                            >
                              {key === "website" ? t("pricing.websiteTab") : t("pricing.videoTab")}
                            </button>
                          ))}
                        </div>
                      </section>

                      <section>
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                          Device
                        </p>
                        <div className="flex gap-2">
                          <DeviceBtn active={view === "phone"} onClick={() => setView("phone")} label="Phone">
                            <Smartphone className="h-4 w-4" />
                            <span className="text-xs">Phone</span>
                          </DeviceBtn>
                          <DeviceBtn active={view === "tablet"} onClick={() => setView("tablet")} label="Tablet">
                            <Tablet className="h-4 w-4" />
                            <span className="text-xs">Tablet</span>
                          </DeviceBtn>
                          <DeviceBtn active={view === "desktop"} onClick={() => setView("desktop")} label="Desktop">
                            <Monitor className="h-4 w-4" />
                            <span className="text-xs">Desktop</span>
                          </DeviceBtn>
                        </div>
                      </section>

                      <section>
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                          Actions
                        </p>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <Link
                            href={`/request-invite?design=${design.id}&type=${inviteType}`}
                            className="btn-maroon rounded-full px-4 py-3 text-center text-sm"
                            onClick={closePreview}
                          >
                            {t("designs.useDesign")}
                          </Link>
                          <Link
                            href={`/request-invite?design=${design.id}&type=${inviteType}`}
                            className="btn-gold rounded-full px-4 py-3 text-center text-sm"
                            onClick={closePreview}
                          >
                            {t("designs.requestDesign")}
                          </Link>
                          <Link
                            href={`/design/${design.id}`}
                            className="rounded-full border border-white/20 px-4 py-3 text-center text-sm font-semibold hover:border-gold"
                            onClick={closePreview}
                          >
                            {t("designs.viewDetails")}
                          </Link>
                          <Link
                            href={`/preview/${design.id}?${qs}`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-4 py-3 text-sm font-semibold hover:border-gold"
                            onClick={closePreview}
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                            Open full screen
                          </Link>
                          <WhatsAppButton
                            message={orderMsg}
                            toBusiness
                            allowEdit
                            label={t("common.orderOnWhatsApp")}
                            ariaLabel={t("common.orderOnWhatsApp")}
                            className="w-full justify-center py-3"
                            onOpen={(el) => burstOnElement(el)}
                          />
                          <WhatsAppButton
                            message={shareMsg}
                            toBusiness={false}
                            variant="outline"
                            label={t("common.shareOnWhatsApp")}
                            ariaLabel={t("common.shareOnWhatsApp")}
                            className="w-full justify-center border-white/30 py-3 text-white hover:bg-white/10"
                          />
                        </div>
                      </section>

                      <section>
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                          Live editor
                        </p>
                        <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                          <Field label="Names / title" value={activeEditor.names} onChange={(v) => patch({ names: v })} />
                          <Field label="Date" value={activeEditor.dateLabel} onChange={(v) => patch({ dateLabel: v })} />
                          <Field label="Time" value={activeEditor.timeLabel} onChange={(v) => patch({ timeLabel: v })} />
                          <Field label="Venue" value={activeEditor.venue} onChange={(v) => patch({ venue: v })} />
                          <Field label="Address" value={activeEditor.address} onChange={(v) => patch({ address: v })} />
                          <Field label="Host" value={activeEditor.host} onChange={(v) => patch({ host: v })} />
                          <Field label="Message" value={activeEditor.message} onChange={(v) => patch({ message: v })} />
                          <p className="pt-1 text-xs text-gold/90">{dualStartingLabel(locale)}</p>
                        </div>
                      </section>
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
      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 transition-colors ${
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
        className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-base text-white outline-none focus:border-gold sm:text-sm"
      />
    </label>
  );
}
