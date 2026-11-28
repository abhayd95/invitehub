"use client";

import { Suspense, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/data/categories";
import { getDesignById } from "@/data/designs";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import InviteThumb from "@/components/InviteThumb";
import {
  SITE_CONFIG,
  formatPrice,
  getPlan,
  type InviteType,
  type PlanKey,
} from "@/lib/config";
import { buildWhatsAppUrl, requestInviteMessage } from "@/lib/whatsapp";

const PLANS: PlanKey[] = ["basic", "standard", "premium"];

function RequestInner() {
  const { t, locale } = useLanguage();
  const searchParams = useSearchParams();

  const designId = searchParams.get("design") ?? "";
  const design = designId ? getDesignById(designId) : undefined;
  const initialType: InviteType = searchParams.get("type") === "video" ? "video" : "website";
  const initialPlan = (searchParams.get("plan") as PlanKey | null) || "standard";
  const combo = searchParams.get("combo") === "1";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [inviteType, setInviteType] = useState<InviteType>(initialType);
  const [plan, setPlan] = useState<PlanKey | "">(
    PLANS.includes(initialPlan) ? initialPlan : "standard"
  );
  const [category, setCategory] = useState(design?.category ?? "");
  const [names, setNames] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const categoryLabel = useMemo(() => {
    if (!category) return "";
    const c = CATEGORIES.find((x) => x.slug === category);
    return c ? (locale === "hi" ? c.nameHi : c.name) : category;
  }, [category, locale]);

  const waMessage = requestInviteMessage(locale, {
    name: name || (locale === "hi" ? "अतिथि" : "Guest"),
    phone: phone || "—",
    email,
    type: inviteType,
    plan,
    category: categoryLabel,
    designId: design?.id,
    designTitle: design ? (locale === "hi" ? design.titleHi : design.title) : undefined,
    names,
    date,
    time,
    venue,
    city,
    message,
    combo,
  });

  async function onSubmitForm(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          form: "request-invite",
          name,
          phone,
          email: email || undefined,
          inviteType,
          plan: plan || undefined,
          combo: combo || undefined,
          category: category || undefined,
          designId: design?.id,
          designTitle: design ? design.title : undefined,
          names,
          date,
          time,
          venue,
          city,
          message,
          _subject: `InviteHub request — ${name}`,
        }),
      });
      if (!res.ok) throw new Error(t("requestPage.error"));
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : t("requestPage.error"));
    }
  }

  function openWhatsApp() {
    window.open(buildWhatsAppUrl(waMessage, { toBusiness: true }), "_blank", "noopener,noreferrer");
    setStatus("success");
  }

  const fieldClass =
    "w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-base outline-none focus:border-gold focus:ring-1 focus:ring-gold sm:text-sm";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <ScrollReveal>
        <SectionHeading title={t("requestPage.title")} subtitle={t("requestPage.subtitle")} />
      </ScrollReveal>

      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.2fr]">
        <ScrollReveal>
          <aside className="space-y-4">
            {design ? (
              <div className="surface-card rounded-2xl p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {t("requestPage.selectedDesign")}
                </p>
                <div className="mt-3 mx-auto max-w-[160px] overflow-hidden rounded-2xl border-4 border-zinc-900">
                  <InviteThumb design={design} eager />
                </div>
                <h2 className="font-heading mt-3 text-lg font-semibold">
                  {locale === "hi" ? design.titleHi : design.title}
                </h2>
                <Link
                  href={`/design/${design.id}`}
                  className="mt-1 inline-block text-sm font-semibold text-maroon underline underline-offset-4 dark:text-gold"
                >
                  {t("designs.viewDetails")}
                </Link>
              </div>
            ) : (
              <div className="surface-card rounded-2xl p-5">
                <p className="text-sm text-[var(--muted)]">{t("requestPage.hint")}</p>
                <Link href="/designs" className="btn-maroon mt-4 inline-flex rounded-full px-5 py-2.5 text-sm">
                  {t("requestPage.changeDesign")}
                </Link>
              </div>
            )}

            {combo && (
              <p className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm font-medium text-maroon dark:text-gold">
                {t("requestPage.comboNote")}
              </p>
            )}

            <p className="text-sm text-[var(--muted)]">{t("requestPage.hint")}</p>
          </aside>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          {status === "success" ? (
            <div className="surface-card rounded-2xl p-8 text-center">
              <h2 className="font-heading text-2xl font-semibold text-maroon dark:text-gold">
                {t("requestPage.successTitle")}
              </h2>
              <p className="mt-2 text-sm text-[var(--muted)]">{t("requestPage.successBody")}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <WhatsAppButton
                  message={waMessage}
                  toBusiness
                  label={t("requestPage.submitWhatsApp")}
                  ariaLabel={t("requestPage.submitWhatsApp")}
                  className="px-5 py-3"
                />
                <Link href="/designs" className="btn-maroon rounded-full px-5 py-3 text-sm">
                  {t("nav.allDesigns")}
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmitForm} className="surface-card space-y-6 rounded-2xl p-5 md:p-7">
              <fieldset className="space-y-3">
                <legend className="font-heading text-lg font-semibold">{t("requestPage.yourDetails")}</legend>
                <Field label={t("requestPage.name")} value={name} onChange={setName} required autoComplete="name" />
                <Field
                  label={t("requestPage.phone")}
                  value={phone}
                  onChange={setPhone}
                  type="tel"
                  required
                  autoComplete="tel"
                />
                <Field
                  label={t("requestPage.email")}
                  value={email}
                  onChange={setEmail}
                  type="email"
                  autoComplete="email"
                />
              </fieldset>

              <fieldset className="space-y-3">
                <legend className="font-heading text-lg font-semibold">{t("requestPage.eventDetails")}</legend>

                <div>
                  <p className="mb-1.5 text-sm font-medium">{t("requestPage.inviteType")}</p>
                  <div className="flex rounded-full border border-[var(--card-border)] bg-[var(--background)] p-1">
                    {(["website", "video"] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setInviteType(key)}
                        className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold ${
                          inviteType === key
                            ? "bg-maroon text-gold-light dark:bg-gold dark:text-maroon-deep"
                            : "text-[var(--muted)]"
                        }`}
                      >
                        {key === "website" ? t("pricing.websiteTab") : t("pricing.videoTab")}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="req-plan" className="mb-1.5 block text-sm font-medium">
                    {t("requestPage.plan")}
                  </label>
                  <select
                    id="req-plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value as PlanKey)}
                    className={fieldClass}
                  >
                    {PLANS.map((key) => {
                      const p = getPlan(inviteType, key);
                      return (
                        <option key={key} value={key}>
                          {locale === "hi" ? p.nameHi : p.name} — {formatPrice(p.price, locale)}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label htmlFor="req-cat" className="mb-1.5 block text-sm font-medium">
                    {t("requestPage.category")}
                  </label>
                  <select
                    id="req-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="">{t("requestPage.anyCategory")}</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {locale === "hi" ? c.nameHi : c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <Field label={t("requestPage.names")} value={names} onChange={setNames} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={t("requestPage.date")} value={date} onChange={setDate} />
                  <Field label={t("requestPage.time")} value={time} onChange={setTime} />
                </div>
                <Field label={t("requestPage.venue")} value={venue} onChange={setVenue} />
                <Field label={t("requestPage.city")} value={city} onChange={setCity} />
                <div>
                  <label htmlFor="req-msg" className="mb-1.5 block text-sm font-medium">
                    {t("requestPage.message")}
                  </label>
                  <textarea
                    id="req-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </fieldset>

              {status === "error" && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300" role="alert">
                  {errorMsg || t("requestPage.error")}
                </p>
              )}

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={openWhatsApp}
                  disabled={!name.trim() || !phone.trim()}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {t("requestPage.submitWhatsApp")}
                </button>
                <button
                  type="submit"
                  disabled={status === "sending" || !name.trim() || !phone.trim()}
                  className="btn-maroon flex-1 rounded-full px-5 py-3 text-sm disabled:opacity-50"
                >
                  {status === "sending" ? t("requestPage.sending") : t("requestPage.submitForm")}
                </button>
              </div>
            </form>
          )}
        </ScrollReveal>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {required && <span className="text-maroon dark:text-gold"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-base outline-none focus:border-gold focus:ring-1 focus:ring-gold sm:text-sm"
      />
    </div>
  );
}

export default function RequestInvitePageClient() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-[var(--muted)]">Loading…</div>}>
      <RequestInner />
    </Suspense>
  );
}
