"use client";

import { useId } from "react";
import { SITE_CONFIG } from "@/lib/config";

export type LogoVariant = "full" | "icon" | "wordmark";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  showTagline?: boolean;
  inverted?: boolean;
}

/**
 * InviteHub logo — wax-seal emblem + Playfair wordmark.
 */
export default function Logo({
  variant = "full",
  className = "",
  showTagline = false,
  inverted = false,
}: LogoProps) {
  const wordInvite = inverted ? "text-gold-light" : "text-maroon dark:text-gold";
  const wordHub = inverted
    ? "bg-gradient-to-r from-gold-light via-gold to-amber-500 bg-clip-text text-transparent"
    : "bg-gradient-to-r from-amber-700 via-gold to-amber-500 bg-clip-text text-transparent dark:from-gold-light dark:via-gold dark:to-amber-400";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {(variant === "full" || variant === "icon") && (
        <LogoIcon className={variant === "icon" ? "h-9 w-9" : "h-8 w-8 md:h-9 md:w-9"} />
      )}
      {variant !== "icon" && (
        <span className="flex flex-col leading-none">
          <span className="font-heading whitespace-nowrap text-xl font-bold tracking-tight md:text-2xl">
            <span className={wordInvite}>Invite</span>
            <span className={wordHub}>Hub</span>
          </span>
          {showTagline && (
            <span
              className={`mt-1 hidden text-[9px] uppercase tracking-[0.22em] sm:block ${
                inverted ? "text-gold-light/70" : "text-[var(--muted)]"
              }`}
            >
              Digital Invitations
            </span>
          )}
        </span>
      )}
      <span className="sr-only">{SITE_CONFIG.name}</span>
    </span>
  );
}

/** Wax-seal badge with embossed envelope — unique gradient IDs per instance. */
export function LogoIcon({ className = "h-9 w-9" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const env = `ih-env-${uid}`;
  const gold = `ih-gold-${uid}`;
  const shine = `ih-shine-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 drop-shadow-sm ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id={env} x1="8" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9B2C4A" />
          <stop offset="0.45" stopColor="#5C1530" />
          <stop offset="1" stopColor="#2E1065" />
        </linearGradient>
        <linearGradient id={gold} x1="12" y1="10" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5E6C8" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#B8860B" />
        </linearGradient>
        <radialGradient id={shine} cx="30%" cy="25%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Outer gold ring */}
      <circle cx="24" cy="24" r="22" fill={`url(#${env})`} />
      <circle cx="24" cy="24" r="22" fill={`url(#${shine})`} />
      <circle cx="24" cy="24" r="20.5" stroke={`url(#${gold})`} strokeWidth="1.4" fill="none" opacity="0.9" />
      <circle cx="24" cy="24" r="18.5" stroke={`url(#${gold})`} strokeWidth="0.6" fill="none" opacity="0.35" />
      {/* Envelope */}
      <path
        d="M13 19h22a1.8 1.8 0 011.8 1.8v12.4a1.8 1.8 0 01-1.8 1.8H13a1.8 1.8 0 01-1.8-1.8V20.8A1.8 1.8 0 0113 19z"
        fill={`url(#${gold})`}
        fillOpacity="0.18"
        stroke={`url(#${gold})`}
        strokeWidth="1.5"
      />
      <path
        d="M11.8 20.2L24 28.2l12.2-8"
        stroke={`url(#${gold})`}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Heart */}
      <path
        d="M24 16.4c-.55-1.3-2.2-1.65-3.1-.65-.85.85-.75 2.15.2 3L24 21.3l2.9-2.55c.95-.85 1.05-2.15.2-3-0.9-1-2.55-.65-3.1.65z"
        fill={`url(#${gold})`}
      />
      {/* Sparkle */}
      <path
        d="M34.5 13.2l.55 1.35 1.35.55-1.35.55-.55 1.35-.55-1.35-1.35-.55 1.35-.55.55-1.35z"
        fill="#F5E6C8"
      />
    </svg>
  );
}
