"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import SearchBar from "@/components/SearchBar";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import Logo from "@/components/Logo";
import NavDropdown from "@/components/NavDropdown";
import { CategoryIcon } from "@/lib/icons";
import { SITE_CONFIG } from "@/lib/config";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/whatsapp";

type OpenMenu = "nav-categories" | "more" | null;

export default function Navbar() {
  const { t, locale } = useLanguage();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const overlay = isHome && !scrolled && !drawerOpen;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setDrawerOpen(false);
      setOpenMenu(null);
      setMobileCatsOpen(false);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const primaryLinks = [
    { href: "/", label: t("nav.home"), match: (p: string) => p === "/" },
    { href: "/designs", label: t("nav.allDesigns"), match: (p: string) => p.startsWith("/designs") },
    {
      href: "/trending",
      label: t("nav.trending"),
      match: (p: string) => p.startsWith("/trending"),
    },
    { href: "/pricing", label: t("nav.pricing"), match: (p: string) => p.startsWith("/pricing") },
    { href: "/how-it-works", label: t("nav.howItWorks"), match: (p: string) => p.startsWith("/how-it-works") },
  ];

  const moreLinks = [
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
    { href: "/faq", label: t("footer.faq") },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 pt-[env(safe-area-inset-top)] transition-all duration-300 ${
        drawerOpen ? "z-[70]" : "z-50"
      } ${overlay ? "bg-transparent" : "glass-nav shadow-md backdrop-blur-xl"}`}
    >
      <nav className="mx-auto max-w-7xl px-3 sm:px-5 lg:px-6" aria-label="Main">
        <div
          className={`flex items-center gap-2 transition-all duration-300 ${
            scrolled ? "h-14" : "h-16 md:h-[4.25rem]"
          }`}
        >
          <Link href="/" className="shrink-0" aria-label="InviteHub home">
            <Logo variant="full" showTagline={!scrolled} inverted={overlay} />
          </Link>

          <div className="ml-2 hidden items-center gap-0.5 xl:flex">
            {primaryLinks.slice(0, 1).map((l) => (
              <NavLink key={l.href} href={l.href} active={l.match(pathname)} overlay={overlay}>
                {l.label}
              </NavLink>
            ))}

            <NavDropdown
              id="nav-categories"
              openMenu={openMenu}
              setOpenMenu={setOpenMenu}
              label={t("nav.categories")}
              overlay={overlay}
            >
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  role="menuitem"
                  tabIndex={-1}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--foreground)] hover:bg-maroon/5 focus:bg-maroon/5 dark:hover:bg-gold/10 dark:focus:bg-gold/10"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-maroon/15 to-gold/20 text-maroon dark:text-gold">
                    <CategoryIcon name={c.icon} className="h-4 w-4" />
                  </span>
                  {locale === "hi" ? c.nameHi : c.name}
                </Link>
              ))}
            </NavDropdown>

            {primaryLinks.slice(1).map((l) => (
              <NavLink key={l.href} href={l.href} active={l.match(pathname)} overlay={overlay}>
                {l.label}
              </NavLink>
            ))}

            <NavDropdown
              id="more"
              openMenu={openMenu}
              setOpenMenu={setOpenMenu}
              label={t("nav.more")}
              overlay={overlay}
              align="right"
            >
              {moreLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  role="menuitem"
                  tabIndex={-1}
                  className="block whitespace-nowrap px-4 py-2.5 text-sm text-[var(--foreground)] hover:bg-maroon/5 focus:bg-maroon/5 dark:hover:bg-gold/10"
                >
                  {l.label}
                </Link>
              ))}
            </NavDropdown>
          </div>

          <div className="flex-1" />

          <SearchBar
            variant="navbar"
            className={`hidden max-w-[180px] md:block lg:max-w-[200px] xl:max-w-[220px] ${overlay ? "opacity-95" : ""}`}
          />

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <Link
              href="/request-invite"
              className="btn-gold hidden whitespace-nowrap rounded-full px-3.5 py-2 text-sm sm:inline-flex xl:px-4"
            >
              {t("nav.requestInvite")}
            </Link>
            <button
              type="button"
              className={`flex h-10 w-10 items-center justify-center rounded-full xl:hidden ${
                overlay ? "bg-white/15 text-gold-light" : "surface-card"
              }`}
              aria-label={drawerOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {drawerOpen && (
        <div className="max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto border-t border-[var(--card-border)] bg-[var(--background)] pb-[calc(6rem+env(safe-area-inset-bottom))] xl:hidden">
          <div className="space-y-1 px-4 py-4">
            <SearchBar variant="full" onNavigate={() => setDrawerOpen(false)} className="mb-4" />
            {primaryLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block whitespace-nowrap rounded-xl px-3 py-3 text-base font-medium hover:bg-maroon/5 dark:hover:bg-gold/10"
                onClick={() => setDrawerOpen(false)}
              >
                {l.label}
              </Link>
            ))}

            {/* Categories accordion */}
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium hover:bg-maroon/5 dark:hover:bg-gold/10"
              aria-expanded={mobileCatsOpen}
              onClick={() => setMobileCatsOpen((v) => !v)}
            >
              {t("nav.categories")}
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileCatsOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileCatsOpen && (
              <div className="ml-2 space-y-0.5 border-l border-[var(--card-border)] pl-2">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-maroon/5 dark:hover:bg-gold/10"
                    onClick={() => setDrawerOpen(false)}
                  >
                    <CategoryIcon name={c.icon} className="h-4 w-4 text-maroon dark:text-gold" />
                    {locale === "hi" ? c.nameHi : c.name}
                  </Link>
                ))}
              </div>
            )}

            {moreLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block whitespace-nowrap rounded-xl px-3 py-3 text-base font-medium hover:bg-maroon/5 dark:hover:bg-gold/10"
                onClick={() => setDrawerOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/request-invite"
              className="btn-gold mt-4 flex justify-center rounded-full px-4 py-3 text-sm"
              onClick={() => setDrawerOpen(false)}
            >
              {t("nav.requestInvite")}
            </Link>

            <div className="mt-6 border-t border-[var(--card-border)] pt-4">
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {t("footer.followUs")}
              </p>
              <div className="mt-2 flex gap-3 px-3">
                <a
                  href={SITE_CONFIG.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="InviteHub on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-maroon/10 text-maroon transition-colors hover:bg-gold hover:text-maroon-deep dark:bg-gold/15 dark:text-gold"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
                    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm6.5-.9a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2zM12 9a3 3 0 110 6 3 3 0 010-6z" />
                  </svg>
                </a>
                <a
                  href={buildWhatsAppUrl(generalEnquiryMessage(locale), { toBusiness: true })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="InviteHub on WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-maroon/10 text-maroon transition-colors hover:bg-gold hover:text-maroon-deep dark:bg-gold/15 dark:text-gold"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
                    <path d="M12 2a10 10 0 00-8.7 14.9L2 22l5.3-1.4A10 10 0 1012 2zm5.5 14.2c-.2.6-1.2 1.1-1.9 1.2-.5.1-1.1.2-3.6-.8-3.1-1.2-5.1-4.3-5.2-4.5-.2-.2-1.3-1.7-1.3-3.3 0-1.5.8-2.3 1.1-2.6.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.2 2.3 1.3.3.1.5.1.7-.1l.8-1c.2-.2.4-.2.6-.1l1.8.8c.2.1.4.2.4.4 0 .1 0 .7-.3 1.3z" />
                  </svg>
                </a>
              </div>
              <p className="mt-3 px-3 text-xs text-[var(--muted)]">
                {t("footer.developedBy")}{" "}
                <a
                  href={SITE_CONFIG.developer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-maroon hover:text-gold dark:text-gold"
                >
                  {SITE_CONFIG.developer.name}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  active,
  overlay,
  children,
}: {
  href: string;
  active?: boolean;
  overlay?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-gold ${
        overlay
          ? active
            ? "bg-white/15 text-gold"
            : "text-gold-light/90 hover:bg-white/10"
          : active
            ? "bg-maroon/5 text-maroon dark:bg-gold/10 dark:text-gold"
            : "hover:bg-maroon/5 dark:hover:bg-gold/10"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
