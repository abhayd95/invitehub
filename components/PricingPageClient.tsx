"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import {
  PRICING,
  formatPrice,
  getPlan,
  getStartingPrice,
  dualStartingLabel,
  type InviteType,
  type PlanKey,
} from "@/lib/config";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { planOrderMessage } from "@/lib/whatsapp";

const PLAN_KEYS: PlanKey[] = ["basic", "standard", "premium"];

function PricingInner() {
  const { t, locale } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const type: InviteType = searchParams.get("type") === "video" ? "video" : "website";

  function setInviteType(next: InviteType) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("type", next);
    router.replace(`/pricing/?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <ScrollReveal>
        <SectionHeading title={t("pricing.title")} subtitle={t("pricing.subtitle")} />
        <p className="mb-8 text-center text-sm font-semibold text-maroon dark:text-gold">
          {dualStartingLabel(locale)}
        </p>
      </ScrollReveal>

      {/* Segmented control */}
      <div className="mx-auto mb-10 flex max-w-md rounded-full border border-[var(--card-border)] bg-[var(--card)] p-1">
        {(["website", "video"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setInviteType(key)}
            className={`relative flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              type === key
                ? "bg-maroon text-gold-light shadow dark:bg-gold dark:text-maroon-deep"
                : "text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
            aria-pressed={type === key}
          >
            {key === "website" ? t("pricing.websiteTab") : t("pricing.videoTab")}
          </button>
        ))}
      </div>

      <div
        key={type}
        className="grid animate-card-in grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch"
      >
        {PLAN_KEYS.map((key, i) => {
          const plan = getPlan(type, key);
          const popular = "popular" in plan && plan.popular;
          return (
            <ScrollReveal key={`${type}-${key}`} delay={i * 80}>
              <article
                className={`relative flex h-full flex-col rounded-2xl border p-7 md:p-8 ${
                  popular
                    ? "border-gold bg-gradient-to-b from-gold/15 via-[var(--card)] to-[var(--card)] shadow-xl lg:-mt-2 lg:mb-2"
                    : "border-[var(--card-border)] bg-[var(--card)] shadow-[var(--shadow)]"
                }`}
              >
                {popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-maroon-deep">
                    {t("pricing.mostPopular")}
                  </span>
                )}
                <h2 className="font-heading text-2xl font-semibold">
                  {locale === "hi" ? plan.nameHi : plan.name}
                </h2>
                <p className="mt-3 font-heading text-4xl font-bold text-maroon dark:text-gold">
                  {formatPrice(plan.price, locale)}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {t("pricing.oneTime")} · {plan.deliveryHours}h {t("pricing.delivery")} ·{" "}
                  {plan.revisions} {t("pricing.revisions")}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {(locale === "hi" ? plan.featuresHi : plan.features).map((f) => (
                    <li key={f} className="flex gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-2">
                  <Link
                    href={`/request-invite?type=${type}&plan=${key}`}
                    className={`block rounded-full py-3 text-center text-sm font-semibold ${
                      popular ? "btn-gold" : "btn-maroon"
                    }`}
                  >
                    {t("pricing.getStarted")}
                  </Link>
                  <WhatsAppButton
                    message={planOrderMessage(locale, key, type)}
                    toBusiness
                    allowEdit
                    variant="outline"
                    label={t("common.orderOnWhatsApp")}
                    ariaLabel={`${t("common.orderOnWhatsApp")}: ${locale === "hi" ? plan.nameHi : plan.name}`}
                    className="w-full py-3"
                  />
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Combo banner */}
      <ScrollReveal>
        <div className="mt-10 rounded-2xl border border-gold/40 bg-gradient-to-r from-gold/15 via-[var(--card)] to-maroon/10 p-6 md:flex md:items-center md:justify-between md:p-8">
          <div>
            <h3 className="font-heading text-xl font-semibold text-maroon dark:text-gold">
              {locale === "hi" ? PRICING.combo.labelHi : PRICING.combo.label}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {locale === "hi" ? PRICING.combo.noteHi : PRICING.combo.note}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 md:mt-0">
            <p className="font-heading text-2xl font-bold text-maroon dark:text-gold">
              {formatPrice(PRICING.combo.price, locale)}
            </p>
            <Link
              href="/request-invite?type=website&plan=standard&combo=1"
              className="btn-gold rounded-full px-5 py-2.5 text-sm"
            >
              {t("pricing.getStarted")}
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* Comparison — stacked cards on phones, table from md up */}
      <ScrollReveal>
        <div className="mt-14 space-y-3 md:hidden">
          <h3 className="font-heading text-lg font-semibold">{t("pricing.compareTitle")}</h3>
          {(
            [
              [t("pricing.compareShare"), "✓", t("pricing.compareDownload")],
              ["Experience", t("pricing.compareRsvp"), t("pricing.compareStory")],
              [t("pricing.compareBest"), t("pricing.compareBestWeb"), t("pricing.compareBestVideo")],
              [
                t("pricing.compareFrom"),
                formatPrice(getStartingPrice("website"), locale),
                formatPrice(getStartingPrice("video"), locale),
              ],
            ] as const
          ).map(([label, web, video]) => (
            <div
              key={label}
              className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">{label}</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--muted)]">{t("pricing.websiteTab")}</p>
                  <p className="mt-0.5 font-medium break-words">{web}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--muted)]">{t("pricing.videoTab")}</p>
                  <p className="mt-0.5 font-medium break-words">{video}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 hidden overflow-x-auto rounded-2xl border border-[var(--card-border)] bg-[var(--card)] md:block">
          <h3 className="font-heading border-b border-[var(--card-border)] px-6 py-4 text-lg font-semibold">
            {t("pricing.compareTitle")}
          </h3>
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--card-border)] text-[var(--muted)]">
                <th className="px-6 py-3 font-medium" />
                <th className="px-6 py-3 font-medium">{t("pricing.websiteTab")}</th>
                <th className="px-6 py-3 font-medium">{t("pricing.videoTab")}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--card-border)]">
                <td className="px-6 py-3 text-[var(--muted)]">{t("pricing.compareShare")}</td>
                <td className="px-6 py-3">✓</td>
                <td className="px-6 py-3">{t("pricing.compareDownload")}</td>
              </tr>
              <tr className="border-b border-[var(--card-border)]">
                <td className="px-6 py-3 text-[var(--muted)]">Experience</td>
                <td className="px-6 py-3">{t("pricing.compareRsvp")}</td>
                <td className="px-6 py-3">{t("pricing.compareStory")}</td>
              </tr>
              <tr className="border-b border-[var(--card-border)]">
                <td className="px-6 py-3 text-[var(--muted)]">{t("pricing.compareBest")}</td>
                <td className="px-6 py-3">{t("pricing.compareBestWeb")}</td>
                <td className="px-6 py-3">{t("pricing.compareBestVideo")}</td>
              </tr>
              <tr>
                <td className="px-6 py-3 text-[var(--muted)]">{t("pricing.compareFrom")}</td>
                <td className="px-6 py-3 font-semibold">
                  {formatPrice(getStartingPrice("website"), locale)}
                </td>
                <td className="px-6 py-3 font-semibold">
                  {formatPrice(getStartingPrice("video"), locale)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </ScrollReveal>

      {/* Add-ons */}
      <ScrollReveal>
        <div className="mt-14 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 md:p-8">
          <h3 className="font-heading text-xl font-semibold text-maroon dark:text-gold">
            {t("pricing.addOns")}
          </h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{t("pricing.addOnsSub")}</p>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {Object.values(PRICING.addOns).map((addon) => (
              <li
                key={addon.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--card-border)] px-4 py-3 text-sm"
              >
                <span className="min-w-0">{locale === "hi" ? addon.nameHi : addon.name}</span>
                <span className="shrink-0 font-semibold text-maroon dark:text-gold">
                  +{formatPrice(addon.price, locale)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>

      {/* FAQ */}
      <section className="mx-auto mt-16 max-w-3xl">
        <ScrollReveal>
          <h3 className="font-heading mb-6 text-center text-2xl font-semibold text-maroon dark:text-gold">
            {t("pricing.faqTitle")}
          </h3>
        </ScrollReveal>
        <div className="space-y-4">
          {[
            ["pricing.faq1q", "pricing.faq1a"],
            ["pricing.faq2q", "pricing.faq2a"],
            ["pricing.faq3q", "pricing.faq3a"],
            ["pricing.faq4q", "pricing.faq4a"],
          ].map(([q, a], i) => (
            <ScrollReveal key={q} delay={i * 60}>
              <details className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5">
                <summary className="cursor-pointer list-none font-semibold marker:content-none">
                  {t(q)}
                </summary>
                <p className="mt-3 text-sm text-[var(--muted)]">{t(a)}</p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function PricingPageClient() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-[var(--muted)]">Loading…</div>}>
      <PricingInner />
    </Suspense>
  );
}
