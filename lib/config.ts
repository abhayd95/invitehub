/** Business WhatsApp number — only defined here */
const WHATSAPP_NUMBER = "916307048631";

/**
 * Site-wide constants — single source of truth.
 * Use these everywhere (footer, contact, WhatsApp, share buttons).
 * Never hardcode these values elsewhere.
 */
export const SITE_CONFIG = {
  name: "InviteHub",
  tagline: "Beautiful digital invitations for every celebration",
  taglineHi: "हर उत्सव के लिए सुंदर डिजिटल निमंत्रण",
  formspreeEndpoint: "https://formspree.io/f/xjywzzyl",
  whatsappNumber: WHATSAPP_NUMBER,
  /** Prefer buildWhatsAppUrl() for pre-filled messages */
  whatsappLink: `https://wa.me/${WHATSAPP_NUMBER}`,
  instagramUsername: "invitehubbb",
  instagramLink: "https://instagram.com/invitehubbb",
  /**
   * Public site URL used in WhatsApp / share messages.
   * Prefer NEXT_PUBLIC_SITE_URL in production; getPublicSiteUrl() also uses window.origin.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3002",
  /** @deprecated Prefer siteUrl — kept for metadata compatibility */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3002",
  /** Credit line in footer */
  developer: {
    name: "Subhay Web Solution",
    url: "https://subhay.site",
  },
  /** Placeholder trust metrics — update when you have real numbers */
  trustStats: {
    invitesCreated: "500+",
    rating: "4.9/5",
    delivery: "24h",
  },
} as const;

/**
 * All prices in INR — edit HERE to update the whole site.
 * Website Invite and Video Invite are priced separately.
 * Values below are editable placeholders.
 */
