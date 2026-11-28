"use client";

import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Design } from "@/data/designs";
import { getInviteTemplate, templateToEditor, type InviteEditorData } from "@/data/inviteTemplates";
import { useLanguage } from "@/context/LanguageContext";
import PreviewDock from "@/components/PreviewDock";
import VideoInvitePreview from "@/components/VideoInvitePreview";
import { applyDynamicSampleDates } from "@/lib/invite-data";
import { parseInviteDate, toISODate, formatInviteDate } from "@/lib/dates";
import type { InviteType } from "@/lib/config";

const InviteWebsite = dynamic(() => import("@/components/invite/InviteWebsite"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-svh items-center justify-center bg-maroon-deep text-gold-light">
      Loading invite…
    </div>
  ),
});

export default function PreviewPageClient({ design }: { design: Design }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { locale, t } = useLanguage();
  const [desktopLayout, setDesktopLayout] = useState(false);
  const [ready, setReady] = useState(false);
  const inviteType: InviteType = searchParams.get("type") === "video" ? "video" : "website";

  function setInviteType(next: InviteType) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("type", next);
    router.replace(`/preview/${design.id}/?${params.toString()}`, { scroll: false });
  }

  const base = useMemo(() => {
    const fromTpl = templateToEditor(getInviteTemplate(design.category), locale);
    const next: InviteEditorData = {
      ...fromTpl,
      names: searchParams.get("names") || fromTpl.names,
      dateLabel: searchParams.get("date") || fromTpl.dateLabel,
      venue: searchParams.get("venue") || fromTpl.venue,
      address: searchParams.get("address") || fromTpl.address,
      host: searchParams.get("host") || fromTpl.host,
      timeLabel: searchParams.get("time") || fromTpl.timeLabel,
      city: searchParams.get("city") || fromTpl.city,
      message: searchParams.get("message") || fromTpl.message,
      dateISO: fromTpl.dateISO,
    };
    const qDate = searchParams.get("date");
    if (qDate) {
      const parsed = parseInviteDate(qDate);
      if (parsed) {
        next.dateISO = toISODate(parsed);
        next.dateLabel = formatInviteDate(parsed, locale);
      }
    }
    return next;
  }, [design.category, locale, searchParams]);

  const [data, setData] = useState(base);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setData(applyDynamicSampleDates(base, design.category, locale));
      setReady(true);
    });
    return () => cancelAnimationFrame(id);
  }, [base, design.category, locale]);

  const theme = design.theme;
  const backdrop = `radial-gradient(ellipse at 50% 20%, ${theme.accentColor}55, transparent 55%), linear-gradient(160deg, ${theme.gradientFrom}, ${theme.gradientVia ?? theme.gradientFrom}, ${theme.gradientTo})`;

  return (
    <div className="relative h-[100dvh] overflow-hidden" style={{ background: backdrop }}>
      <div className="pointer-events-none absolute inset-0 scale-110 opacity-60 blur-3xl" style={{ background: backdrop }} aria-hidden />

      <div className="relative mx-auto flex h-full max-w-6xl flex-col md:px-6 md:py-6">
        <div className="flex w-full shrink-0 items-center justify-between gap-2 px-3 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))] md:mx-auto md:mb-3 md:max-w-[480px] md:px-0 md:pt-0">
          <div className="flex rounded-full border border-white/20 bg-black/40 p-0.5 backdrop-blur">
            {(["website", "video"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setInviteType(key)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                  inviteType === key ? "bg-gold text-maroon-deep" : "text-white/80"
                }`}
              >
                {key === "website" ? t("pricing.websiteTab") : t("pricing.videoTab")}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setDesktopLayout((v) => !v)}
            className="hidden rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur md:inline-flex"
          >
            {desktopLayout ? "Phone layout" : "Desktop layout"}
          </button>
        </div>

        <div
          className={`relative min-h-0 w-full flex-1 overflow-hidden shadow-2xl md:mx-auto md:h-[min(860px,calc(100dvh-8rem))] md:flex-none md:rounded-[2rem] md:border md:border-white/10 ${
            desktopLayout && inviteType === "website" ? "md:max-w-4xl" : "md:max-w-[480px]"
          }`}
        >
          {inviteType === "website" && !desktopLayout && (
            <div
              className="pointer-events-none absolute left-1/2 top-2 z-10 hidden h-6 w-28 -translate-x-1/2 rounded-full bg-black/80 md:block"
              aria-hidden
            />
          )}
          {ready &&
            (inviteType === "video" ? (
              <div className="flex h-full items-center justify-center bg-black/30 p-0 md:p-4">
                <div className="h-full max-h-full w-full max-w-[420px]">
                  <VideoInvitePreview design={design} data={data} className="h-full rounded-none md:rounded-2xl" />
                </div>
              </div>
            ) : (
              <InviteWebsite
                design={design}
                data={data}
                fullscreen
                bottomPad
                scrollMarker
                className="h-full"
              />
            ))}
        </div>
      </div>

      {ready && <PreviewDock design={design} data={data} inviteType={inviteType} />}
    </div>
  );
}
