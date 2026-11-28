"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/lib/config";
import WhatsAppButton from "@/components/WhatsAppButton";
import { generalEnquiryMessage } from "@/lib/whatsapp";

interface ComingSoonProps {
  title: string;
}

/** Lightweight Phase-2 placeholder so Phase-1 nav/footer links don't 404. */
export default function ComingSoon({ title }: ComingSoonProps) {
  const { t, locale } = useLanguage();

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="font-script text-4xl text-gold mb-2">{SITE_CONFIG.name}</p>
      <h1 className="font-heading text-3xl md:text-4xl text-maroon dark:text-gold">{title}</h1>
      <p className="mt-4 text-[var(--muted)]">{t("common.comingSoon")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-maroon rounded-full px-6 py-3 text-sm">
          {t("common.backHome")}
        </Link>
        <Link href="/designs" className="btn-gold rounded-full px-6 py-3 text-sm">
          {t("nav.allDesigns")}
        </Link>
        <WhatsAppButton
          message={generalEnquiryMessage(locale)}
          toBusiness
          variant="outline"
          label={t("common.whatsapp")}
          ariaLabel={t("common.whatsapp")}
          className="px-6 py-3"
        />
      </div>
    </div>
  );
}
