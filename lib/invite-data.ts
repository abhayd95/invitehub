import type { InviteEditorData } from "@/data/inviteTemplates";
import {
  futureSampleDate,
  formatInviteDate,
  toISODate,
  parseInviteDate,
} from "@/lib/dates";

/**
 * Client-only: replace sample/past template dates with today+30..60 so countdowns tick.
 * Call after mount to avoid hydration mismatch.
 */
export function applyDynamicSampleDates(
  data: InviteEditorData,
  category: string,
  locale: "en" | "hi"
): InviteEditorData {
  const existing = parseInviteDate(data.dateISO) || parseInviteDate(data.dateLabel);
  if (existing && existing.getTime() > Date.now()) {
    // Keep future dates; sync ISO from label if missing/invalid
    return {
      ...data,
      dateISO: data.dateISO && !Number.isNaN(Date.parse(data.dateISO)) ? data.dateISO : toISODate(existing),
      dateLabel: data.dateLabel || formatInviteDate(existing, locale),
    };
  }
  const d = futureSampleDate(category);
  return {
    ...data,
    dateISO: toISODate(d),
    dateLabel: formatInviteDate(d, locale),
  };
}

/** When the user edits the date label, keep dateISO in sync when parseable. */
export function syncDateFields(partial: Partial<InviteEditorData>): Partial<InviteEditorData> {
  if (partial.dateLabel != null) {
    const parsed = parseInviteDate(partial.dateLabel);
    if (parsed) return { ...partial, dateISO: toISODate(parsed) };
  }
  return partial;
}
