"use client";

import type { Category } from "@/data/categories";
import { CategoryIcon } from "@/lib/icons";
import { useLanguage } from "@/context/LanguageContext";

export default function CategoryHero({
  category,
  count,
}: {
  category: Category;
  count: number;
}) {
  const { locale } = useLanguage();
  const name = locale === "hi" ? category.nameHi : category.name;
  const description = locale === "hi" ? category.descriptionHi : category.description;

  return (
    <section className="relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient}`} aria-hidden />
      <div className="absolute inset-0 bg-black/35" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-16 text-center text-white sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm ring-1 ring-white/30">
          <CategoryIcon name={category.icon} className="h-8 w-8" />
        </div>
        <h1 className="font-heading text-4xl font-bold drop-shadow-sm md:text-5xl">{name}</h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-white/85 md:text-lg">{description}</p>
        <p className="mt-2 text-sm text-white/70">{count} designs</p>
      </div>
    </section>
  );
}
