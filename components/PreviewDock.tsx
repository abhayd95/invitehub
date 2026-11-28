"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, MoreHorizontal, X } from "lucide-react";
import type { Design } from "@/data/designs";
import type { InviteEditorData } from "@/data/inviteTemplates";
import { useLanguage } from "@/context/LanguageContext";
import { startingPriceLabel, type InviteType } from "@/lib/config";
import WhatsAppButton from "@/components/WhatsAppButton";
import { buildWhatsAppUrl, customizedOrderMessage, shareInviteMessage } from "@/lib/whatsapp";
import { burstOnElement, crackerBurst } from "@/lib/effects";

interface PreviewDockProps {
  design: Design;
  data: InviteEditorData;
  inviteType?: InviteType;
  scrollRootSelector?: string;
  onEdit?: () => void;
}

/** Compact one-row glass dock for /preview/[id] — auto-hides on scroll down. */
export default function PreviewDock({
  design,
  data,
  inviteType = "website",
  scrollRootSelector = "[data-preview-scroll]",
  onEdit,
}: PreviewDockProps) {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root =
      (document.querySelector(scrollRootSelector) as HTMLElement | null) ||
      (document.scrollingElement as HTMLElement | null);

    const onScroll = () => {
      const y = root?.scrollTop ?? window.scrollY;
      if (y > lastY.current + 10) {
        setHidden(true);
        setMenuOpen(false);
      } else if (y < lastY.current - 10) {
        setHidden(false);
      }
      lastY.current = y;
    };

    root?.addEventListener("scroll", onScroll, { passive: true });
    return () => root?.removeEventListener("scroll", onScroll);
  }, [scrollRootSelector]);

  useEffect(() => {
    if (!menuOpen) return;
    function onDoc(e: MouseEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [menuOpen]);

  function goBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/designs");
    }
  }

  const shareHref = buildWhatsAppUrl(shareInviteMessage(locale, design, data, inviteType), {
    toBusiness: false,
  });

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ${
        hidden ? "translate-y-[110%]" : "translate-y-0"
      }`}
    >
      <div className="flex w-full max-w-[480px] items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2 py-1.5 shadow-2xl backdrop-blur-xl">
        <button
          type="button"
          onClick={goBack}
          aria-label="Back"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 active:scale-95 focus-visible:ring-2 focus-visible:ring-gold"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
          <WhatsAppButton
            message={customizedOrderMessage(locale, design, data, inviteType)}
            toBusiness
            label={t("common.orderOnWhatsApp")}
            ariaLabel={t("common.orderOnWhatsApp")}
            className="min-w-0 max-w-[11rem] !gap-1 !px-2.5 !py-2 text-[11px] sm:max-w-none sm:!px-3 sm:text-xs [&>span]:truncate"
            onOpen={(el) => burstOnElement(el)}
          />
          <Link
            href={`/request-invite?design=${design.id}&type=${inviteType}`}
            className="btn-gold inline-flex shrink-0 items-center rounded-full px-3 py-2 text-[11px] font-semibold active:scale-[0.97] sm:text-xs"
          >
            {t("designs.requestShort")}
          </Link>
        </div>

        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label="More actions"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-gold"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <MoreHorizontal className="h-4 w-4" />}
          </button>
          {menuOpen && (
            <div
              role="menu"
              className="absolute bottom-full right-0 mb-2 w-56 overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/95 py-1 text-sm text-white shadow-xl backdrop-blur-xl"
            >
              <Link
                role="menuitem"
                href={`/request-invite?design=${design.id}&type=${inviteType}`}
                className="block px-4 py-2.5 hover:bg-white/10"
                onClick={(e) => crackerBurst(e.clientX, e.clientY)}
              >
                {t("designs.useDesign")}
              </Link>
              <a
                role="menuitem"
                href={shareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2.5 hover:bg-white/10"
              >
                {t("common.shareOnWhatsApp")}
              </a>
              {onEdit && (
                <button
                  type="button"
                  role="menuitem"
                  className="block w-full px-4 py-2.5 text-left hover:bg-white/10"
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit();
                  }}
                >
                  Edit details
                </button>
              )}
              <p className="border-t border-white/10 px-4 py-2 text-[10px] text-gold">
                {startingPriceLabel(locale, inviteType)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
