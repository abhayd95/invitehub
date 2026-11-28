"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CATEGORIES } from "@/data/categories";
import { getTrendingDesigns } from "@/data/designs";
import { useLanguage } from "@/context/LanguageContext";
import { usePreview } from "@/context/PreviewContext";
import { SITE_CONFIG, dualStartingLabel, formatPrice, getPlan } from "@/lib/config";
import CategoryCard from "@/components/CategoryCard";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import HeroInviteStack from "@/components/HeroInviteStack";
import TrendingCarousel from "@/components/TrendingCarousel";
import LiveExamples from "@/components/LiveExamples";
import { Check, ChevronDown, Play } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    place: "Jaipur",
    text: "InviteHub made our wedding invites look royal. Guests loved the digital card!",
    textHi: "InviteHub ने हमारे शादी के निमंत्रण को रॉयल बना दिया। मेहमानों को डिजिटल कार्ड बहुत पसंद आया!",
  },
  {
    name: "Rahul Mehta",
    place: "Mumbai",
    text: "Found the perfect Diwali invite in minutes. Clean designs, easy to request.",
    textHi: "मिनटों में परफेक्ट दिवाली निमंत्रण मिल गया। सुंदर डिज़ाइन, आसानी से अनुरोध।",
  },
  {
    name: "Ananya Reddy",
    place: "Hyderabad",
    text: "The baby shower designs are adorable. Hindi toggle was a lovely touch.",
    textHi: "बेबी शावर डिज़ाइन बहुत प्यारे हैं। हिंदी टॉगल एक अच्छा स्पर्श था।",
  },
];

