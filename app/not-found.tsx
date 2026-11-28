import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";
import { LogoIcon } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center md:py-32">
      <div className="relative mx-auto mb-8 flex h-64 w-48 flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-gold/50 bg-gradient-to-br from-maroon-deep via-burgundy to-purple-deep text-gold-light shadow-xl">
        <LogoIcon className="mb-3 h-14 w-14" />
        <p className="font-script text-3xl text-gold">404</p>
        <p className="font-heading mt-2 text-sm opacity-80">Invite not found</p>
        <span className="absolute left-3 top-2 text-gold/50" aria-hidden>
          ✦
        </span>
        <span className="absolute bottom-2 right-3 text-gold/50" aria-hidden>
          ✧
        </span>
      </div>

      <h1 className="font-heading text-3xl text-maroon dark:text-gold md:text-4xl">Page not found</h1>
      <p className="mt-3 text-[var(--muted)]">
        This invitation seems to have gone missing. Let&apos;s get you back to the celebration.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-maroon rounded-full px-6 py-3 text-sm">
          Back to {SITE_CONFIG.name}
        </Link>
        <Link href="/designs" className="btn-gold rounded-full px-6 py-3 text-sm">
          Browse Designs
        </Link>
      </div>
    </div>
  );
}
