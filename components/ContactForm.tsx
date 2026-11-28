"use client";

import { useState, type FormEvent } from "react";
import { AtSign, Mail, Send, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contactMessage } from "@/lib/whatsapp";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Contact form — posts to SITE_CONFIG.formspreeEndpoint (static-friendly AJAX).
 */
export default function ContactForm() {
  const { t, locale } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const waMessage = contactMessage(locale, name || undefined, message || undefined);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone: phone || undefined,
          message,
          _subject: `InviteHub contact — ${name}`,
          form: "contact",
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || t("contact.error"));
      }

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : t("contact.error"));
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <SectionHeading title={t("contact.title")} subtitle={t("contact.subtitle")} />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Side contacts */}
        <aside className="surface-card space-y-5 rounded-2xl p-6 md:p-8">
          <h2 className="font-heading text-lg font-semibold text-maroon dark:text-gold">
            {t("contact.reachUs")}
          </h2>
          <WhatsAppButton
            message={waMessage}
            toBusiness
            allowEdit
            variant="outline"
            label="WhatsApp"
            ariaLabel={t("common.whatsapp")}
            className="w-full justify-start rounded-xl border-[var(--card-border)] px-4 py-3 text-sm text-[var(--foreground)] hover:border-gold"
          />
          <a
            href={SITE_CONFIG.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[var(--card-border)] px-4 py-3 text-sm transition-colors hover:border-gold"
          >
            <AtSign className="h-5 w-5 text-maroon dark:text-gold" aria-hidden />
            <span>
              Instagram
              <span className="mt-0.5 block text-xs text-[var(--muted)]">
                @{SITE_CONFIG.instagramUsername}
              </span>
            </span>
          </a>
          <p className="flex items-start gap-3 text-sm text-[var(--muted)]">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
            {t("contact.formHint")}
          </p>
        </aside>

        {/* Form */}
        <div className="surface-card rounded-2xl p-6 md:p-8">
          {status === "success" ? (
            <div className="flex flex-col items-center py-10 text-center" role="status">
              <CheckCircle2 className="mb-3 h-12 w-12 text-emerald-500" aria-hidden />
              <h3 className="font-heading text-xl font-semibold">{t("contact.successTitle")}</h3>
              <p className="mt-2 max-w-sm text-sm text-[var(--muted)]">{t("contact.successBody")}</p>
              <button
                type="button"
                className="btn-maroon mt-6 rounded-full px-5 py-2.5 text-sm"
                onClick={() => setStatus("idle")}
              >
                {t("contact.sendAnother")}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              <Field
                id="contact-name"
                label={t("contact.name")}
                value={name}
                onChange={setName}
                required
                autoComplete="name"
              />
              <Field
                id="contact-email"
                label={t("contact.email")}
                type="email"
                value={email}
                onChange={setEmail}
                required
                autoComplete="email"
              />
              <Field
                id="contact-phone"
                label={t("contact.phone")}
                type="tel"
                value={phone}
                onChange={setPhone}
                autoComplete="tel"
              />
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                  {t("contact.message")} <span className="text-maroon dark:text-gold">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                />
              </div>

              {status === "error" && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300" role="alert">
                  {errorMsg || t("contact.error")}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden />
                {status === "submitting" ? t("contact.sending") : t("contact.submit")}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {required && <span className="text-maroon dark:text-gold"> *</span>}
      </label>
      <input
        id={id}
        name={id.replace("contact-", "")}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
      />
    </div>
  );
}
