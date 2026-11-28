"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { generalEnquiryMessage } from "@/lib/whatsapp";

const FAQ_KEYS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export default function FaqPageClient() {
  const { t, locale } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <ScrollReveal>
        <SectionHeading title={t("faqPage.title")} subtitle={t("faqPage.subtitle")} />
      </ScrollReveal>

      <div className="mx-auto max-w-3xl space-y-3">
        {FAQ_KEYS.map((n, i) => (
          <ScrollReveal key={n} delay={i * 40}>
            <details className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 open:shadow-[var(--shadow)]">
              <summary className="cursor-pointer list-none font-semibold marker:content-none">
                <span className="flex items-start justify-between gap-3">
                  <span>{t(`faqPage.q${n}`)}</span>
                  <span className="mt-0.5 text-[var(--muted)] transition group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t(`faqPage.a${n}`)}</p>
            </details>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-gold/30 bg-gradient-to-br from-maroon/[0.04] to-gold/[0.08] p-6 text-center md:p-8">
          <h2 className="font-heading text-xl font-semibold text-maroon dark:text-gold md:text-2xl">
            {t("faqPage.stillTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--muted)]">{t("faqPage.stillSub")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <WhatsAppButton
              message={generalEnquiryMessage(locale)}
              toBusiness
              label={t("common.whatsapp")}
              ariaLabel={t("common.whatsapp")}
              className="px-5 py-3"
            />
            <Link href="/contact" className="btn-maroon rounded-full px-5 py-3 text-sm">
              {t("footer.contact")}
            </Link>
            <Link href="/pricing" className="rounded-full border border-[var(--card-border)] px-5 py-3 text-sm font-semibold hover:border-gold">
              {t("nav.pricing")}
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
