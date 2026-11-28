"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  Tablet,
  X,
  Maximize2,
  PanelRightClose,
  PanelRightOpen,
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
  const [panelOpen, setPanelOpen] = useState(true);
  const [inviteType, setInviteType] = useState<InviteType>("website");
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const touchX = useRef<number | null>(null);

  const defaults = useMemo(() => {
    if (!design) return null;
    return templateToEditor(getInviteTemplate(design.category), locale);
  }, [design, locale]);

  const [editor, setEditor] = useState<InviteEditorData | null>(null);

  useEffect(() => {
    if (!defaults || !design) return;
    const id = requestAnimationFrame(() => {
      setEditor(applyDynamicSampleDates(defaults, design.category, locale));
    });
    return () => cancelAnimationFrame(id);
  }, [defaults, design, locale]);

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") closePreview();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    },
    [isOpen, closePreview, goNext, goPrev]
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

  useEffect(() => {
    if (!isOpen) return;
    const root = dialogRef.current;
    if (!root) return;
    function trap(e: KeyboardEvent) {
      if (e.key !== "Tab" || !root) return;
      const focusable = root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    root.addEventListener("keydown", trap);
    return () => root.removeEventListener("keydown", trap);
  }, [isOpen, design]);

  if (!design || !editor) return null;

  const title = locale === "hi" ? design.titleHi : design.title;
  const qs = new URLSearchParams({
    names: editor.names,
    date: editor.dateLabel,
    venue: editor.venue,
  }).toString();
  const orderMsg = customizedOrderMessage(locale, design, editor, inviteType);
  const shareMsg = shareInviteMessage(locale, design, editor, inviteType);

  function patch(partial: Partial<InviteEditorData>) {
    setEditor((prev) => {
      if (!prev) return prev;
      return { ...prev, ...syncDateFields(partial) };
    });
  }

  const frameClass =
    view === "phone"
      ? "h-[min(80vh,860px)] w-[min(92vw,340px)] aspect-[9/19]"
      : view === "tablet"
        ? "h-[min(80vh,860px)] w-[min(92vw,440px)]"
        : "h-[min(80vh,860px)] w-[min(92vw,720px)]";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col bg-black/92"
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
            className="flex h-[100dvh] w-[100vw] flex-col outline-none"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current == null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (dx > 70) goPrev();
              if (dx < -70) goNext();
              touchX.current = null;
            }}
          >
            {/* Top bar */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-zinc-950/90 px-3 py-2.5 text-white backdrop-blur sm:px-5">
              <div className="min-w-0 flex-1">
                <h2 id={titleId} className="truncate font-heading text-base font-semibold sm:text-lg">
                  {title}
                </h2>
                <p className="text-xs text-gold/90">{startingPriceLabel(locale, inviteType)}</p>
              </div>
              <div className="mr-2 hidden items-center rounded-full border border-white/20 p-0.5 sm:flex">
                {(["website", "video"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setInviteType(key)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      inviteType === key ? "bg-gold text-maroon-deep" : "text-white/70"
                    }`}
                  >
                    {key === "website" ? "Website" : "Video"}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <DeviceBtn active={view === "phone"} onClick={() => setView("phone")} label="Phone">
                  <Smartphone className="h-4 w-4" />
                </DeviceBtn>
                <DeviceBtn active={view === "tablet"} onClick={() => setView("tablet")} label="Tablet">
                  <Tablet className="h-4 w-4" />
                </DeviceBtn>
                <DeviceBtn active={view === "desktop"} onClick={() => setView("desktop")} label="Desktop">
                  <Monitor className="h-4 w-4" />
                </DeviceBtn>
                <Link
                  href={`/preview/${design.id}?${qs}`}
                  className="hidden items-center gap-1 rounded-full px-3 py-2 text-xs hover:bg-white/10 sm:inline-flex"
                  onClick={closePreview}
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Open full screen
                </Link>
                <button
                  type="button"
                  className="rounded-full p-2 hover:bg-white/10 lg:hidden"
                  aria-label="Toggle editor"
                  onClick={() => setPanelOpen((v) => !v)}
                >
                  {panelOpen ? <PanelRightClose className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />}
                </button>
                <button type="button" onClick={closePreview} className="rounded-full p-2 hover:bg-white/10" aria-label="Close">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="relative flex min-h-0 flex-1">
              <button
                type="button"
                onClick={goPrev}
                disabled={!hasPrev}
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-maroon shadow-lg transition hover:scale-105 disabled:opacity-30"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!hasNext}
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-maroon shadow-lg transition hover:scale-105 disabled:opacity-30"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-4">
                <DeviceFrame view={view} className={frameClass}>
                  {inviteType === "video" ? (
                    <VideoInvitePreview design={design} data={editor} />
                  ) : (
                    <InviteWebsite design={design} data={editor} className="h-full" />
                  )}
                </DeviceFrame>
              </div>

              {/* Editor panel */}
              <aside
                className={`${
                  panelOpen ? "flex" : "hidden lg:flex"
                } absolute inset-x-0 bottom-0 z-20 max-h-[45vh] flex-col overflow-y-auto border-t border-white/10 bg-zinc-950/95 p-4 text-white lg:static lg:max-h-none lg:w-80 lg:border-l lg:border-t-0 xl:w-96`}
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/50">
                  Live editor
                </p>
                <div className="space-y-3">
                  <Field label="Names / title" value={editor.names} onChange={(v) => patch({ names: v })} />
                  <Field label="Date" value={editor.dateLabel} onChange={(v) => patch({ dateLabel: v })} />
                  <Field label="Time" value={editor.timeLabel} onChange={(v) => patch({ timeLabel: v })} />
                  <Field label="Venue" value={editor.venue} onChange={(v) => patch({ venue: v })} />
                  <Field label="Address" value={editor.address} onChange={(v) => patch({ address: v })} />
                  <Field label="Host" value={editor.host} onChange={(v) => patch({ host: v })} />
                  <Field label="Message" value={editor.message} onChange={(v) => patch({ message: v })} />
                </div>
                <p className="mt-4 text-xs text-gold/90">{dualStartingLabel(locale)}</p>
              </aside>
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col gap-3 border-t border-white/10 bg-zinc-950/90 px-3 py-3 text-white sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs text-gold/90 sm:max-w-[220px]">{startingPriceLabel(locale, inviteType)}</p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/customize?design=${design.id}&type=${inviteType}`}
                  className="btn-maroon rounded-full px-4 py-2.5 text-xs sm:text-sm"
                  onClick={closePreview}
                >
                  {t("designs.useDesign")}
                </Link>
                <Link
                  href={`/request-invite?design=${design.id}&type=${inviteType}`}
                  className="btn-gold rounded-full px-4 py-2.5 text-xs sm:text-sm"
                  onClick={closePreview}
                >
                  {t("designs.requestDesign")}
                </Link>
                <Link
                  href={`/design/${design.id}`}
                  className="rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold sm:text-sm hover:border-gold"
                  onClick={closePreview}
                >
                  {t("designs.viewDetails")}
                </Link>
                <WhatsAppButton
                  message={orderMsg}
                  toBusiness
                  allowEdit
                  label={t("common.orderOnWhatsApp")}
                  ariaLabel={t("common.orderOnWhatsApp")}
                  onOpen={(el) => burstOnElement(el)}
                />
                <WhatsAppButton
                  message={shareMsg}
                  toBusiness={false}
                  variant="outline"
                  label={t("common.shareOnWhatsApp")}
                  ariaLabel={t("common.shareOnWhatsApp")}
                  className="border-white/30 text-white hover:bg-white/10"
                />
              </div>
            </div>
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
          <span className="ml-3 h-5 flex-1 rounded bg-zinc-700/80 text-[10px] leading-5 text-zinc-400 px-2">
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
      className={`rounded-full p-2 transition-colors ${
        active ? "bg-gold text-maroon-deep" : "hover:bg-white/10"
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
        className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-gold"
      />
    </label>
  );
}
