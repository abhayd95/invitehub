"use client";

import Link from "next/link";
import { getTrendingDesigns } from "@/data/designs";
import ProgressiveDesignGrid from "@/components/ProgressiveDesignGrid";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

/** Dedicated Trending page — most popular designs. */
export default function TrendingPageClient() {
  const { t } = useLanguage();
  const designs = getTrendingDesigns(24);

  return (
    <div className="mx-auto w-full max-w-[1500px] px-3 py-8 sm:px-5 md:py-12 lg:px-6">
      <SectionHeading
        title={t("sections.trending")}
        subtitle={t("sections.trendingSub")}
        align="left"
        className="mb-8"
      />

      <ProgressiveDesignGrid designs={designs} resetKey="trending" />

      <div className="mt-10 text-center">
        <Link
          href="/designs"
          className="text-sm font-semibold text-maroon underline underline-offset-4 dark:text-gold"
        >
          {t("nav.allDesigns")} →
        </Link>
      </div>
    </div>
  );
}
