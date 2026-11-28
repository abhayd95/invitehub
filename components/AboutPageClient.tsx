"use client";

import Link from "next/link";
import { Heart, Sparkles, MessageCircle, Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE_CONFIG, dualStartingLabel } from "@/lib/config";
import { generalEnquiryMessage } from "@/lib/whatsapp";

export default function AboutPageClient() {
  const { t, locale } = useLanguage();

  const why = [
    { icon: Heart, title: t("about.why1Title"), body: t("about.why1") },
    { icon: Sparkles, title: t("about.why2Title"), body: t("about.why2") },
    { icon: MessageCircle, title: t("about.why3Title"), body: t("about.why3") },
    { icon: Languages, title: t("about.why4Title"), body: t("about.why4") },
  ];

  const values = [t("about.value1"), t("about.value2"), t("about.value3")];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <ScrollReveal>
        <SectionHeading title={t("about.title")} subtitle={t("about.subtitle")} />
      </ScrollReveal>

      {/* Story */}
      <ScrollReveal>
        <section className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold text-maroon dark:text-gold">
            {t("about.storyTitle")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--muted)] md:text-lg">
            {t("about.story")}
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold text-maroon dark:text-gold">
            {t("about.missionTitle")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--muted)] md:text-lg">
            {t("about.mission")}
          </p>
        </section>
      </ScrollReveal>

      {/* Why */}
      <section className="mt-16">
        <ScrollReveal>
          <h2 className="font-heading mb-8 text-center text-2xl font-semibold text-maroon dark:text-gold md:text-3xl">
            {t("about.whyTitle")}
          </h2>
        </ScrollReveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {why.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={i * 70}>
                <div className="surface-card h-full rounded-2xl p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-maroon/10 text-maroon dark:bg-gold/15 dark:text-gold">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-heading mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Values + trust */}
      <ScrollReveal>
        <section className="mx-auto mt-16 max-w-3xl rounded-2xl border border-gold/25 bg-gradient-to-br from-maroon/[0.04] to-gold/[0.06] p-6 md:p-8 dark:from-gold/[0.06] dark:to-maroon/[0.1]">
          <h2 className="font-heading text-xl font-semibold text-maroon dark:text-gold md:text-2xl">
            {t("about.valuesTitle")}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {values.map((v) => (
              <li key={v} className="flex gap-2 text-sm text-[var(--muted)] md:text-base">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                {v}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            <div>
              <p className="font-heading text-2xl font-bold text-maroon dark:text-gold">
                {SITE_CONFIG.trustStats.invitesCreated}
              </p>
              <p className="text-[var(--muted)]">{t("trust.invites")}</p>
            </div>
            <div>
              <p className="font-heading text-2xl font-bold text-maroon dark:text-gold">
                {SITE_CONFIG.trustStats.rating}
              </p>
              <p className="text-[var(--muted)]">{t("trust.rating")}</p>
            </div>
            <div>
              <p className="font-heading text-2xl font-bold text-maroon dark:text-gold">
                {SITE_CONFIG.trustStats.delivery}
              </p>
              <p className="text-[var(--muted)]">{t("trust.delivery")}</p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <div className="mt-16 text-center">
          <h2 className="font-heading text-2xl font-semibold text-maroon dark:text-gold">
            {t("about.ctaTitle")}
          </h2>
          <p className="mt-2 text-[var(--muted)]">{t("about.ctaSub")}</p>
          <p className="mt-3 text-sm font-semibold text-maroon dark:text-gold">
            {dualStartingLabel(locale)}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/trending" className="btn-maroon rounded-full px-6 py-3 text-sm">
              {t("nav.trending")}
            </Link>
            <Link href="/designs" className="btn-gold rounded-full px-6 py-3 text-sm">
              {t("nav.allDesigns")}
            </Link>
            <WhatsAppButton
              message={generalEnquiryMessage(locale)}
              toBusiness
              variant="soft"
              label={t("common.whatsapp")}
              ariaLabel={t("common.whatsapp")}
            />
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
