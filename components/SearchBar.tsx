"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { searchDesigns, type Design } from "@/data/designs";
import { CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryIcon, PreviewIcon } from "@/lib/icons";

interface SearchBarProps {
  /** Compact for navbar; full for mobile overlay */
  variant?: "navbar" | "full";
  onNavigate?: () => void;
  autoFocus?: boolean;
  className?: string;
}

export default function SearchBar({
  variant = "navbar",
  onNavigate,
  autoFocus = false,
  className = "",
}: SearchBarProps) {
  const { t, locale } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    if (query.trim().length < 1) return [] as Design[];
    return searchDesigns(query).slice(0, 6);
  }, [query]);

  const categoryHits = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nameHi.includes(q) ||
        c.slug.includes(q)
    ).slice(0, 3);
  }, [query]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setOpen(false);
    onNavigate?.();
    router.push(`/designs?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} role="search">
        <label htmlFor={`search-${variant}`} className="sr-only">
          {t("nav.searchPlaceholder")}
        </label>
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
          <input
            ref={inputRef}
            id={`search-${variant}`}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder={t("nav.searchPlaceholder")}
            className={`w-full rounded-full border border-[var(--card-border)] bg-[var(--card)] pl-9 pr-4 py-2 text-sm placeholder:text-[var(--muted)] focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-shadow ${
              variant === "full" ? "py-3 text-base" : "min-w-[160px] lg:min-w-[220px]"
            }`}
            autoComplete="off"
            aria-autocomplete="list"
            aria-controls={`search-suggestions-${variant}`}
          />
        </div>
      </form>

      {open && (results.length > 0 || categoryHits.length > 0) && (
        <ul
          id={`search-suggestions-${variant}`}
          className="absolute right-0 z-50 mt-2 max-h-80 w-[min(100vw-1.5rem,20rem)] overflow-auto rounded-xl surface-card py-2 shadow-xl"
        >
          {categoryHits.map((c) => (
            <li key={`cat-${c.slug}`}>
              <Link
                href={`/category/${c.slug}`}
                className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-maroon/5 dark:hover:bg-gold/10"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
              >
                <CategoryIcon name={c.icon} className="h-4 w-4 text-maroon dark:text-gold" />
                <span className="text-sm font-medium">
                  {locale === "hi" ? c.nameHi : c.name}
                </span>
                <span className="ml-auto text-[10px] uppercase tracking-wider text-[var(--muted)]">
                  Category
                </span>
              </Link>
            </li>
          ))}
          {results.map((d) => (
            <li key={d.id}>
              <Link
                href={`/design/${d.id}`}
                className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-maroon/5 dark:hover:bg-gold/10"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
              >
                <PreviewIcon name={d.theme.icon} className="h-4 w-4 text-maroon dark:text-gold" />
                <span className="text-sm font-medium line-clamp-1">
                  {locale === "hi" ? d.titleHi : d.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}
