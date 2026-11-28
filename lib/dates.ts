/**
 * Client-safe date helpers for invite countdowns.
 * Sample dates are computed as today + offset to avoid past-event "00" timers.
 */

const WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS_HI = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
const MONTHS_HI = [
  "जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर",
];

/** Stable per-category day offset (30–60) so the same category keeps a consistent sample. */
export function categoryDayOffset(category: string): number {
  let hash = 0;
  for (let i = 0; i < category.length; i++) hash = (hash * 31 + category.charCodeAt(i)) >>> 0;
  return 30 + (hash % 31);
}

/** Future Date at ~19:00 local for category samples. */
export function futureSampleDate(category: string, from = new Date()): Date {
  const d = new Date(from);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + categoryDayOffset(category));
  d.setHours(19, 0, 0, 0);
  return d;
}

export function toISODate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const offset = -d.getTimezoneOffset();
  const sign = offset >= 0 ? "+" : "-";
  const oh = pad(Math.floor(Math.abs(offset) / 60));
  const om = pad(Math.abs(offset) % 60);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00${sign}${oh}:${om}`;
}

export function formatInviteDate(d: Date, locale: "en" | "hi" = "en"): string {
  if (locale === "hi") {
    return `${WEEKDAYS_HI[d.getDay()]}, ${d.getDate()} ${MONTHS_HI[d.getMonth()]} ${d.getFullYear()}`;
  }
  return `${WEEKDAYS_EN[d.getDay()]}, ${d.getDate()} ${MONTHS_EN[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Robust parse: ISO first, then common EN labels like "Saturday, 15 August 2026".
 * Returns null if unparseable.
 */
export function parseInviteDate(input?: string | null): Date | null {
  if (!input?.trim()) return null;
  const raw = input.trim();

  const iso = Date.parse(raw);
  if (!Number.isNaN(iso)) return new Date(iso);

  // "Saturday, 15 August 2026" / "15 August 2026"
  const m = raw.match(
    /(?:(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s*,\s*)?(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/i
  );
  if (m) {
    const day = Number(m[1]);
    const monthName = m[2].toLowerCase();
    const year = Number(m[3]);
    const monthIdx = MONTHS_EN.findIndex((x) => x.toLowerCase().startsWith(monthName.slice(0, 3)));
    if (monthIdx >= 0) {
      const d = new Date(year, monthIdx, day, 19, 0, 0, 0);
      if (!Number.isNaN(d.getTime())) return d;
    }
  }

  // "17/01/2027" or "2027-01-17"
  const slash = raw.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if (slash) {
    const d = new Date(Number(slash[3]), Number(slash[2]) - 1, Number(slash[1]), 19, 0, 0, 0);
    if (!Number.isNaN(d.getTime())) return d;
  }

  return null;
}

export type CountdownState =
  | { status: "live"; days: number; hours: number; mins: number; secs: number }
  | { status: "today" }
  | { status: "past"; dateLabel: string };

export function computeCountdown(targetMs: number, nowMs: number, pastLabel: string): CountdownState {
  const startOfToday = new Date(nowMs);
  startOfToday.setHours(0, 0, 0, 0);
  const endOfToday = new Date(startOfToday);
  endOfToday.setDate(endOfToday.getDate() + 1);

  if (targetMs < startOfToday.getTime()) {
    return { status: "past", dateLabel: pastLabel };
  }
  if (targetMs < endOfToday.getTime() && targetMs <= nowMs) {
    return { status: "today" };
  }

  const diff = Math.max(0, targetMs - nowMs);
  return {
    status: "live",
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    mins: Math.floor((diff % 3600000) / 60000),
    secs: Math.floor((diff % 60000) / 1000),
  };
}
