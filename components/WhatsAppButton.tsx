"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, Pencil, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";

type Variant = "solid" | "soft" | "outline" | "float" | "card";

interface WhatsAppButtonProps {
  /** Pre-filled message text (already localized) */
  message: string;
  /** When true, opens chat with InviteHub business number */
  toBusiness?: boolean;
  label?: string;
  ariaLabel?: string;
  variant?: Variant;
  /** Optional edit popover before opening WhatsApp */
  allowEdit?: boolean;
  className?: string;
  /** Stop parent click handlers (e.g. DesignCard) */
  stopPropagation?: boolean;
  /** Fired on main open click (e.g. cracker burst) */
  onOpen?: (el: HTMLElement) => void;
}

const VARIANT_CLASS: Record<Variant, string> = {
  solid:
    "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1ebe57] sm:text-sm",
  soft: "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366]/15 px-4 py-2 text-sm font-semibold text-[#128C7E] transition hover:bg-[#25D366]/25 dark:text-[#25D366]",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/50 px-4 py-2.5 text-xs font-semibold text-[#128C7E] transition hover:border-[#25D366] hover:bg-[#25D366]/10 sm:text-sm dark:text-[#25D366]",
  float:
    "fixed right-3 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] sm:right-4 sm:h-14 sm:w-14 md:bottom-6 md:right-6",
  card: "inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1ebe57]",
};

/**
 * One-tap WhatsApp CTA with optional “edit before send” popover.
 * Always opens in a new tab with rel="noopener noreferrer".
 */
export default function WhatsAppButton({
  message,
  toBusiness = false,
  label,
  ariaLabel,
  variant = "solid",
  allowEdit = false,
  className = "",
  stopPropagation = false,
  onOpen,
}: WhatsAppButtonProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(message);
  const [draftSource, setDraftSource] = useState(message);
  const [copied, setCopied] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  // Keep editable draft in sync when the generated message changes
  if (message !== draftSource) {
    setDraftSource(message);
    setDraft(message);
  }

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const href = buildWhatsAppUrl(message, { toBusiness });
  const editHref = buildWhatsAppUrl(draft, { toBusiness });
  const resolvedLabel = label ?? t("common.whatsapp");
  const resolvedAria = ariaLabel ?? resolvedLabel;
  const showIcon = variant !== "float";

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard may be blocked */
    }
  }

  function onAnchorClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (stopPropagation) e.stopPropagation();
    onOpen?.(e.currentTarget);
  }

  const link = (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={resolvedAria}
      onClick={onAnchorClick}
      className={`${VARIANT_CLASS[variant]} ${className} active:scale-[0.97]`}
    >
      {variant === "float" ? (
        <WhatsAppGlyph className="h-7 w-7" />
      ) : (
        <>
          {showIcon && <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />}
          {variant !== "card" || label ? <span>{resolvedLabel}</span> : null}
        </>
      )}
    </a>
  );

  if (!allowEdit) return link;

  return (
    <div ref={rootRef} className="relative inline-flex items-center gap-1">
      {link}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t("common.editBeforeSend")}
        title={t("common.editBeforeSend")}
        onClick={(e) => {
          if (stopPropagation) e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#25D366]/40 text-[#128C7E] transition hover:bg-[#25D366]/15 dark:text-[#25D366]"
      >
        {open ? <X className="h-3.5 w-3.5" /> : <Pencil className="h-3.5 w-3.5" />}
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={t("common.editBeforeSend")}
          className="absolute bottom-full right-0 z-50 mb-2 w-[min(92vw,340px)] rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 shadow-xl"
        >
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={8}
            className="w-full resize-y rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3 py-2 text-xs leading-relaxed outline-none focus:border-[#25D366]"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyDraft}
              className="rounded-full border border-[var(--card-border)] px-3 py-1.5 text-xs font-semibold hover:border-gold"
            >
              {copied ? t("common.copied") : t("common.copyMessage")}
            </button>
            <a
              href={editHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("common.openWhatsApp")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden />
              {t("common.openWhatsApp")}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2a10 10 0 00-8.7 14.9L2 22l5.3-1.4A10 10 0 1012 2zm5.5 14.2c-.2.6-1.2 1.1-1.9 1.2-.5.1-1.1.2-3.6-.8-3.1-1.2-5.1-4.3-5.2-4.5-.2-.2-1.3-1.7-1.3-3.3 0-1.5.8-2.3 1.1-2.6.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.2 2.3 1.3.3.1.5.1.7-.1l.8-1c.2-.2.4-.2.6-.1l1.8.8c.2.1.4.2.4.4 0 .1 0 .7-.3 1.3z" />
    </svg>
  );
}