export default function HomePage() {
  const { t, locale } = useLanguage();
  const { openPreview } = usePreview();
  const trending = getTrendingDesigns(10);
  const demoDesign = trending[0];
  const reduce = useReducedMotion();

  return (
    <>
      {/* Full-viewport hero — trust strip starts below the fold */}
      <section className="relative flex min-h-[100svh] flex-col justify-start md:justify-center">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute inset-0 bg-gradient-to-br from-maroon-deep via-burgundy to-purple-deep" />
          {!reduce && (
            <motion.div
              className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-gold/20 blur-3xl"
              animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
              transition={{ duration: 12, repeat: Infinity }}
            />
          )}
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 80%, rgba(212,175,55,0.35), transparent 40%), radial-gradient(circle at 80% 20%, rgba(245,230,200,0.2), transparent 35%)",
            }}
          />
          <div className="absolute inset-0 opacity-[0.07] grain-overlay" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 pb-28 pt-[calc(5.5rem+env(safe-area-inset-top))] sm:gap-8 sm:px-6 sm:pt-24 md:pb-20 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-20 lg:pt-20">
          <div>
            <p className="font-script mb-2 text-3xl text-gold sm:text-4xl md:text-5xl" style={{ animation: "fadeIn 0.8s ease-out" }}>
              InviteHub
            </p>
            <h1 className="font-heading max-w-xl text-[2rem] leading-[1.12] tracking-tight text-gold-light text-balance sm:text-5xl md:text-6xl">
              {t("hero.title")}
            </h1>
            <p className="mt-4 max-w-xl text-sm text-gold-light/80 sm:mt-5 sm:text-base md:text-lg">{t("hero.subtitle")}</p>
            <p className="mt-2 text-sm font-medium text-gold/90">{dualStartingLabel(locale)}</p>

            {/* MyPatrika-style free preview CTAs */}
            <div className="mt-6 max-w-md sm:mt-8">
              {demoDesign && (
                <p className="mb-3 font-heading text-sm text-white/90 sm:text-base">
                  {locale === "hi" ? demoDesign.titleHi : demoDesign.title}{" "}
                  <span className="text-white/55">{t("hero.designLine")}</span>
                </p>
              )}
              <Link href="/create-preview" className="btn-free-preview">
                {t("hero.createPreview")}
              </Link>
              <button
                type="button"
                onClick={() => demoDesign && openPreview(demoDesign, trending)}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[0.9rem] border border-white/35 bg-transparent px-5 py-3 text-sm font-semibold text-gold-light transition hover:bg-white/10"
              >
                <Play className="h-4 w-4 fill-current" />
                {t("hero.seeDemo")}
              </button>
              <p className="mt-3 text-center text-xs text-gold-light/70 sm:text-left">
                {t("hero.previewTagline")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-gold-light/55">
                <Link href="/designs" className="underline-offset-2 hover:text-gold hover:underline">
                  {t("hero.browse")}
                </Link>
                <Link href="/request-invite" className="underline-offset-2 hover:text-gold hover:underline">
                  {t("hero.request")}
                </Link>
              </div>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none lg:justify-self-end">
            <HeroInviteStack />
          </div>
        </div>

        <a
          href="#trust"
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-gold-light/70 transition-colors hover:text-gold md:flex"
          aria-label="Scroll down"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className={`h-5 w-5 ${reduce ? "" : "animate-bounce"}`} />
        </a>
      </section>

      {/* Trust strip — below the fold (placeholder numbers in SITE_CONFIG.trustStats) */}
      <section id="trust" className="border-b border-[var(--card-border)] bg-[var(--card)]/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-4 text-center text-sm text-[var(--muted)] sm:justify-between sm:px-6 lg:px-8">
          <span>
            <strong className="text-[var(--foreground)]">{SITE_CONFIG.trustStats.invitesCreated}</strong>{" "}
            {t("trust.invites")}
          </span>
          <span>
            <strong className="text-[var(--foreground)]">{SITE_CONFIG.trustStats.rating}</strong>{" "}
            {t("trust.rating")}
          </span>
          <span>
            <strong className="text-[var(--foreground)]">{SITE_CONFIG.trustStats.delivery}</strong>{" "}
            {t("trust.delivery")}
          </span>
          <span className="font-semibold text-maroon dark:text-gold">{dualStartingLabel(locale)}</span>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <ScrollReveal>
          <SectionHeading title={t("sections.categories")} subtitle={t("sections.categoriesSub")} />
        </ScrollReveal>
        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-5">
          {CATEGORIES.map((c, i) => (
            <ScrollReveal key={c.slug} delay={i * 50}>
              <CategoryCard category={c} index={i} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section id="trending" className="overflow-x-clip bg-maroon/[0.03] py-16 dark:bg-gold/[0.03] md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title={t("sections.trending")}
              subtitle={t("sections.trendingSub")}
              align="left"
            />
          </ScrollReveal>
          <TrendingCarousel designs={trending} />
          <div className="mt-8 text-center">
            <Link
              href="/trending"
              className="text-sm font-semibold text-maroon underline underline-offset-4 dark:text-gold"
            >
              {t("sections.viewAll")} →
            </Link>
          </div>
        </div>
      </section>

      <LiveExamples />

      {/* How it works teaser */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <ScrollReveal>
          <SectionHeading title={t("sections.howItWorks")} subtitle={t("sections.howItWorksSub")} />
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            { n: "01", title: t("steps.oneTitle"), desc: t("steps.oneDesc") },
            { n: "02", title: t("steps.twoTitle"), desc: t("steps.twoDesc") },
            { n: "03", title: t("steps.threeTitle"), desc: t("steps.threeDesc") },
          ].map((step, i) => (
            <ScrollReveal key={step.n} delay={i * 120}>
              <div className="relative p-6 text-center md:text-left">
                <span className="font-heading absolute -top-2 left-1/2 -translate-x-1/2 text-5xl text-gold/40 md:left-6 md:translate-x-0" aria-hidden>
                  {step.n}
                </span>
                <h3 className="font-heading relative z-10 mt-8 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/how-it-works" className="text-sm font-semibold text-maroon underline underline-offset-4 dark:text-gold">
            {t("sections.learnMore")} →
          </Link>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="border-y border-[var(--card-border)] bg-[var(--card)]/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading title={t("sections.pricing")} subtitle={t("sections.pricingSub")} />
          </ScrollReveal>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-3">
            {(["basic", "standard", "premium"] as const).map((key, i) => {
              const plan = getPlan("website", key);
              const popular = "popular" in plan && plan.popular;
              return (
                <ScrollReveal key={key} delay={i * 80}>
                  <div
                    className={`relative flex h-full flex-col rounded-2xl border p-6 ${
                      popular
                        ? "border-gold bg-gradient-to-b from-gold/10 to-transparent shadow-lg scale-[1.02]"
                        : "border-[var(--card-border)] bg-[var(--card)]"
                    }`}
                  >
                    {popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-maroon-deep">
                        {t("pricing.mostPopular")}
                      </span>
                    )}
                    <h3 className="font-heading text-lg font-semibold">
                      {locale === "hi" ? plan.nameHi : plan.name}
                    </h3>
                    <p className="mt-2 font-heading text-3xl font-bold text-maroon dark:text-gold">
                      {formatPrice(plan.price, locale)}
                    </p>
                    <ul className="mt-4 flex-1 space-y-2 text-sm text-[var(--muted)]">
                      {(locale === "hi" ? plan.featuresHi : plan.features).slice(0, 3).map((f) => (
                        <li key={f} className="flex gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/request-invite?type=website&plan=${key}`}
                      className={`mt-5 block rounded-full py-2.5 text-center text-sm font-semibold ${
                        popular ? "btn-gold" : "btn-maroon"
                      }`}
                    >
                      {t("pricing.getStarted")}
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Link href="/pricing" className="text-sm font-semibold text-maroon underline underline-offset-4 dark:text-gold">
              {t("sections.viewPricing")} →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading title={t("sections.testimonials")} subtitle={t("sections.testimonialsSub")} />
          </ScrollReveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, i) => (
              <ScrollReveal key={item.name} delay={i * 100}>
                <blockquote className="surface-card h-full rounded-2xl p-6">
                  <p className="font-script mb-2 text-3xl text-gold" aria-hidden>
                    &ldquo;
                  </p>
                  <p className="text-sm leading-relaxed">
                    {locale === "hi" ? item.textHi : item.text}
                  </p>
                  <footer className="mt-4 border-t border-[var(--card-border)] pt-4">
                    <cite className="text-sm font-semibold not-italic">{item.name}</cite>
                    <p className="text-xs text-[var(--muted)]">{item.place}</p>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-maroon-deep via-burgundy to-purple-deep px-5 py-12 text-center sm:px-8 sm:py-14 md:px-16 md:py-20">
            <h2 className="relative font-heading text-2xl text-balance text-gold-light sm:text-3xl md:text-4xl">
              {t("sections.finalCta")}
            </h2>
            <p className="relative mx-auto mt-3 max-w-lg text-gold-light/75">{t("sections.finalCtaSub")}</p>
            <p className="relative mt-2 text-sm text-gold/90">{dualStartingLabel(locale)}</p>
            <Link href="/request-invite" className="btn-gold relative mt-8 inline-flex w-full justify-center rounded-full px-8 py-3.5 text-sm sm:w-auto md:text-base">
              {t("nav.requestInvite")}
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
