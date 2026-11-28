"use client";

import { Suspense, useCallback, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DESIGNS } from "@/data/designs";
import { CATEGORIES } from "@/data/categories";
import FilterSidebar, { type DesignFilters } from "@/components/FilterSidebar";
import ProgressiveDesignGrid from "@/components/ProgressiveDesignGrid";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { SlidersHorizontal, X } from "lucide-react";

function DesignsContent() {
  const { t, locale } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();

  const filters: DesignFilters = useMemo(
    () => ({
      category: searchParams.get("category") ?? "",
      style: searchParams.get("style") ?? "",
      color: searchParams.get("color") ?? "",
      sort: (searchParams.get("sort") as "newest" | "popular") || "popular",
      q: searchParams.get("q") ?? "",
    }),
    [searchParams]
  );

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchDraft, setSearchDraft] = useState(filters.q);
  const searchTimer = useRef<number | null>(null);

  const updateFilters = useCallback(
    (next: DesignFilters) => {
      const params = new URLSearchParams();
      if (next.q) params.set("q", next.q);
      if (next.category) params.set("category", next.category);
      if (next.style) params.set("style", next.style);
      if (next.color) params.set("color", next.color);
      if (next.sort && next.sort !== "popular") params.set("sort", next.sort);
      const qs = params.toString();
      router.replace(qs ? `/designs/?${qs}` : "/designs/", { scroll: false });
    },
    [router]
  );

  function onSearchChange(v: string) {
    setSearchDraft(v);
    if (searchTimer.current) window.clearTimeout(searchTimer.current);
    searchTimer.current = window.setTimeout(() => {
      updateFilters({ ...filters, q: v });
    }, 280);
  }

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    DESIGNS.forEach((d) => d.colors.forEach((c) => set.add(c)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    let list = [...DESIGNS];
    const q = filters.q.toLowerCase().trim();
    if (q) {
      list = list.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.titleHi.includes(q) ||
          d.category.includes(q) ||
          d.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          d.style.includes(q)
      );
    }
    if (filters.category) list = list.filter((d) => d.category === filters.category);
    if (filters.style) list = list.filter((d) => d.style === filters.style);
    if (filters.color) list = list.filter((d) => d.colors.includes(filters.color));

    if (filters.sort === "newest") {
      list.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
    } else {
      list.sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [filters]);

  const chips: { key: string; label: string; clear: () => void }[] = [];
  if (filters.category) {
    const c = CATEGORIES.find((x) => x.slug === filters.category);
    chips.push({
      key: "category",
      label: c ? (locale === "hi" ? c.nameHi : c.name) : filters.category,
      clear: () => updateFilters({ ...filters, category: "" }),
    });
  }
  if (filters.style) {
    chips.push({
      key: "style",
      label: t(`styles.${filters.style}`),
      clear: () => updateFilters({ ...filters, style: "" }),
    });
  }
  if (filters.color) {
    chips.push({
      key: "color",
      label: filters.color,
      clear: () => updateFilters({ ...filters, color: "" }),
    });
  }
  if (filters.q) {
    chips.push({
      key: "q",
      label: `“${filters.q}”`,
      clear: () => {
        setSearchDraft("");
        updateFilters({ ...filters, q: "" });
      },
    });
  }

  const resetKey = `${filters.category}|${filters.style}|${filters.color}|${filters.sort}|${filters.q}`;
  const activeFilterCount = chips.length;

  return (
    <div className="mx-auto w-full max-w-[1500px] px-3 py-8 sm:px-5 md:py-12 lg:px-6">
      <SectionHeading title={t("designs.title")} subtitle={t("designs.subtitle")} />

      {/* Toolbar — wraps cleanly on mobile */}
      <div className="mb-5 flex flex-col gap-2.5 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:p-3">
        <label htmlFor="designs-search" className="sr-only">
          {t("nav.searchPlaceholder")}
        </label>
        <input
          id="designs-search"
          type="search"
          value={searchDraft}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("nav.searchPlaceholder")}
          className="w-full min-w-0 flex-1 rounded-full border border-[var(--card-border)] bg-[var(--background)] px-4 py-2.5 text-base outline-none focus:border-gold focus:ring-1 focus:ring-gold sm:min-w-[180px] sm:text-sm"
        />
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <p className="col-span-2 text-xs text-[var(--muted)] sm:col-span-1 sm:text-sm">
            {filtered.length} {t("designs.results")}
          </p>
          <select
            value={filters.sort}
            onChange={(e) =>
              updateFilters({ ...filters, sort: e.target.value as "newest" | "popular" })
            }
            aria-label={t("designs.sort")}
            className="min-w-0 rounded-full border border-[var(--card-border)] bg-[var(--background)] px-3 py-2.5 text-base outline-none focus:border-gold sm:w-auto sm:flex-none sm:py-2 sm:text-sm"
          >
            <option value="popular">{t("designs.popular")}</option>
            <option value="newest">{t("designs.newest")}</option>
          </select>
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full border border-maroon/30 bg-maroon/5 px-3 py-2.5 text-sm font-semibold text-maroon sm:flex-none sm:px-4 sm:py-2 lg:hidden dark:border-gold/40 dark:bg-gold/10 dark:text-gold"
          >
            <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden />
            <span className="truncate">
              {t("designs.filters")}
              {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </span>
          </button>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {chips.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={c.clear}
              className="inline-flex items-center gap-1 rounded-full bg-maroon/10 px-3 py-1 text-xs font-medium text-maroon dark:bg-gold/15 dark:text-gold"
            >
              {c.label}
              <X className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            className="text-xs font-semibold text-maroon underline underline-offset-2 dark:text-gold"
            onClick={() => {
              setSearchDraft("");
              updateFilters({
                category: "",
                style: "",
                color: "",
                sort: filters.sort,
                q: "",
              });
            }}
          >
            {t("designs.clearAll")}
          </button>
        </div>
      )}

      {/* Flex layout — no empty grid column when sidebar hides */}
      <div className="flex w-full flex-col gap-5 lg:flex-row lg:items-start lg:gap-6">
        <aside className="sticky top-24 hidden w-[220px] shrink-0 self-start overflow-y-auto overscroll-contain lg:block xl:w-[240px]" style={{ maxHeight: "calc(100vh - 7rem)" }}>
          <FilterSidebar
            filters={filters}
            onChange={updateFilters}
            availableColors={availableColors}
            designs={DESIGNS}
          />
        </aside>

        {filtersOpen && (
          <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal>
            <button
              type="button"
              className="absolute inset-0 bg-black/50"
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
            />
            <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-[var(--background)] p-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--muted)]/40" aria-hidden />
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-heading font-semibold">{t("designs.filters")}</h2>
                <button type="button" onClick={() => setFiltersOpen(false)} className="px-2 py-1 text-lg" aria-label="Close">
                  ✕
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                onChange={updateFilters}
                availableColors={availableColors}
                designs={DESIGNS}
              />
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className="flex-1 rounded-full border border-[var(--card-border)] py-3 text-sm"
                  onClick={() => {
                    setSearchDraft("");
                    updateFilters({
                      category: "",
                      style: "",
                      color: "",
                      sort: "popular",
                      q: "",
                    });
                  }}
                >
                  {t("designs.resetFilters")}
                </button>
                <button
                  type="button"
                  className="btn-maroon flex-1 rounded-full py-3 text-sm"
                  onClick={() => setFiltersOpen(false)}
                >
                  {t("designs.applyFilters")} ({filtered.length})
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <ProgressiveDesignGrid key={resetKey} designs={filtered} resetKey={resetKey} />
        </div>
      </div>
    </div>
  );
}

export default function DesignsPageClient() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1500px] px-4 py-20 text-center text-[var(--muted)]">
          Loading…
        </div>
      }
    >
      <DesignsContent />
    </Suspense>
  );
}
