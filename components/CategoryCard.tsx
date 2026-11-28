"use client";

import Link from "next/link";
import type { Category } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryIcon } from "@/lib/icons";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const { locale } = useLanguage();
  const name = locale === "hi" ? category.nameHi : category.name;
  const description = locale === "hi" ? category.descriptionHi : category.description;

  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 md:p-6 shadow-[var(--shadow)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-gold"
      aria-label={name}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, ${category.accent}14, transparent 60%)`,
        }}
        aria-hidden
      />

      <div
        className={`relative mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${category.gradient} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
      >
        <CategoryIcon name={category.icon} className="h-6 w-6" />
      </div>

      <h3 className="relative font-heading text-lg font-semibold text-[var(--foreground)] transition-colors group-hover:text-maroon dark:group-hover:text-gold md:text-xl">
        {name}
      </h3>
      <p className="relative mt-1.5 flex-1 text-sm text-[var(--muted)] line-clamp-2">{description}</p>
    </Link>
  );
}
