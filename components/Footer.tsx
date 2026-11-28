"use client";

import Link from "next/link";
import { SITE_CONFIG, dualStartingLabel } from "@/lib/config";
import { CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import Logo from "@/components/Logo";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/whatsapp";

/**
 * Site footer — brand + IG/WA, quick links, all categories, help/legal.
 * Extra bottom padding clears floating WhatsApp + scroll-to-top.
 */
export default function Footer() {
  const { t, locale } = useLanguage();
  const year = 2026;
  const waHref = buildWhatsAppUrl(generalEnquiryMessage(locale), { toBusiness: true });
  const tagline = locale === "hi" ? SITE_CONFIG.taglineHi : SITE_CONFIG.tagline;

  return (
    <footer className="mt-auto border-t border-gold/20 bg-maroon-deep pb-28 text-gold-light md:pb-20">
      <div className="ornament-divider mx-auto max-w-7xl" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" aria-label="InviteHub home">
              <Logo variant="full" inverted />
            </Link>
            <p className="mt-3 max-w-xs text-sm text-gold-light/80">{tagline}</p>
            <p className="mt-2 text-sm font-semibold text-gold">{dualStartingLabel(locale)}</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gold">
              {t("footer.followUs")}
            </p>
            <div className="mt-2 flex gap-3">
              <SocialLink
                href={SITE_CONFIG.instagramLink}
                label="InviteHub on Instagram"
              >
                <InstagramIcon />
              </SocialLink>
              <SocialLink href={waHref} label="InviteHub on WhatsApp">
                <WhatsAppIcon />
              </SocialLink>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold text-gold">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-2 text-sm text-gold-light/80">
              <li>
                <Link href="/" className="transition-colors hover:text-gold">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link href="/designs" className="transition-colors hover:text-gold">
                  {t("nav.allDesigns")}
                </Link>
              </li>
              <li>
                <Link href="/trending" className="transition-colors hover:text-gold">
                  {t("nav.trending")}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="transition-colors hover:text-gold">
                  {t("nav.pricing")}
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="transition-colors hover:text-gold">
                  {t("nav.howItWorks")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-gold">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link href="/request-invite" className="transition-colors hover:text-gold">
                  {t("nav.requestInvite")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories — all */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold text-gold">
              {t("footer.categories")}
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-gold-light/80">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/category/${c.slug}`}
                    className="transition-colors hover:text-gold"
                  >
                    {locale === "hi" ? c.nameHi : c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Legal */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold text-gold">
              {t("footer.helpLegal")}
            </h3>
            <ul className="space-y-2 text-sm text-gold-light/80">
              <li>
                <Link href="/faq" className="transition-colors hover:text-gold">
                  {t("footer.faq")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-gold">
                  {t("footer.contact")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-gold">
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-gold">
                  {t("footer.terms")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-center text-xs text-gold-light/60 sm:flex-row sm:text-left">
          <p>
            © {year} {SITE_CONFIG.name}. {t("footer.copyright")}
          </p>
          <p>
            {t("footer.developedBy")}{" "}
            <a
              href={SITE_CONFIG.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold-light/80 transition-colors hover:text-gold"
            >
              {SITE_CONFIG.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-maroon-deep"
    >
      {children}
    </a>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm6.5-.9a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2zM12 9a3 3 0 110 6 3 3 0 010-6z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path d="M12 2a10 10 0 00-8.7 14.9L2 22l5.3-1.4A10 10 0 1012 2zm5.5 14.2c-.2.6-1.2 1.1-1.9 1.2-.5.1-1.1.2-3.6-.8-3.1-1.2-5.1-4.3-5.2-4.5-.2-.2-1.3-1.7-1.3-3.3 0-1.5.8-2.3 1.1-2.6.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.2 2.3 1.3.3.1.5.1.7-.1l.8-1c.2-.2.4-.2.6-.1l1.8.8c.2.1.4.2.4.4 0 .1 0 .7-.3 1.3z" />
    </svg>
  );
}
