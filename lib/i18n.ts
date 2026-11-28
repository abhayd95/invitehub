import en from "@/locales/en.json";
import hi from "@/locales/hi.json";

/** Locale codes supported by InviteHub copy */
export type Locale = "en" | "hi";

export const LOCALES: Locale[] = ["en", "hi"];

export const translations = { en, hi } as const;

export type TranslationKeys = typeof en;

/** Dot-path lookup, e.g. t(dict, "nav.home") */
export function getNested(obj: unknown, path: string): string {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in (current as object)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}

export function translate(locale: Locale, key: string): string {
  return getNested(translations[locale], key);
}
