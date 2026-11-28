"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

type LegalKind = "privacy" | "terms";

const PRIVACY_SECTIONS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const TERMS_SECTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export default function LegalPageClient({ kind }: { kind: LegalKind }) {
  const { t } = useLanguage();
  const prefix = kind === "privacy" ? "privacyPage" : "termsPage";
  const sections = kind === "privacy" ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <ScrollReveal>
        <SectionHeading title={t(`${prefix}.title`)} subtitle={t(`${prefix}.subtitle`)} />
        <p className="mb-10 text-center text-xs text-[var(--muted)]">{t(`${prefix}.updated`)}</p>
      </ScrollReveal>

      <div className="mx-auto max-w-3xl space-y-8">
        {sections.map((n, i) => (
          <ScrollReveal key={n} delay={i * 30}>
            <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 md:p-6">
              <h2 className="font-heading text-lg font-semibold text-maroon dark:text-gold md:text-xl">
                {t(`${prefix}.s${n}Title`)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] md:text-base">
                {t(`${prefix}.s${n}`)}
              </p>
            </section>
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
        <Link href="/contact" className="font-semibold text-maroon underline underline-offset-4 dark:text-gold">
          {t("footer.contact")}
        </Link>
        <Link href="/faq" className="font-semibold text-maroon underline underline-offset-4 dark:text-gold">
          {t("footer.faq")}
        </Link>
        <Link
          href={kind === "privacy" ? "/terms" : "/privacy"}
          className="font-semibold text-maroon underline underline-offset-4 dark:text-gold"
        >
          {kind === "privacy" ? t("footer.terms") : t("footer.privacy")}
        </Link>
      </div>
    </div>
  );
}
