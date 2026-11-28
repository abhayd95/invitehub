"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { locale, toggleLocale, t, mounted } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="h-9 px-3 rounded-full surface-card text-xs font-semibold tracking-wide hover:scale-105 transition-transform"
      aria-label={t("common.language")}
      title={t("common.language")}
    >
      {mounted ? (locale === "en" ? "हिं" : "EN") : "EN"}
    </button>
  );
}
