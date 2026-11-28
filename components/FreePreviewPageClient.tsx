"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTrendingDesigns, type Design } from "@/data/designs";
import { useLanguage } from "@/context/LanguageContext";
import { usePreview } from "@/context/PreviewContext";
import InviteThumb from "@/components/InviteThumb";
import { formatPrice, getStartingPrice } from "@/lib/config";

/**
 * Free preview builder — pick design (horizontal scroll), type names, open live preview.
 */
export default function FreePreviewPageClient() {
  const { t, locale } = useLanguage();
  const { openPreview } = usePreview();
  const designs = useMemo(() => getTrendingDesigns(12), []);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [design, setDesign] = useState<Design>(() => designs[0]!);
  const [nameA, setNameA] = useState("");
  const [nameB, setNameB] = useState("");
  const [fullTitle, setFullTitle] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [venue, setVenue] = useState("");
  const [address, setAddress] = useState("");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const title = locale === "hi" ? design.titleHi : design.title;
  const price = formatPrice(getStartingPrice("website"), locale);

  const composedNames =
    fullTitle.trim() ||
    [nameA.trim(), nameB.trim()].filter(Boolean).join(locale === "hi" ? " और " : " & ") ||
    (locale === "hi" ? design.titleHi : design.title);

  function updateScrollArrows() {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 6);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
  }

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateScrollArrows();
    el.addEventListener("scroll", updateScrollArrows, { passive: true });
    window.addEventListener("resize", updateScrollArrows);
    return () => {
      el.removeEventListener("scroll", updateScrollArrows);
      window.removeEventListener("resize", updateScrollArrows);
    };
  }, [step, designs.length]);

  function scrollDesigns(dir: "left" | "right") {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -120 : 120, behavior: "smooth" });
  }

  function launchPreview() {
    try {
      sessionStorage.setItem(
        "invitehub-free-preview-draft",
        JSON.stringify({
          designId: design.id,
          names: composedNames,
          city,
          date,
          time,
          venue,
          address,
        })
      );
    } catch {
      /* ignore */
    }
    openPreview(design, designs);
  }

  return (
    <div className="min-h-svh bg-[#f9f3e7] text-[#3b2418]">
      <div className="mx-auto w-full max-w-md px-4 pb-32 pt-5 sm:max-w-lg sm:px-6 sm:pt-8">
        <div className="flex items-center gap-3 rounded-2xl border border-[#e6dcc8] bg-white p-3 shadow-sm">
          <div className="h-16 w-12 shrink-0 overflow-hidden rounded-xl border border-[#e6dcc8] bg-[#f3eee6]">
            <InviteThumb design={design} className="h-full w-full rounded-none" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a6f5a]">
              {t("createPreview.yourDesign")}
            </p>
            <p className="truncate font-heading text-[15px] font-semibold leading-snug">
              {title}
            </p>
            <p className="mt-0.5 text-xs font-medium text-maroon">{price}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2" aria-hidden>
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`h-1.5 rounded-full transition-colors ${step >= n ? "bg-maroon" : "bg-[#e0d5c4]"}`}
            />
          ))}
        </div>

        <h1 className="font-heading mt-5 text-[1.75rem] font-semibold tracking-tight text-maroon-deep sm:text-3xl">
          {step === 1
            ? t("createPreview.stepNames")
            : step === 2
              ? t("createPreview.stepEvent")
              : t("createPreview.stepPreview")}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#6b5a4e]">{t("createPreview.subtitle")}</p>

        {step === 1 && (
          <div className="mt-6 space-y-6">
            <div>
              <p className="mb-3 text-sm font-semibold">{t("createPreview.pickDesign")}</p>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => scrollDesigns("left")}
                  disabled={!canLeft}
                  className="absolute left-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e0d5c4] bg-white/95 text-maroon shadow disabled:opacity-0"
                  aria-label="Scroll designs left"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollDesigns("right")}
                  disabled={!canRight}
                  className="absolute right-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e0d5c4] bg-white/95 text-maroon shadow disabled:opacity-0"
                  aria-label="Scroll designs right"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                {/* fieldset breaks overflow scroll — plain div + min-w-0 required */}
                <div
                  ref={scrollerRef}
                  className="flex min-w-0 gap-3 overflow-x-auto overscroll-x-contain scroll-smooth px-1 py-1 touch-pan-x no-scrollbar"
                  style={{ WebkitOverflowScrolling: "touch" }}
                  role="listbox"
                  aria-label={t("createPreview.pickDesign")}
                >
                  {designs.map((d) => {
                    const active = d.id === design.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => setDesign(d)}
                        className={`w-[92px] shrink-0 snap-start overflow-hidden rounded-2xl border-2 bg-white transition ${
                          active
                            ? "border-maroon shadow-md ring-2 ring-maroon/15"
                            : "border-[#eadfce] opacity-90 hover:opacity-100"
                        }`}
                        aria-label={locale === "hi" ? d.titleHi : d.title}
                      >
                        <InviteThumb design={d} className="rounded-[0.85rem]" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <NameField
              label={`${t("createPreview.groom")} *`}
              value={nameA}
              onChange={setNameA}
              placeholder="Abhay"
              stylish
            />
            <NameField
              label={t("createPreview.partner")}
              value={nameB}
              onChange={setNameB}
              placeholder="Shreya"
              stylish
            />
            <Field
              label={t("createPreview.orTitle")}
              value={fullTitle}
              onChange={setFullTitle}
              placeholder={locale === "hi" ? "रिया का जन्मदिन" : "Riya's 1st Birthday"}
            />
            <Field
              label={`${t("createPreview.city")} *`}
              value={city}
              onChange={setCity}
              placeholder="Mumbai"
            />
          </div>
        )}

        {step === 2 && (
          <div className="mt-6 space-y-5">
            <Field label={`${t("createPreview.date")} *`} value={date} onChange={setDate} placeholder="31 December 2026" />
            <Field label={t("createPreview.time")} value={time} onChange={setTime} placeholder="7:00 PM" />
            <Field label={`${t("createPreview.venue")} *`} value={venue} onChange={setVenue} placeholder="Shubh Mangal Karyalay" />
            <Field
              label={t("createPreview.address")}
              value={address}
              onChange={setAddress}
              placeholder="Station Road, Dadar West"
            />
          </div>
        )}

        {step === 3 && (
          <div className="mt-6 space-y-4 rounded-2xl border border-[#e6dcc8] bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8a6f5a]">
              {t("createPreview.liveHint")}
            </p>
            <p className="font-script text-3xl text-maroon-deep">{composedNames}</p>
            <p className="text-sm text-[#6b5a4e]">{[date, time].filter(Boolean).join(" · ") || "—"}</p>
            <p className="text-sm text-[#6b5a4e]">
              {[venue, address, city].filter(Boolean).join(", ") || "—"}
            </p>
            <p className="font-heading text-sm font-semibold text-maroon">{title}</p>
            <button type="button" onClick={launchPreview} className="btn-free-preview mt-2">
              {t("createPreview.preview")}
            </button>
          </div>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e6dcc8] bg-[#f9f3e7]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-md items-center gap-2 px-4 py-3 sm:max-w-lg">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d9cdb8] bg-white text-maroon"
              aria-label={t("createPreview.back")}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : (
            <Link
              href="/"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d9cdb8] bg-white text-maroon"
              aria-label={t("createPreview.back")}
            >
              <ChevronLeft className="h-5 w-5" />
            </Link>
          )}

          <button
            type="button"
            onClick={launchPreview}
            className="h-12 shrink-0 rounded-xl border border-[#c9a86a] bg-white px-4 text-sm font-semibold text-maroon"
          >
            {t("createPreview.preview")}
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              className="h-12 flex-1 rounded-xl bg-maroon text-sm font-semibold text-white shadow-md"
            >
              {t("createPreview.next")}
            </button>
          ) : (
            <Link
              href={`/request-invite?design=${design.id}&type=website`}
              className="flex h-12 flex-1 items-center justify-center rounded-xl bg-maroon text-sm font-semibold text-white shadow-md"
            >
              {t("createPreview.request")}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#3b2418]">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#ddd2c0] bg-white px-4 py-3.5 text-base text-[#3b2418] outline-none transition placeholder:text-[#b5a698] focus:border-maroon/45 focus:ring-2 focus:ring-maroon/15"
      />
    </label>
  );
}

/** Name inputs — elegant serif/script look like invitation typography. */
function NameField({
  label,
  value,
  onChange,
  placeholder,
  stylish,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  stylish?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#3b2418]">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl border border-[#ddd2c0] bg-white px-4 py-3.5 text-[#3b2418] outline-none transition placeholder:text-[#a8907c] focus:border-maroon/45 focus:ring-2 focus:ring-maroon/15 ${
          stylish
            ? "font-heading text-xl font-semibold tracking-wide placeholder:font-script placeholder:text-2xl placeholder:font-normal"
            : "text-base"
        }`}
      />
    </label>
  );
}
