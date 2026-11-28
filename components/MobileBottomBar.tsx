"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import SearchBar from "@/components/SearchBar";

export default function MobileBottomBar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  const items = [
    { href: "/", label: t("mobile.home"), icon: HomeIcon, match: (p: string) => p === "/" },
    {
      href: "/#categories",
      label: t("mobile.categories"),
      icon: GridIcon,
      match: (p: string) => p.startsWith("/category") || p.startsWith("/designs"),
    },
    { href: "#search", label: t("mobile.search"), icon: SearchIcon, match: () => false, action: "search" as const },
    {
      href: "/request-invite",
      label: t("mobile.request"),
      icon: SparkIcon,
      match: (p: string) => p.startsWith("/request-invite"),
    },
  ];

  return (
    <>
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 md:hidden"
          role="dialog"
          aria-modal
          aria-label={t("mobile.search")}
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="absolute bottom-20 left-4 right-4 surface-card rounded-2xl p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3">
              <p className="font-heading font-semibold">{t("mobile.search")}</p>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-sm text-[var(--muted)] px-2 py-1"
                aria-label={t("nav.closeMenu")}
              >
                ✕
              </button>
            </div>
            <SearchBar variant="full" autoFocus onNavigate={() => setSearchOpen(false)} />
          </div>
        </div>
      )}

      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--card-border)] pb-[env(safe-area-inset-bottom)] glass-nav md:hidden"
        aria-label="Mobile quick navigation"
      >
        <ul className="grid grid-cols-4 h-16">
          {items.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            if (item.action === "search") {
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    className={`flex h-full w-full flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-medium leading-tight ${
                      searchOpen ? "text-maroon dark:text-gold" : "text-[var(--muted)]"
                    }`}
                    aria-label={item.label}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                </li>
              );
            }
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex h-full w-full flex-col items-center justify-center gap-0.5 px-1 text-center text-[10px] font-medium leading-tight ${
                    active ? "text-maroon dark:text-gold" : "text-[var(--muted)]"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 3.2 3 11h2v9h5v-6h4v6h5v-9h2L12 3.2Z" />
    </svg>
  );
}

function GridIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" />
    </svg>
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

function SparkIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2l1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5L12 2Zm7 10 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3ZM5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15Z" />
    </svg>
  );
}
