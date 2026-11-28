/**
 * Smart WhatsApp message builders for InviteHub.
 * All business chats go to SITE_CONFIG.whatsappNumber.
 */

import {
  SITE_CONFIG,
  formatPrice,
  getPlan,
  getPublicSiteUrl,
  getStartingPrice,
  startingPriceLabel,
  typeLabel,
  type InviteType,
  type PlanKey,
} from "@/lib/config";
import type { Design } from "@/data/designs";
import type { InviteEditorData } from "@/data/inviteTemplates";
import { getCategoryBySlug } from "@/data/categories";
import { translate, type Locale } from "@/lib/i18n";

const MAX_LEN = 1500;

export interface WhatsAppUrlOpts {
  toBusiness?: boolean;
  /** Guest/host number (digits). Prefer over open share sheet when set. */
  phone?: string;
}

export function buildWhatsAppUrl(message: string, opts: WhatsAppUrlOpts = {}): string {
  const text = encodeURIComponent(truncateMessage(message));
  if (opts.toBusiness) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
  }
  if (opts.phone) {
    const digits = opts.phone.replace(/\D/g, "");
    if (digits) return `https://wa.me/${digits}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}

function truncateMessage(msg: string, max = MAX_LEN): string {
  if (msg.length <= max) return msg;
  return `${msg.slice(0, max - 1).trimEnd()}…`;
}

function fill(template: string, vars: Record<string, string>): string {
  return Object.entries(vars).reduce(
    (out, [key, value]) => out.replaceAll(`{${key}}`, value),
    template
  );
}

function t(locale: Locale, key: string): string {
  return translate(locale, key);
}

function designPath(id: string, type?: InviteType): string {
  const q = type ? `?type=${type}` : "";
  return `${getPublicSiteUrl()}/design/${id}${q}`;
}

function previewPath(id: string, type?: InviteType): string {
  const q = type ? `?type=${type}` : "";
  return `${getPublicSiteUrl()}/preview/${id}${q}`;
}

function categoryLabel(design: Design, locale: Locale): string {
  const cat = getCategoryBySlug(design.category);
  if (!cat) return design.category;
  return locale === "hi" ? cat.nameHi : cat.name;
}

export function generalEnquiryMessage(locale: Locale): string {
  return t(locale, "wa.general");
}

/** Design order enquiry — includes invite TYPE + type-specific starting price. */
export function designEnquiryMessage(
  locale: Locale,
  design: Design,
  opts?: { plan?: PlanKey; type?: InviteType }
): string {
  const type: InviteType = opts?.type ?? "website";
  const title = locale === "hi" ? design.titleHi : design.title;
  const plan = opts?.plan ? getPlan(type, opts.plan) : null;
  const planLine =
    plan != null
      ? fill(t(locale, "wa.planLine"), {
          plan: locale === "hi" ? plan.nameHi : plan.name,
          planPrice: formatPrice(plan.price, locale),
        })
      : "";

  return fill(t(locale, "wa.designEnquiry"), {
    title,
    id: design.id,
    category: categoryLabel(design, locale),
    type: typeLabel(type, locale),
    price: startingPriceLabel(locale, type),
    designUrl: designPath(design.id, type),
    previewUrl: previewPath(design.id, type),
    planLine,
  }).replace(/\n{3,}/g, "\n\n");
}

/** Order a pricing plan via WhatsApp (type-aware). */
export function planOrderMessage(
  locale: Locale,
  planId: PlanKey,
  type: InviteType = "website"
): string {
  const plan = getPlan(type, planId);
  const features = (locale === "hi" ? plan.featuresHi : plan.features).slice(0, 4).join("; ");
  return fill(t(locale, "wa.planOrder"), {
    type: typeLabel(type, locale),
    plan: locale === "hi" ? plan.nameHi : plan.name,
    price: formatPrice(plan.price, locale),
    delivery: String(plan.deliveryHours),
    features,
  });
}

export function customizedOrderMessage(
  locale: Locale,
  design: Design,
  data: Partial<InviteEditorData>,
  type: InviteType = "website"
): string {
  const base = designEnquiryMessage(locale, design, { type });
  const detailsHeader = t(locale, "wa.customDetailsHeader");
  const lines: string[] = [];

  const push = (labelKey: string, value?: string) => {
    const v = value?.trim();
    if (!v) return;
    lines.push(`${t(locale, labelKey)} ${v}`);
  };

  push("wa.labelNames", data.names);
  push("wa.labelDate", data.dateLabel);
  push("wa.labelTime", data.timeLabel);
  push("wa.labelVenue", data.venue);
  push("wa.labelAddress", data.address);
  push("wa.labelCity", data.city);
  push("wa.labelHost", data.host);
  if (data.message?.trim()) {
    const msg = data.message.trim();
    const clipped = msg.length > 280 ? `${msg.slice(0, 277)}…` : msg;
    lines.push(`${t(locale, "wa.labelMessage")} ${clipped}`);
  }

  if (!lines.length) return truncateMessage(base);
  return truncateMessage(`${base}\n\n${detailsHeader}\n${lines.join("\n")}`);
}

export function shareInviteMessage(
  locale: Locale,
  design: Design,
  data?: Partial<InviteEditorData>,
  type: InviteType = "website"
): string {
  const title = locale === "hi" ? design.titleHi : design.title;
  const names = data?.names?.trim();
  return fill(t(locale, "wa.shareInvite"), {
    title,
    namesLine: names ? fill(t(locale, "wa.shareNamesLine"), { names }) : "",
    previewUrl: previewPath(design.id, type),
  }).replace(/\n{3,}/g, "\n\n");
}

export function contactMessage(locale: Locale, name?: string, subject?: string): string {
  return fill(t(locale, "wa.contact"), {
    nameLine: name?.trim()
      ? fill(t(locale, "wa.contactNameLine"), { name: name.trim() })
      : "",
    subjectLine: subject?.trim()
      ? fill(t(locale, "wa.contactSubjectLine"), { subject: subject.trim() })
      : "",
  }).replace(/\n{3,}/g, "\n\n");
}

/** Request-invite form → WhatsApp body */
export function requestInviteMessage(
  locale: Locale,
  data: {
    name: string;
    phone: string;
    email?: string;
    type: InviteType;
    plan?: PlanKey | "";
    category?: string;
    designId?: string;
    designTitle?: string;
    names?: string;
    date?: string;
    time?: string;
    venue?: string;
    city?: string;
    message?: string;
    combo?: boolean;
  }
): string {
  const lines = [
    locale === "hi" ? "नमस्ते InviteHub! 👋" : "Hello InviteHub! 👋",
    "",
    locale === "hi" ? "मुझे डिजिटल इनवाइट का अनुरोध है।" : "I'd like to request a digital invite.",
    "",
    `${locale === "hi" ? "👤 नाम" : "👤 Name"}: ${data.name}`,
    `${locale === "hi" ? "📱 व्हाट्सऐप" : "📱 WhatsApp"}: ${data.phone}`,
  ];
  if (data.email?.trim()) lines.push(`✉️ Email: ${data.email.trim()}`);
  lines.push(`${locale === "hi" ? "📱 प्रकार" : "📱 Type"}: ${typeLabel(data.type, locale)}`);
  if (data.plan) {
    const plan = getPlan(data.type, data.plan);
    lines.push(
      `${locale === "hi" ? "📦 प्लान" : "📦 Plan"}: ${locale === "hi" ? plan.nameHi : plan.name} (${formatPrice(plan.price, locale)})`
    );
  }
  if (data.combo) lines.push(locale === "hi" ? "🎁 कॉम्बो: वेबसाइट + वीडियो" : "🎁 Combo: Website + Video");
  if (data.designTitle || data.designId) {
    lines.push(
      `${locale === "hi" ? "🎨 डिज़ाइन" : "🎨 Design"}: ${data.designTitle || data.designId}${data.designId ? ` (${data.designId})` : ""}`
    );
  }
  if (data.category) lines.push(`${locale === "hi" ? "📂 अवसर" : "📂 Occasion"}: ${data.category}`);
  if (data.names?.trim()) lines.push(`${t(locale, "wa.labelNames")} ${data.names.trim()}`);
  if (data.date?.trim()) lines.push(`${t(locale, "wa.labelDate")} ${data.date.trim()}`);
  if (data.time?.trim()) lines.push(`${t(locale, "wa.labelTime")} ${data.time.trim()}`);
  if (data.venue?.trim()) lines.push(`${t(locale, "wa.labelVenue")} ${data.venue.trim()}`);
  if (data.city?.trim()) lines.push(`${t(locale, "wa.labelCity")} ${data.city.trim()}`);
  if (data.message?.trim()) lines.push(`${t(locale, "wa.labelMessage")} ${data.message.trim()}`);
  lines.push("");
  lines.push(locale === "hi" ? "कृपया अगले कदम बताएँ। धन्यवाद!" : "Please share the next steps. Thank you!");
  return truncateMessage(lines.join("\n"));
}

/** Expose starting price for tests / docs */
export function _getStartingPriceForType(type: InviteType) {
  return getStartingPrice(type);
}
