"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { dualStartingLabel } from "@/lib/config";

export default function HowItWorksClient() {
  const { t, locale } = useLanguage();
  const steps = [
    { n: "01", title: t("steps.oneTitle"), desc: t("steps.oneDesc") },
    { n: "02", title: t("steps.twoTitle"), desc: t("steps.twoDesc") },
    { n: "03", title: t("steps.threeTitle"), desc: t("steps.threeDesc") },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <ScrollReveal>
        <SectionHeading title={t("sections.howItWorks")} subtitle={t("sections.howItWorksSub")} />
      </ScrollReveal>

      <div className="mx-auto max-w-3xl space-y-8">
        {steps.map((step, i) => (
          <ScrollReveal key={step.n} delay={i * 120}>
            <div className="surface-card flex items-start gap-3 rounded-2xl p-5 sm:gap-5 sm:p-6 md:p-8">
              <span className="font-heading shrink-0 text-3xl text-gold/50 sm:text-4xl">{step.n}</span>
              <div>
                <h2 className="font-heading text-xl font-semibold md:text-2xl">{step.title}</h2>
                <p className="mt-2 text-[var(--muted)]">{step.desc}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="mt-12 text-center">
          <p className="mb-4 text-sm font-semibold text-maroon dark:text-gold">
            {dualStartingLabel(locale)}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/designs" className="btn-maroon rounded-full px-6 py-3 text-sm">
              {t("hero.browse")}
            </Link>
            <Link href="/pricing" className="btn-gold rounded-full px-6 py-3 text-sm">
              {t("nav.pricing")}
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
