"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import type { Design, DesignStyle } from "@/data/designs";
import { useLanguage } from "@/context/LanguageContext";

export interface DesignFilters {
  category: string;
  style: string;
  color: string;
  sort: "newest" | "popular";
  q: string;
}

interface FilterSidebarProps {
  filters: DesignFilters;
  onChange: (next: DesignFilters) => void;
  availableColors: string[];
  designs?: Design[];
  className?: string;
}

const STYLES: DesignStyle[] = ["modern", "traditional", "minimal", "floral", "royal"];

export default function FilterSidebar({
  filters,
  onChange,
  availableColors,
  designs = [],
  className = "",
}: FilterSidebarProps) {
  const { t, locale } = useLanguage();

  function patch(partial: Partial<DesignFilters>) {
    onChange({ ...filters, ...partial });
  }

  function clearAll() {
    onChange({
      category: "",
      style: "",
      color: "",
      sort: filters.sort,
      q: filters.q,
    });
  }

  const hasActive = Boolean(filters.category || filters.style || filters.color);

  function countCategory(slug: string) {
    return designs.filter((d) => d.category === slug).length;
  }
  function countStyle(s: string) {
    return designs.filter((d) => d.style === s).length;
  }
  function countColor(c: string) {
    return designs.filter((d) => d.colors.includes(c)).length;
  }

  return (
    <aside
      className={`rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-4 shadow-[var(--shadow)] sm:p-5 ${className}`}
      aria-label={t("designs.filters")}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-heading text-lg font-semibold">{t("designs.filters")}</h2>
        {hasActive && (
          <button
            type="button"
            onClick={clearAll}
            className="shrink-0 text-xs font-semibold text-maroon underline underline-offset-2 dark:text-gold"
          >
            {t("designs.clear")}
          </button>
        )}
      </div>

      <Collapsible label={t("designs.category")} defaultOpen>
        <div className="max-h-56 space-y-0.5 overflow-y-auto pr-1">
          <FilterRow
            active={!filters.category}
            onClick={() => patch({ category: "" })}
            label={t("designs.all")}
            count={designs.length}
          />
          {CATEGORIES.map((c) => (
            <FilterRow
              key={c.slug}
              active={filters.category === c.slug}
              onClick={() => patch({ category: filters.category === c.slug ? "" : c.slug })}
              label={locale === "hi" ? c.nameHi : c.name}
              count={countCategory(c.slug)}
            />
          ))}
        </div>
      </Collapsible>

      <Collapsible label={t("designs.style")} defaultOpen={Boolean(filters.style)}>
        <div className="flex flex-wrap gap-2">
          {STYLES.map((s) => (
            <Chip
              key={s}
              active={filters.style === s}
              onClick={() => patch({ style: filters.style === s ? "" : s })}
            >
              {t(`styles.${s}`)}
              <span className="ml-1 opacity-60">({countStyle(s)})</span>
            </Chip>
          ))}
        </div>
      </Collapsible>

      <Collapsible label={t("designs.color")} defaultOpen={Boolean(filters.color)}>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((color) => (
            <Chip
              key={color}
              active={filters.color === color}
              onClick={() => patch({ color: filters.color === color ? "" : color })}
            >
              <span
                className="mr-1.5 inline-block h-3 w-3 shrink-0 rounded-full border border-black/15 dark:border-white/20"
                style={{ background: colorSwatch(color) }}
                aria-hidden
              />
              <span className="capitalize">{color}</span>
              <span className="ml-1 opacity-60">({countColor(color)})</span>
            </Chip>
          ))}
        </div>
      </Collapsible>

      <Collapsible label={t("designs.sort")} defaultOpen>
        <div className="flex flex-col gap-1.5">
          {(
            [
              ["popular", t("designs.popular")],
              ["newest", t("designs.newest")],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => patch({ sort: value })}
              className={`rounded-lg px-3 py-2 text-left text-sm ${
                filters.sort === value
                  ? "bg-maroon/10 font-semibold text-maroon dark:bg-gold/15 dark:text-gold"
                  : "hover:bg-maroon/5"
              }`}
              aria-pressed={filters.sort === value}
            >
              {label}
            </button>
          ))}
        </div>
      </Collapsible>
    </aside>
  );
}

function Collapsible({
  label,
  children,
  defaultOpen = false,
}: {
  label: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="mb-3 border-b border-[var(--card-border)] pb-3 last:mb-0 last:border-0 last:pb-0">
      <button
        type="button"
        className="mb-2 flex w-full items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && children}
    </div>
  );
}

function FilterRow({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm ${
        active
          ? "bg-maroon/10 font-semibold text-maroon dark:bg-gold/15 dark:text-gold"
          : "hover:bg-maroon/5"
      }`}
      aria-pressed={active}
    >
      <span className="truncate pr-2">{label}</span>
      <span className="shrink-0 text-xs tabular-nums text-[var(--muted)]">{count}</span>
    </button>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center rounded-full border px-2.5 py-1.5 text-xs transition-colors ${
        active
          ? "border-maroon bg-maroon text-gold-light dark:border-gold dark:bg-gold dark:text-maroon-deep"
          : "border-[var(--card-border)] hover:border-gold/60"
      }`}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}

function colorSwatch(name: string): string {
  const map: Record<string, string> = {
    white: "#f8fafc",
    black: "#111827",
    gold: "#d4af37",
    red: "#dc2626",
    maroon: "#7b1e3a",
    pink: "#ec4899",
    rose: "#e11d48",
    coral: "#f97316",
    blue: "#2563eb",
    navy: "#1e3a5f",
    teal: "#0d9488",
    green: "#16a34a",
    sage: "#84a98c",
    purple: "#7c3aed",
    lavender: "#a78bfa",
    cream: "#f5efe6",
    ivory: "#fffff0",
    orange: "#ea580c",
    yellow: "#eab308",
    amber: "#d97706",
    brown: "#92400e",
    peach: "#fdba74",
    mint: "#6ee7b7",
    silver: "#94a3b8",
  };
  return map[name.toLowerCase()] ?? "#78716c";
}