export const PRICING = {
  currency: "Rs",
  website: {
    basic: {
      id: "basic",
      name: "Basic",
      nameHi: "बेसिक",
      price: 499,
      deliveryHours: 24,
      revisions: 1,
      features: [
        "1 design from our library",
        "Name / date / venue / welcome message",
        "Opening animation",
        "Countdown, schedule & map",
        "RSVP via WhatsApp",
        "Unlimited guests · one shareable link",
        "QR code",
        "1 revision · delivery in 24 hours",
      ],
      featuresHi: [
        "लाइब्रेरी से 1 डिज़ाइन",
        "नाम / तारीख / स्थान / स्वागत संदेश",
        "ओपनिंग एनीमेशन",
        "काउंटडाउन, शेड्यूल और मैप",
        "व्हाट्सऐप पर RSVP",
        "अनलिमिटेड मेहमान · एक शेयर लिंक",
        "QR कोड",
        "1 रिवीज़न · 24 घंटे में डिलीवरी",
      ],
    },
    standard: {
      id: "standard",
      name: "Standard",
      nameHi: "स्टैंडर्ड",
      price: 799,
      deliveryHours: 24,
      revisions: 3,
      popular: true,
      features: [
        "Everything in Basic",
        "3 revisions",
        "Hindi + English versions",
        "Photo section & gallery",
        "Music option",
        "Priority WhatsApp support",
        "Delivery in 24 hours",
      ],
      featuresHi: [
        "बेसिक की सभी सुविधाएँ",
        "3 रिवीज़न",
        "हिंदी + अंग्रेज़ी वर्शन",
        "फ़ोटो सेक्शन और गैलरी",
        "म्यूज़िक विकल्प",
        "प्राथमिकता व्हाट्सऐप सपोर्ट",
        "24 घंटे में डिलीवरी",
      ],
    },
    premium: {
      id: "premium",
      name: "Premium",
      nameHi: "प्रीमियम",
      price: 1499,
      deliveryHours: 12,
      revisions: 5,
      features: [
        "Everything in Standard",
        "Fully custom design changes",
        "5 revisions",
        "Custom ornaments & layout tweaks",
        "Rush delivery in 12 hours",
        "Priority support",
      ],
      featuresHi: [
        "स्टैंडर्ड की सभी सुविधाएँ",
        "पूरी तरह कस्टम डिज़ाइन बदलाव",
        "5 रिवीज़न",
        "कस्टम ऑर्नामेंट और लेआउट",
        "12 घंटे में त्वरित डिलीवरी",
        "प्राथमिकता सपोर्ट",
      ],
    },
  },
  video: {
    basic: {
      id: "basic",
      name: "Basic",
      nameHi: "बेसिक",
      price: 299,
      deliveryHours: 24,
      revisions: 1,
      features: [
        "15–20s vertical (9:16) video invite from your chosen template",
        "Names, date, venue animated",
        "MP4, WhatsApp/Instagram-ready",
        "1 revision",
      ],
      featuresHi: [
        "चुने गए टेम्पलेट से 15–20 सेकंड वर्टिकल (9:16) वीडियो",
        "नाम, तारीख, स्थान एनिमेटेड",
        "MP4, व्हाट्सऐप/इंस्टाग्राम-रेडी",
        "1 रिवीज़न",
      ],
    },
    standard: {
      id: "standard",
      name: "Standard",
      nameHi: "स्टैंडर्ड",
      price: 499,
      deliveryHours: 24,
      revisions: 2,
      popular: true,
      features: [
        "Up to 30s video",
        "Background music from our library",
        "Hindi + English text",
        "2 revisions",
        "Everything in Basic",
      ],
      featuresHi: [
        "30 सेकंड तक वीडियो",
        "लाइब्रेरी से बैकग्राउंड म्यूज़िक",
        "हिंदी + अंग्रेज़ी टेक्स्ट",
        "2 रिवीज़न",
        "बेसिक की सभी सुविधाएँ",
      ],
    },
    premium: {
      id: "premium",
      name: "Premium",
      nameHi: "प्रीमियम",
      price: 799,
      deliveryHours: 12,
      revisions: 3,
      features: [
        "Up to 60s video",
        "Your own photos/clips (up to 5) and custom music",
        "Custom animations and transitions",
        "Priority support",
        "Everything in Standard",
      ],
      featuresHi: [
        "60 सेकंड तक वीडियो",
        "आपकी फ़ोटो/क्लिप (5 तक) और कस्टम म्यूज़िक",
        "कस्टम एनीमेशन और ट्रांज़िशन",
        "प्राथमिकता सपोर्ट",
        "स्टैंडर्ड की सभी सुविधाएँ",
      ],
    },
  },
  combo: {
    label: "Website + Video combo",
    labelHi: "वेबसाइट + वीडियो कॉम्बो",
    price: 899,
    note: "Website Standard + Video Basic (placeholder)",
    noteHi: "वेबसाइट स्टैंडर्ड + वीडियो बेसिक (प्लेसहोल्डर)",
  },
  addOns: {
    extraLanguage: { id: "extra-language", name: "Extra language", nameHi: "अतिरिक्त भाषा", price: 99 },
    rushDelivery: { id: "rush-delivery", name: "Rush delivery", nameHi: "त्वरित डिलीवरी", price: 199 },
    extraRevision: { id: "extra-revision", name: "Extra revision", nameHi: "अतिरिक्त रिवीज़न", price: 49 },
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
export type PricingConfig = typeof PRICING;
export type InviteType = "website" | "video";
export type PlanKey = "basic" | "standard" | "premium";
/** @deprecated Use PlanKey + InviteType */
export type PlanId = PlanKey;

/** Runtime public origin for share/copy links (avoids YOUR-DOMAIN placeholders). */
export function getPublicSiteUrl(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return SITE_CONFIG.siteUrl;
}

export function formatPrice(amount: number, locale: "en" | "hi" = "en"): string {
  if (locale === "hi") return `₹${amount.toLocaleString("en-IN")}`;
  return `Rs ${amount.toLocaleString("en-IN")}`;
}

export function getPlan(type: InviteType, planKey: PlanKey) {
  return PRICING[type][planKey];
}

export function getStartingPrice(type: InviteType): number {
  const plans = Object.values(PRICING[type]);
  return Math.min(...plans.map((p) => p.price));
}

/** Lowest website plan price — used where a single number is needed. */
export function getWebsiteStartingPrice(): number {
  return getStartingPrice("website");
}

export function startingPriceLabel(
  locale: "en" | "hi" = "en",
  type: InviteType = "website"
): string {
  const n = getStartingPrice(type);
  return locale === "hi"
    ? `${formatPrice(n, "hi")} से शुरू`
    : `Starting at ${formatPrice(n, "en")}`;
}

/** Dual chips / hero line: Website from X · Video from Y */
export function dualStartingLabel(locale: "en" | "hi" = "en"): string {
  const w = formatPrice(getStartingPrice("website"), locale);
  const v = formatPrice(getStartingPrice("video"), locale);
  if (locale === "hi") {
    return `वेबसाइट इनवाइट ${w} से · वीडियो इनवाइट ${v} से`;
  }
  return `Website invites from ${w} · Video invites from ${v}`;
}

export function typeLabel(type: InviteType, locale: "en" | "hi" = "en"): string {
  if (locale === "hi") return type === "website" ? "वेबसाइट इनवाइट" : "वीडियो इनवाइट";
  return type === "website" ? "Website Invite" : "Video Invite";
}

export function fromPriceChip(type: InviteType, locale: "en" | "hi" = "en"): string {
  const n = formatPrice(getStartingPrice(type), locale);
  if (locale === "hi") {
    return type === "website" ? `वेब ${n}+` : `वीडियो ${n}+`;
  }
  return type === "website" ? `Web ${n}+` : `Video ${n}+`;
}
