/**
 * Helpers so InvitePreview / InviteWebsite always match category + design name.
 */

import type { Design } from "@/data/designs";

/** Canonical Lucide icon per category (never emoji). */
export const CATEGORY_PREVIEW_ICON: Record<string, string> = {
  birthday: "cake",
  wedding: "gem",
  anniversary: "heart",
  "baby-shower": "baby",
  engagement: "diamond",
  housewarming: "home",
  corporate: "briefcase",
  festival: "flame",
  party: "party",
  ceremony: "ceremony",
};

/** Detect Devanagari so we can switch to Noto Serif Devanagari. */
export function hasDevanagari(text: string): boolean {
  return /[\u0900-\u097F]/.test(text);
}

/** Script font only for short mixed-case Latin phrases — never ALL CAPS or Hindi. */
export function useScriptForGreeting(greeting: string): boolean {
  if (!greeting.trim()) return false;
  if (hasDevanagari(greeting)) return false;
  if (greeting === greeting.toUpperCase() && /[A-Z]/.test(greeting)) return false;
  if (greeting.length > 28) return false;
  return true;
}

export function getDesignIcon(design: Design): string {
  return CATEGORY_PREVIEW_ICON[design.category] ?? design.theme.icon ?? "sparkles";
}

export function priceFromLabel(locale: "en" | "hi", amount: number, formatPrice: (n: number, l: "en" | "hi") => string): string {
  return locale === "hi" ? `${formatPrice(amount, "hi")} से` : `From ${formatPrice(amount, "en")}`;
}
