/**
 * Event categories for InviteHub.
 * Icons are Lucide keys (see lib/icons.tsx) — never emoji.
 */

export interface Category {
  slug: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  /** Lucide icon key from CATEGORY_ICONS */
  icon: string;
  gradient: string;
  accent: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "birthday",
    name: "Birthday",
    nameHi: "जन्मदिन",
    description: "Celebrate another year with joyful birthday invites",
    descriptionHi: "खुशी भरे जन्मदिन निमंत्रण से एक और साल मनाएं",
    icon: "birthday",
    gradient: "from-rose-500 via-pink-500 to-orange-400",
    accent: "#e11d48",
  },
  {
    slug: "wedding",
    name: "Wedding",
    nameHi: "शादी",
    description: "Elegant wedding invitations for your special day",
    descriptionHi: "आपके खास दिन के लिए शानदार शादी के निमंत्रण",
    icon: "wedding",
    gradient: "from-[#7B1E3A] via-[#5c1530] to-[#d4af37]",
    accent: "#7B1E3A",
  },
  {
    slug: "anniversary",
    name: "Anniversary",
    nameHi: "सालगिरह",
    description: "Mark milestones with romantic anniversary cards",
    descriptionHi: "रोमांटिक सालगिरह कार्ड्स से यादगार पल मनाएं",
    icon: "anniversary",
    gradient: "from-purple-700 via-rose-600 to-amber-500",
    accent: "#7e22ce",
  },
  {
    slug: "baby-shower",
    name: "Baby Shower",
    nameHi: "बेबी शावर",
    description: "Sweet invitations for welcoming the little one",
    descriptionHi: "नन्हे मेहमान के स्वागत के लिए प्यारे निमंत्रण",
    icon: "baby-shower",
    gradient: "from-sky-400 via-pink-300 to-purple-300",
    accent: "#38bdf8",
  },
  {
    slug: "engagement",
    name: "Engagement",
    nameHi: "सगाई",
    description: "Announce your engagement in style",
    descriptionHi: "अपनी सगाई की घोषणा स्टाइलिश तरीके से करें",
    icon: "engagement",
    gradient: "from-fuchsia-600 via-rose-500 to-amber-400",
    accent: "#c026d3",
  },
  {
    slug: "housewarming",
    name: "Housewarming",
    nameHi: "गृह प्रवेश",
    description: "Griha Pravesh & housewarming invitation designs",
    descriptionHi: "गृह प्रवेश और हाउसवार्मिंग निमंत्रण डिज़ाइन",
    icon: "housewarming",
    gradient: "from-amber-600 via-orange-500 to-yellow-400",
    accent: "#d97706",
  },
  {
    slug: "corporate",
    name: "Corporate Event",
    nameHi: "कॉर्पोरेट इवेंट",
    description: "Professional invites for conferences & launches",
    descriptionHi: "कॉन्फ्रेंस और लॉन्च के लिए प्रोफेशनल निमंत्रण",
    icon: "corporate",
    gradient: "from-slate-700 via-blue-800 to-indigo-600",
    accent: "#1e40af",
  },
  {
    slug: "festival",
    name: "Festival",
    nameHi: "त्योहार",
    description: "Diwali, Eid, Christmas, Holi & more festive cards",
    descriptionHi: "दिवाली, ईद, क्रिसमस, होली और अन्य त्योहारी कार्ड",
    icon: "festival",
    gradient: "from-orange-600 via-amber-500 to-yellow-400",
    accent: "#ea580c",
  },
  {
    slug: "party",
    name: "Party",
    nameHi: "पार्टी",
    description: "Fun party invites for every vibe",
    descriptionHi: "हर मूड के लिए मज़ेदार पार्टी निमंत्रण",
    icon: "party",
    gradient: "from-violet-600 via-purple-500 to-pink-500",
    accent: "#7c3aed",
  },
  {
    slug: "ceremony",
    name: "Ceremony",
    nameHi: "संस्कार",
    description: "Naamkaran, Mundan & Thread Ceremony invites",
    descriptionHi: "नामकरण, मुंडन और जनेऊ संस्कार निमंत्रण",
    icon: "ceremony",
    gradient: "from-amber-700 via-yellow-600 to-orange-500",
    accent: "#b45309",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getAllCategorySlugs(): string[] {
  return CATEGORIES.map((c) => c.slug);
}
