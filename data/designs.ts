/**
 * Invite design catalog — CSS-rendered previews (no real images).
 * Icons use Lucide keys (theme.icon), never emoji.
 */

export type DesignStyle = "modern" | "traditional" | "minimal" | "floral" | "royal";
export type PriceType = "free" | "premium";
export type BorderStyle = "ornate" | "double" | "dashed" | "solid" | "none" | "lace";
export type ThemeFont = "script" | "serif" | "sans";

export interface DesignTheme {
  gradientFrom: string;
  gradientTo: string;
  gradientVia?: string;
  textColor: string;
  accentColor: string;
  borderStyle: BorderStyle;
  borderColor: string;
  /** Lucide icon key from PREVIEW_ICONS */
  icon: string;
  font: ThemeFont;
  pattern?: "dots" | "floral" | "geometric" | "stars" | "none";
}

export interface Design {
  id: string;
  title: string;
  titleHi: string;
  category: string;
  style: DesignStyle;
  colors: string[];
  tags: string[];
  priceType: PriceType;
  popularity: number;
  dateAdded: string;
  theme: DesignTheme;
  previewLines: { greeting: string; names: string; detail: string };
}

export const DESIGNS: Design[] = [
  {
    id: "bd-001",
    title: "Golden Balloon Birthday",
    titleHi: "गोल्डन बैलून",
    category: "birthday",
    style: "modern",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "birthday",
      "modern",
      "gold"
    ],
    priceType: "free",
    popularity: 95,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "ornate",
      borderColor: "#f59e0b",
      icon: "sparkles",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "You're Invited!",
      names: "Riya's 1st Birthday",
      detail: "Cake · Games · Joy"
    }
  },
  {
    id: "bd-002",
    title: "Royal Crown Birthday",
    titleHi: "रॉयल क्राउन",
    category: "birthday",
    style: "traditional",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "birthday",
      "traditional",
      "black"
    ],
    priceType: "premium",
    popularity: 92,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "double",
      borderColor: "#171717",
      icon: "music",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "A Royal Celebration",
      names: "Aarav Turns 5",
      detail: "Palace Party"
    }
  },
  {
    id: "bd-003",
    title: "Pastel Confetti Fun",
    titleHi: "पेस्टल कंफ़ेटी",
    category: "birthday",
    style: "minimal",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "birthday",
      "minimal",
      "green"
    ],
    priceType: "premium",
    popularity: 89,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "dashed",
      borderColor: "#84cc16",
      icon: "flower",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Let's Party!",
      names: "Ananya's Birthday Bash",
      detail: "Confetti & Cupcakes"
    }
  },
  {
    id: "bd-004",
    title: "Minimal Age Marker",
    titleHi: "मिनिमल एज",
    category: "birthday",
    style: "floral",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "birthday",
      "floral",
      "white"
    ],
    priceType: "free",
    popularity: 86,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "solid",
      borderColor: "#1c1917",
      icon: "moon",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "You're invited",
      names: "Kabir is Turning 30",
      detail: "Dinner · Drinks · Dancing"
    }
  },
  {
    id: "bd-005",
    title: "Traditional Motif Birthday",
    titleHi: "पारंपरिक मोटिफ़",
    category: "birthday",
    style: "royal",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "birthday",
      "royal",
      "peach"
    ],
    priceType: "premium",
    popularity: 83,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "none",
      borderColor: "#fb923c",
      icon: "leaf",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "जन्मदिन की शुभकामनाएँ",
      names: "Vihaan's Birthday",
      detail: "Join our festive gathering"
    }
  },
  {
    id: "bd-006",
    title: "Neon Night Birthday",
    titleHi: "नियॉन नाइट",
    category: "birthday",
    style: "modern",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "birthday",
      "modern",
      "gold"
    ],
    priceType: "premium",
    popularity: 80,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "lace",
      borderColor: "#f59e0b",
      icon: "gem",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "NIGHT OUT",
      names: "Ishaan Glow Party",
      detail: "Lights · Beats · Cake"
    }
  },
  {
    id: "bd-007",
    title: "Garden Picnic Birthday",
    titleHi: "गार्डन पिकनिक",
    category: "birthday",
    style: "traditional",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "birthday",
      "traditional",
      "black"
    ],
    priceType: "free",
    popularity: 77,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "ornate",
      borderColor: "#171717",
      icon: "baby",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Picnic & Cake",
      names: "Myra's Garden Birthday",
      detail: "Bring a blanket & smile"
    }
  },
  {
    id: "bd-008",
    title: "Sweet Sixteen Sparkle",
    titleHi: "स्वीट सिक्स्टीन",
    category: "birthday",
    style: "minimal",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "birthday",
      "minimal",
      "green"
    ],
    priceType: "premium",
    popularity: 81,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "double",
      borderColor: "#84cc16",
      icon: "home",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Celebrate With Us",
      names: "Saanvi Turns Sweet 16",
      detail: "Sweet Sixteen Soirée"
    }
  },
  {
    id: "bd-009",
    title: "Family Birthday Classic",
    titleHi: "फैमिली बर्थडे",
    category: "birthday",
    style: "floral",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "birthday",
      "floral",
      "white"
    ],
    priceType: "premium",
    popularity: 78,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "dashed",
      borderColor: "#1c1917",
      icon: "flame",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Birthday Wishes",
      names: "Dev's Big Day",
      detail: "Family celebration"
    }
  },
  {
    id: "wd-001",
    title: "Maroon Gold Mandala",
    titleHi: "मरून गोल्ड मंडला",
    category: "wedding",
    style: "modern",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "wedding",
      "modern",
      "white"
    ],
    priceType: "free",
    popularity: 93,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "ornate",
      borderColor: "#1c1917",
      icon: "cake",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "आप सादर आमंत्रित हैं",
      names: "Abhay & Shreya",
      detail: "Wedding Ceremony"
    }
  },
  {
    id: "wd-002",
    title: "Ivory Floral Romance",
    titleHi: "आइवरी फ्लोरल",
    category: "wedding",
    style: "traditional",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "wedding",
      "traditional",
      "peach"
    ],
    priceType: "premium",
    popularity: 90,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "double",
      borderColor: "#fb923c",
      icon: "heart",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "You Are Cordially Invited",
      names: "Rohan & Priya",
      detail: "Save the Date"
    }
  },
  {
    id: "wd-003",
    title: "Modern Minimal Wedding",
    titleHi: "मॉडर्न मिनिमल",
    category: "wedding",
    style: "minimal",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "wedding",
      "minimal",
      "gold"
    ],
    priceType: "premium",
    popularity: 87,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "dashed",
      borderColor: "#f59e0b",
      icon: "diamond",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Join Us",
      names: "Aditya & Ananya",
      detail: "Wedding Celebration"
    }
  },
  {
    id: "wd-004",
    title: "Royal Palace Wedding",
    titleHi: "रॉयल पैलेस",
    category: "wedding",
    style: "floral",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "wedding",
      "floral",
      "black"
    ],
    priceType: "free",
    popularity: 84,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "solid",
      borderColor: "#171717",
      icon: "briefcase",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "A Royal Union",
      names: "Kabir & Ishita",
      detail: "Palace Reception"
    }
  },
  {
    id: "wd-005",
    title: "Mehendi Green Bliss",
    titleHi: "मेहंदी ग्रीन",
    category: "wedding",
    style: "royal",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "wedding",
      "royal",
      "green"
    ],
    priceType: "premium",
    popularity: 81,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "none",
      borderColor: "#84cc16",
      icon: "party",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "मेहंदी की रात",
      names: "Vihaan & Saanvi",
      detail: "Music · Colors · Joy"
    }
  },
  {
    id: "wd-006",
    title: "Sunset Peach Wedding",
    titleHi: "सनसेट पीच",
    category: "wedding",
    style: "modern",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "wedding",
      "modern",
      "white"
    ],
    priceType: "premium",
    popularity: 85,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "lace",
      borderColor: "#1c1917",
      icon: "sparkles",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "As the Sun Sets",
      names: "Arjun & Diya",
      detail: "Beachside Vows"
    }
  },
  {
    id: "wd-007",
    title: "Classic Reception Card",
    titleHi: "क्लासिक रिसेप्शन",
    category: "wedding",
    style: "traditional",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "wedding",
      "traditional",
      "peach"
    ],
    priceType: "free",
    popularity: 82,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "ornate",
      borderColor: "#fb923c",
      icon: "music",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Together Forever",
      names: "Nikhil & Rhea",
      detail: "Reception Dinner"
    }
  },
  {
    id: "wd-008",
    title: "Contemporary Couple",
    titleHi: "कंटेम्पररी कपल",
    category: "wedding",
    style: "minimal",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "wedding",
      "minimal",
      "gold"
    ],
    priceType: "premium",
    popularity: 79,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "double",
      borderColor: "#f59e0b",
      icon: "flower",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "With Love",
      names: "Karan & Neha",
      detail: "The Wedding"
    }
  },
  {
    id: "wd-009",
    title: "Shubh Vivah Traditional",
    titleHi: "शुभ विवाह",
    category: "wedding",
    style: "floral",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "wedding",
      "floral",
      "black"
    ],
    priceType: "premium",
    popularity: 76,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "dashed",
      borderColor: "#171717",
      icon: "moon",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "शुभ विवाह",
      names: "Siddharth & Kavya",
      detail: "Sacred Ceremony"
    }
  },
  {
    id: "an-001",
    title: "Golden Years Together",
    titleHi: "गोल्डन इयर्स",
    category: "anniversary",
    style: "modern",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "anniversary",
      "modern",
      "black"
    ],
    priceType: "free",
    popularity: 91,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "ornate",
      borderColor: "#171717",
      icon: "ceremony",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "Celebrating Love",
      names: "Raj & Sunita · 50 Years",
      detail: "Anniversary Dinner"
    }
  },
  {
    id: "an-002",
    title: "Heartstring Romance",
    titleHi: "हार्टस्ट्रिंग",
    category: "anniversary",
    style: "traditional",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "anniversary",
      "traditional",
      "green"
    ],
    priceType: "premium",
    popularity: 88,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "double",
      borderColor: "#84cc16",
      icon: "star",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Still Falling",
      names: "Amit & Pooja",
      detail: "Anniversary Soirée"
    }
  },
  {
    id: "an-003",
    title: "Silver Minimal Duo",
    titleHi: "सिल्वर मिनिमल",
    category: "anniversary",
    style: "minimal",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "anniversary",
      "minimal",
      "white"
    ],
    priceType: "premium",
    popularity: 85,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "dashed",
      borderColor: "#1c1917",
      icon: "gift",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "25 Years",
      names: "Vikram & Anita",
      detail: "Silver Anniversary"
    }
  },
  {
    id: "an-004",
    title: "Purple Velvet Night",
    titleHi: "पर्पल वेलवेट",
    category: "anniversary",
    style: "floral",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "anniversary",
      "floral",
      "peach"
    ],
    priceType: "free",
    popularity: 89,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "solid",
      borderColor: "#fb923c",
      icon: "crown",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "An Evening of Love",
      names: "Years of Us",
      detail: "Black Tie Optional"
    }
  },
  {
    id: "an-005",
    title: "Traditional Anniversary",
    titleHi: "पारंपरिक सालगिरह",
    category: "anniversary",
    style: "royal",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "anniversary",
      "royal",
      "gold"
    ],
    priceType: "premium",
    popularity: 86,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "none",
      borderColor: "#f59e0b",
      icon: "sun",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "विवाह वर्षगांठ",
      names: "Suresh & Lakshmi",
      detail: "Celebrate with us"
    }
  },
  {
    id: "an-006",
    title: "Blush Watercolor Love",
    titleHi: "ब्लश वॉटरकलर",
    category: "anniversary",
    style: "modern",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "anniversary",
      "modern",
      "black"
    ],
    priceType: "premium",
    popularity: 83,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "lace",
      borderColor: "#171717",
      icon: "cake",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "Love Painted Softly",
      names: "Our Anniversary",
      detail: "Brunch & Memories"
    }
  },
  {
    id: "an-007",
    title: "Decade of Love",
    titleHi: "दशक प्रेम",
    category: "anniversary",
    style: "traditional",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "anniversary",
      "traditional",
      "green"
    ],
    priceType: "free",
    popularity: 80,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "ornate",
      borderColor: "#84cc16",
      icon: "heart",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Forever Yours",
      names: "10 Beautiful Years",
      detail: "Garden Lunch"
    }
  },
  {
    id: "an-008",
    title: "Crystal Years",
    titleHi: "क्रिस्टल इयर्स",
    category: "anniversary",
    style: "minimal",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "anniversary",
      "minimal",
      "white"
    ],
    priceType: "premium",
    popularity: 77,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "double",
      borderColor: "#1c1917",
      icon: "diamond",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Heart to Heart",
      names: "15 Years Strong",
      detail: "Family Gathering"
    }
  },
  {
    id: "an-009",
    title: "Ruby Bond Card",
    titleHi: "रूबी बॉन्ड",
    category: "anniversary",
    style: "floral",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "anniversary",
      "floral",
      "peach"
    ],
    priceType: "premium",
    popularity: 74,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "dashed",
      borderColor: "#fb923c",
      icon: "briefcase",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Golden Bond",
      names: "40 Years Together",
      detail: "Blessings & Joy"
    }
  },
  {
    id: "bs-001",
    title: "Soft Cloud Baby Blue",
    titleHi: "बेबी ब्लू",
    category: "baby-shower",
    style: "modern",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "baby shower",
      "modern",
      "peach"
    ],
    priceType: "free",
    popularity: 89,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "ornate",
      borderColor: "#fb923c",
      icon: "leaf",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "Oh Baby!",
      names: "Welcome Baby Boy",
      detail: "A little one is on the way"
    }
  },
  {
    id: "bs-002",
    title: "Pink Blossom Shower",
    titleHi: "पिंक ब्लॉसम",
    category: "baby-shower",
    style: "traditional",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "baby shower",
      "traditional",
      "gold"
    ],
    priceType: "premium",
    popularity: 93,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "double",
      borderColor: "#f59e0b",
      icon: "gem",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "A Little Princess",
      names: "Kiara's Baby Shower",
      detail: "Join our bloom celebration"
    }
  },
  {
    id: "bs-003",
    title: "Gender Neutral Sage",
    titleHi: "जेंडर न्यूट्रल",
    category: "baby-shower",
    style: "minimal",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "baby shower",
      "minimal",
      "black"
    ],
    priceType: "premium",
    popularity: 90,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "dashed",
      borderColor: "#171717",
      icon: "baby",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Tiny Miracle",
      names: "We're Expecting",
      detail: "Shower us with love"
    }
  },
  {
    id: "bs-004",
    title: "Starry Night Nursery",
    titleHi: "स्टारी नाइट",
    category: "baby-shower",
    style: "floral",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "baby shower",
      "floral",
      "green"
    ],
    priceType: "free",
    popularity: 87,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "solid",
      borderColor: "#84cc16",
      icon: "home",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Twinkle Twinkle",
      names: "Little Star",
      detail: "Baby shower under the stars"
    }
  },
  {
    id: "bs-005",
    title: "Traditional Godh Bharai",
    titleHi: "गोद भराई",
    category: "baby-shower",
    style: "royal",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "baby shower",
      "royal",
      "white"
    ],
    priceType: "premium",
    popularity: 84,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "none",
      borderColor: "#1c1917",
      icon: "flame",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "गोद भराई",
      names: "Blessed Arrival",
      detail: "Join the celebrations"
    }
  },
  {
    id: "bs-006",
    title: "Teddy Bear Picnic",
    titleHi: "टेडी पिकनिक",
    category: "baby-shower",
    style: "modern",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "baby shower",
      "modern",
      "peach"
    ],
    priceType: "premium",
    popularity: 81,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "lace",
      borderColor: "#fb923c",
      icon: "ceremony",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "Honey, We're Expecting!",
      names: "Teddy Picnic",
      detail: "Games · Gifts · Giggles"
    }
  },
  {
    id: "bs-007",
    title: "Brunch Baby Shower",
    titleHi: "ब्रंच शावर",
    category: "baby-shower",
    style: "traditional",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "baby shower",
      "traditional",
      "gold"
    ],
    priceType: "free",
    popularity: 78,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "ornate",
      borderColor: "#f59e0b",
      icon: "star",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Bun in the Oven",
      names: "Baby Shower Brunch",
      detail: "Sunday · 11 AM"
    }
  },
  {
    id: "bs-008",
    title: "Gender Reveal Glow",
    titleHi: "जेंडर रिवील",
    category: "baby-shower",
    style: "minimal",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "baby shower",
      "minimal",
      "black"
    ],
    priceType: "premium",
    popularity: 75,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "double",
      borderColor: "#171717",
      icon: "gift",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Hello Little One",
      names: "Gender Reveal Party",
      detail: "Pink or Blue?"
    }
  },
  {
    id: "bs-009",
    title: "Nursery Open House",
    titleHi: "नर्सरी ओपन",
    category: "baby-shower",
    style: "floral",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "baby shower",
      "floral",
      "green"
    ],
    priceType: "premium",
    popularity: 79,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "dashed",
      borderColor: "#84cc16",
      icon: "crown",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Sweet Arrival",
      names: "Nursery Open House",
      detail: "Gifts welcome"
    }
  },
  {
    id: "eg-001",
    title: "Diamond Sparkle Ring",
    titleHi: "डायमंड स्पार्कल",
    category: "engagement",
    style: "modern",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "engagement",
      "modern",
      "green"
    ],
    priceType: "free",
    popularity: 94,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "ornate",
      borderColor: "#84cc16",
      icon: "party",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "She Said Yes!",
      names: "Abhay & Shreya",
      detail: "Celebrate with us"
    }
  },
  {
    id: "eg-002",
    title: "Rose Gold Promise",
    titleHi: "रोज़ गोल्ड",
    category: "engagement",
    style: "traditional",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "engagement",
      "traditional",
      "white"
    ],
    priceType: "premium",
    popularity: 91,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "double",
      borderColor: "#1c1917",
      icon: "sparkles",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "A Promise Made",
      names: "Engagement Party",
      detail: "Cocktails & Cheers"
    }
  },
  {
    id: "eg-003",
    title: "Floral Ring Ceremony",
    titleHi: "फ्लोरल रिंग",
    category: "engagement",
    style: "minimal",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "engagement",
      "minimal",
      "peach"
    ],
    priceType: "premium",
    popularity: 88,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "dashed",
      borderColor: "#fb923c",
      icon: "music",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Ring Ceremony",
      names: "Two Souls Unite",
      detail: "Garden Gathering"
    }
  },
  {
    id: "eg-004",
    title: "Classic Sagayi Card",
    titleHi: "क्लासिक सगाई",
    category: "engagement",
    style: "floral",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "engagement",
      "floral",
      "gold"
    ],
    priceType: "free",
    popularity: 85,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "solid",
      borderColor: "#f59e0b",
      icon: "flower",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "सगाई समारोह",
      names: "Rohan & Priya",
      detail: "Blessings requested"
    }
  },
  {
    id: "eg-005",
    title: "Minimal Line Art Love",
    titleHi: "मिनिमल लाइन",
    category: "engagement",
    style: "royal",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "engagement",
      "royal",
      "black"
    ],
    priceType: "premium",
    popularity: 82,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "none",
      borderColor: "#171717",
      icon: "moon",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "Engaged",
      names: "A New Chapter",
      detail: "Please join us"
    }
  },
  {
    id: "eg-006",
    title: "Champagne Toast Night",
    titleHi: "शैम्पेन टोस्ट",
    category: "engagement",
    style: "modern",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "engagement",
      "modern",
      "green"
    ],
    priceType: "premium",
    popularity: 79,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "lace",
      borderColor: "#84cc16",
      icon: "leaf",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "Pop the Cork!",
      names: "We're Engaged",
      detail: "Toast with us tonight"
    }
  },
  {
    id: "eg-007",
    title: "Forever Starts Card",
    titleHi: "फॉरएवर स्टार्ट्स",
    category: "engagement",
    style: "traditional",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "engagement",
      "traditional",
      "white"
    ],
    priceType: "free",
    popularity: 83,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "ornate",
      borderColor: "#1c1917",
      icon: "gem",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Forever Starts Now",
      names: "Ring Exchange",
      detail: "Evening celebration"
    }
  },
  {
    id: "eg-008",
    title: "Love Locked Invite",
    titleHi: "लव लॉक्ड",
    category: "engagement",
    style: "minimal",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "engagement",
      "minimal",
      "peach"
    ],
    priceType: "premium",
    popularity: 80,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "double",
      borderColor: "#fb923c",
      icon: "baby",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Love Locked In",
      names: "Engagement Dinner",
      detail: "Save the evening"
    }
  },
  {
    id: "eg-009",
    title: "Sagayi Night Gold",
    titleHi: "सगाई नाइट",
    category: "engagement",
    style: "floral",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "engagement",
      "floral",
      "gold"
    ],
    priceType: "premium",
    popularity: 77,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "dashed",
      borderColor: "#f59e0b",
      icon: "home",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Our Promise",
      names: "Sagayi Night",
      detail: "Family & Friends"
    }
  },
  {
    id: "hw-001",
    title: "Sacred Griha Pravesh",
    titleHi: "पवित्र गृह प्रवेश",
    category: "housewarming",
    style: "modern",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "housewarming",
      "modern",
      "gold"
    ],
    priceType: "free",
    popularity: 92,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "ornate",
      borderColor: "#f59e0b",
      icon: "sun",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "गृह प्रवेश",
      names: "New Beginnings",
      detail: "Join our Griha Pravesh Puja"
    }
  },
  {
    id: "hw-002",
    title: "Modern Home Keys",
    titleHi: "मॉडर्न होम कीज़",
    category: "housewarming",
    style: "traditional",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "housewarming",
      "traditional",
      "black"
    ],
    priceType: "premium",
    popularity: 89,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "double",
      borderColor: "#171717",
      icon: "cake",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "New Address!",
      names: "The Sharma Family",
      detail: "Come see our new home"
    }
  },
  {
    id: "hw-003",
    title: "Warm Hearth Gathering",
    titleHi: "वार्म हर्थ",
    category: "housewarming",
    style: "minimal",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "housewarming",
      "minimal",
      "green"
    ],
    priceType: "premium",
    popularity: 86,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "dashed",
      borderColor: "#84cc16",
      icon: "heart",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Home Sweet Home",
      names: "Open House",
      detail: "Food · Friends · Warmth"
    }
  },
  {
    id: "hw-004",
    title: "Royal New Abode",
    titleHi: "रॉयल अबोड",
    category: "housewarming",
    style: "floral",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "housewarming",
      "floral",
      "white"
    ],
    priceType: "free",
    popularity: 83,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "solid",
      borderColor: "#1c1917",
      icon: "diamond",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "A New Palace",
      names: "Housewarming",
      detail: "Dinner Reception"
    }
  },
  {
    id: "hw-005",
    title: "Minimal Doorframe",
    titleHi: "मिनिमल डोर",
    category: "housewarming",
    style: "royal",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "housewarming",
      "royal",
      "peach"
    ],
    priceType: "premium",
    popularity: 87,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "none",
      borderColor: "#fb923c",
      icon: "briefcase",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "Welcome In",
      names: "Our New Home",
      detail: "Sunday Open House"
    }
  },
  {
    id: "hw-006",
    title: "Vastu Blessing Card",
    titleHi: "वास्तु ब्लेसिंग",
    category: "housewarming",
    style: "modern",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "housewarming",
      "modern",
      "gold"
    ],
    priceType: "premium",
    popularity: 84,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "lace",
      borderColor: "#f59e0b",
      icon: "party",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "वास्तु पूजा",
      names: "Blessed Home",
      detail: "Join the sacred ceremony"
    }
  },
  {
    id: "hw-007",
    title: "Keys & Cake Brunch",
    titleHi: "कीज़ एंड केक",
    category: "housewarming",
    style: "traditional",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "housewarming",
      "traditional",
      "black"
    ],
    priceType: "free",
    popularity: 81,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "ornate",
      borderColor: "#171717",
      icon: "sparkles",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Keys & Cake",
      names: "Housewarming Brunch",
      detail: "You're invited"
    }
  },
  {
    id: "hw-008",
    title: "First Night Warmth",
    titleHi: "फर्स्ट नाइट",
    category: "housewarming",
    style: "minimal",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "housewarming",
      "minimal",
      "green"
    ],
    priceType: "premium",
    popularity: 78,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "double",
      borderColor: "#84cc16",
      icon: "music",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "First Night In",
      names: "Warm Welcome",
      detail: "Evening gather"
    }
  },
  {
    id: "hw-009",
    title: "Bless This Home",
    titleHi: "ब्लेस दिस होम",
    category: "housewarming",
    style: "floral",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "housewarming",
      "floral",
      "white"
    ],
    priceType: "premium",
    popularity: 75,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "dashed",
      borderColor: "#1c1917",
      icon: "flower",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Bless This Home",
      names: "Griha Pravesh",
      detail: "Puja · Lunch · Joy"
    }
  },
  {
    id: "cp-001",
    title: "Summit Conference Blue",
    titleHi: "समिट ब्लू",
    category: "corporate",
    style: "modern",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "corporate",
      "modern",
      "white"
    ],
    priceType: "free",
    popularity: 90,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "ornate",
      borderColor: "#1c1917",
      icon: "flame",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "You're Invited",
      names: "Annual Summit 2026",
      detail: "Innovation · Leadership"
    }
  },
  {
    id: "cp-002",
    title: "Product Launch Glow",
    titleHi: "प्रोडक्ट लॉन्च",
    category: "corporate",
    style: "traditional",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "corporate",
      "traditional",
      "peach"
    ],
    priceType: "premium",
    popularity: 87,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "double",
      borderColor: "#fb923c",
      icon: "ceremony",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Launch Event",
      names: "Product Reveal",
      detail: "Be the first to see it"
    }
  },
  {
    id: "cp-003",
    title: "Elegant Gala Dinner",
    titleHi: "गाला डिनर",
    category: "corporate",
    style: "minimal",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "corporate",
      "minimal",
      "gold"
    ],
    priceType: "premium",
    popularity: 91,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "dashed",
      borderColor: "#f59e0b",
      icon: "star",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Black Tie Gala",
      names: "Annual Awards",
      detail: "Dinner & Recognition"
    }
  },
  {
    id: "cp-004",
    title: "Team Offsite Green",
    titleHi: "टीम ऑफसाइट",
    category: "corporate",
    style: "floral",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "corporate",
      "floral",
      "black"
    ],
    priceType: "free",
    popularity: 88,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "solid",
      borderColor: "#171717",
      icon: "gift",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Team Together",
      names: "Annual Offsite",
      detail: "Retreat · Workshops"
    }
  },
  {
    id: "cp-005",
    title: "Networking Mixer",
    titleHi: "नेटवर्किंग",
    category: "corporate",
    style: "royal",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "corporate",
      "royal",
      "green"
    ],
    priceType: "premium",
    popularity: 85,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "none",
      borderColor: "#84cc16",
      icon: "crown",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "Connect & Grow",
      names: "Networking Night",
      detail: "Drinks · Ideas · People"
    }
  },
  {
    id: "cp-006",
    title: "Inauguration Ribbon",
    titleHi: "इनाugarेशन",
    category: "corporate",
    style: "modern",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "corporate",
      "modern",
      "white"
    ],
    priceType: "premium",
    popularity: 82,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "lace",
      borderColor: "#1c1917",
      icon: "sun",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "Grand Opening",
      names: "Inauguration Ceremony",
      detail: "Ribbon Cutting Event"
    }
  },
  {
    id: "cp-007",
    title: "Client Appreciation",
    titleHi: "क्लाइंट इवेंट",
    category: "corporate",
    style: "traditional",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "corporate",
      "traditional",
      "peach"
    ],
    priceType: "free",
    popularity: 79,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "ornate",
      borderColor: "#fb923c",
      icon: "cake",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Client Appreciation",
      names: "Thank You Evening",
      detail: "Cocktails at 7"
    }
  },
  {
    id: "cp-008",
    title: "Town Hall Card",
    titleHi: "टाउन हॉल",
    category: "corporate",
    style: "minimal",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "corporate",
      "minimal",
      "gold"
    ],
    priceType: "premium",
    popularity: 76,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "double",
      borderColor: "#f59e0b",
      icon: "heart",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Town Hall",
      names: "All Hands Meeting",
      detail: "Q4 Updates"
    }
  },
  {
    id: "cp-009",
    title: "Workshop Sprint",
    titleHi: "वर्कशॉप",
    category: "corporate",
    style: "floral",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "corporate",
      "floral",
      "black"
    ],
    priceType: "premium",
    popularity: 73,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "dashed",
      borderColor: "#171717",
      icon: "diamond",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Workshop Day",
      names: "Design Sprint Kickoff",
      detail: "Coffee · Ideas · Build"
    }
  },
  {
    id: "fs-001",
    title: "Diwali Lamp Glow",
    titleHi: "दिवाली लैंप",
    category: "festival",
    style: "modern",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "festival",
      "modern",
      "black"
    ],
    priceType: "free",
    popularity: 95,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "ornate",
      borderColor: "#171717",
      icon: "moon",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "शुभ दीपावली",
      names: "Festival of Lights",
      detail: "Join our Diwali celebration"
    }
  },
  {
    id: "fs-002",
    title: "Eid Crescent Moon",
    titleHi: "ईद क्रिसेंट",
    category: "festival",
    style: "traditional",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "festival",
      "traditional",
      "green"
    ],
    priceType: "premium",
    popularity: 92,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "double",
      borderColor: "#84cc16",
      icon: "leaf",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "Eid Mubarak",
      names: "Celebrate Together",
      detail: "Feast & Fellowship"
    }
  },
  {
    id: "fs-003",
    title: "Christmas Holly Cheer",
    titleHi: "क्रिसमस होली",
    category: "festival",
    style: "minimal",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "festival",
      "minimal",
      "white"
    ],
    priceType: "premium",
    popularity: 89,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "dashed",
      borderColor: "#1c1917",
      icon: "gem",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Merry Christmas",
      names: "Holiday Gathering",
      detail: "Carols · Cocoa · Cheer"
    }
  },
  {
    id: "fs-004",
    title: "Holi Color Splash",
    titleHi: "होली स्प्लैश",
    category: "festival",
    style: "floral",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "festival",
      "floral",
      "peach"
    ],
    priceType: "free",
    popularity: 86,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "solid",
      borderColor: "#fb923c",
      icon: "baby",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Happy Holi!",
      names: "Festival of Colors",
      detail: "Play · Dance · Celebrate"
    }
  },
  {
    id: "fs-005",
    title: "Navratri Garba Night",
    titleHi: "नवरात्रि गरबा",
    category: "festival",
    style: "royal",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "festival",
      "royal",
      "gold"
    ],
    priceType: "premium",
    popularity: 83,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "none",
      borderColor: "#f59e0b",
      icon: "home",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "नवरात्रि",
      names: "Garba Night",
      detail: "Dance till midnight"
    }
  },
  {
    id: "fs-006",
    title: "Minimal Festive Wishes",
    titleHi: "मिनिमल फेस्टिव",
    category: "festival",
    style: "modern",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "festival",
      "modern",
      "black"
    ],
    priceType: "premium",
    popularity: 80,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "lace",
      borderColor: "#171717",
      icon: "flame",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "Season's Greetings",
      names: "Festive Wishes",
      detail: "Warm regards from our home"
    }
  },
  {
    id: "fs-007",
    title: "Rakhi Bond Card",
    titleHi: "राखी बॉन्ड",
    category: "festival",
    style: "traditional",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "festival",
      "traditional",
      "green"
    ],
    priceType: "free",
    popularity: 77,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "ornate",
      borderColor: "#84cc16",
      icon: "ceremony",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "शुभ रक्षाबंधन",
      names: "Rakhi Celebration",
      detail: "Sibling love"
    }
  },
  {
    id: "fs-008",
    title: "Ganesh Chaturthi Gold",
    titleHi: "गणेश चतुर्थी",
    category: "festival",
    style: "minimal",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "festival",
      "minimal",
      "white"
    ],
    priceType: "premium",
    popularity: 81,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "double",
      borderColor: "#1c1917",
      icon: "star",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Ganesh Chaturthi",
      names: "Bappa Morya",
      detail: "Aarti · Prasad · Joy"
    }
  },
  {
    id: "fs-009",
    title: "Onam Pookalam",
    titleHi: "ओणम",
    category: "festival",
    style: "floral",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "festival",
      "floral",
      "peach"
    ],
    priceType: "premium",
    popularity: 78,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "dashed",
      borderColor: "#fb923c",
      icon: "gift",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Onam Wishes",
      names: "Floral Pookalam",
      detail: "Feast with us"
    }
  },
  {
    id: "pt-001",
    title: "Neon Dance Floor",
    titleHi: "नियॉन डांस",
    category: "party",
    style: "modern",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "party",
      "modern",
      "peach"
    ],
    priceType: "free",
    popularity: 93,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "ornate",
      borderColor: "#fb923c",
      icon: "briefcase",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "PARTY TIME",
      names: "Dance All Night",
      detail: "DJ · Lights · Vibes"
    }
  },
  {
    id: "pt-002",
    title: "Garden Soirée",
    titleHi: "गार्डन सोआरे",
    category: "party",
    style: "traditional",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "party",
      "traditional",
      "gold"
    ],
    priceType: "premium",
    popularity: 90,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "double",
      borderColor: "#f59e0b",
      icon: "party",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "An Evening Outdoors",
      names: "Garden Party",
      detail: "Sunset · Sips · Songs"
    }
  },
  {
    id: "pt-003",
    title: "Masquerade Mystery",
    titleHi: "मास्करेड",
    category: "party",
    style: "minimal",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "party",
      "minimal",
      "black"
    ],
    priceType: "premium",
    popularity: 87,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "dashed",
      borderColor: "#171717",
      icon: "sparkles",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Masks Required",
      names: "Masquerade Ball",
      detail: "Mystery · Music · Magic"
    }
  },
  {
    id: "pt-004",
    title: "Poolside Splash",
    titleHi: "पूलसाइड",
    category: "party",
    style: "floral",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "party",
      "floral",
      "green"
    ],
    priceType: "free",
    popularity: 84,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "solid",
      borderColor: "#84cc16",
      icon: "music",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Dive In!",
      names: "Pool Party",
      detail: "Swimsuits & Sunglasses"
    }
  },
  {
    id: "pt-005",
    title: "Retro Disco Ball",
    titleHi: "रेट्रो डिस्को",
    category: "party",
    style: "royal",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "party",
      "royal",
      "white"
    ],
    priceType: "premium",
    popularity: 81,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "none",
      borderColor: "#1c1917",
      icon: "flower",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "Boogie Night",
      names: "Disco Party",
      detail: "70s dress code"
    }
  },
  {
    id: "pt-006",
    title: "Minimal Invite Card",
    titleHi: "मिनिमल कार्ड",
    category: "party",
    style: "modern",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "party",
      "modern",
      "peach"
    ],
    priceType: "premium",
    popularity: 85,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "lace",
      borderColor: "#fb923c",
      icon: "moon",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "You're invited",
      names: "A Gathering",
      detail: "Details inside"
    }
  },
  {
    id: "pt-007",
    title: "Friday House Party",
    titleHi: "हाउस पार्टी",
    category: "party",
    style: "traditional",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "party",
      "traditional",
      "gold"
    ],
    priceType: "free",
    popularity: 82,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "ornate",
      borderColor: "#f59e0b",
      icon: "leaf",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "House Party",
      names: "Friday Night In",
      detail: "BYOB · Playlist"
    }
  },
  {
    id: "pt-008",
    title: "Rooftop Skyline",
    titleHi: "रूफटॉप",
    category: "party",
    style: "minimal",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "party",
      "minimal",
      "black"
    ],
    priceType: "premium",
    popularity: 79,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "double",
      borderColor: "#171717",
      icon: "gem",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Rooftop Vibes",
      names: "Skyline Party",
      detail: "City lights await"
    }
  },
  {
    id: "pt-009",
    title: "Costume Theme Bash",
    titleHi: "कॉस्ट्यूम बैश",
    category: "party",
    style: "floral",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "party",
      "floral",
      "green"
    ],
    priceType: "premium",
    popularity: 76,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "dashed",
      borderColor: "#84cc16",
      icon: "baby",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Costume Bash",
      names: "Theme Party Night",
      detail: "Come dressed up"
    }
  },
  {
    id: "cm-001",
    title: "Sacred Naamkaran",
    titleHi: "नामकरण",
    category: "ceremony",
    style: "modern",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "ceremony",
      "modern",
      "green"
    ],
    priceType: "free",
    popularity: 91,
    dateAdded: "2025-01-01",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "ornate",
      borderColor: "#84cc16",
      icon: "crown",
      font: "script",
      pattern: "dots"
    },
    previewLines: {
      greeting: "नामकरण संस्कार",
      names: "Naming Ceremony",
      detail: "Blessings for our little one"
    }
  },
  {
    id: "cm-002",
    title: "Mundan Ceremony Soft",
    titleHi: "मुंडन",
    category: "ceremony",
    style: "traditional",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "ceremony",
      "traditional",
      "white"
    ],
    priceType: "premium",
    popularity: 88,
    dateAdded: "2025-02-04",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "double",
      borderColor: "#1c1917",
      icon: "sun",
      font: "serif",
      pattern: "floral"
    },
    previewLines: {
      greeting: "मुंडन संस्कार",
      names: "First Haircut",
      detail: "Join our sacred ritual"
    }
  },
  {
    id: "cm-003",
    title: "Janeu Thread Ceremony",
    titleHi: "जनेऊ",
    category: "ceremony",
    style: "minimal",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "ceremony",
      "minimal",
      "peach"
    ],
    priceType: "premium",
    popularity: 85,
    dateAdded: "2025-03-07",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "dashed",
      borderColor: "#fb923c",
      icon: "cake",
      font: "sans",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "उपनयन संस्कार",
      names: "Sacred Thread",
      detail: "Janeu Ceremony invitation"
    }
  },
  {
    id: "cm-004",
    title: "Modern Ceremony Card",
    titleHi: "मॉडर्न संस्कार",
    category: "ceremony",
    style: "floral",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "ceremony",
      "floral",
      "gold"
    ],
    priceType: "free",
    popularity: 89,
    dateAdded: "2025-04-10",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "solid",
      borderColor: "#f59e0b",
      icon: "heart",
      font: "script",
      pattern: "stars"
    },
    previewLines: {
      greeting: "A Sacred Moment",
      names: "Family Ceremony",
      detail: "Your blessings mean everything"
    }
  },
  {
    id: "cm-005",
    title: "Royal Sanskara Invite",
    titleHi: "रॉयल संस्कार",
    category: "ceremony",
    style: "royal",
    colors: [
      "black",
      "white",
      "gold"
    ],
    tags: [
      "ceremony",
      "royal",
      "black"
    ],
    priceType: "premium",
    popularity: 86,
    dateAdded: "2025-05-13",
    theme: {
      gradientFrom: "#fafafa",
      gradientTo: "#f5f5f4",
      textColor: "#171717",
      accentColor: "#a16207",
      borderStyle: "none",
      borderColor: "#171717",
      icon: "diamond",
      font: "serif",
      pattern: "none"
    },
    previewLines: {
      greeting: "With Divine Blessings",
      names: "Sacred Ceremony",
      detail: "An auspicious occasion"
    }
  },
  {
    id: "cm-006",
    title: "Minimal Blessing Note",
    titleHi: "मिनिमल ब्लेसिंग",
    category: "ceremony",
    style: "modern",
    colors: [
      "green",
      "yellow",
      "cream"
    ],
    tags: [
      "ceremony",
      "modern",
      "green"
    ],
    priceType: "premium",
    popularity: 83,
    dateAdded: "2025-06-16",
    theme: {
      gradientFrom: "#ecfdf5",
      gradientTo: "#fef9c3",
      gradientVia: "#d1fae5",
      textColor: "#14532d",
      accentColor: "#65a30d",
      borderStyle: "lace",
      borderColor: "#84cc16",
      icon: "briefcase",
      font: "sans",
      pattern: "dots"
    },
    previewLines: {
      greeting: "You're Invited",
      names: "Family Ceremony",
      detail: "Simple · Sacred · Together"
    }
  },
  {
    id: "cm-007",
    title: "Annaprashan Gold",
    titleHi: "अन्नप्राशन",
    category: "ceremony",
    style: "traditional",
    colors: [
      "white",
      "black",
      "gold"
    ],
    tags: [
      "ceremony",
      "traditional",
      "white"
    ],
    priceType: "free",
    popularity: 80,
    dateAdded: "2025-07-19",
    theme: {
      gradientFrom: "#ffffff",
      gradientTo: "#fafaf9",
      textColor: "#1c1917",
      accentColor: "#b45309",
      borderStyle: "ornate",
      borderColor: "#1c1917",
      icon: "party",
      font: "script",
      pattern: "floral"
    },
    previewLines: {
      greeting: "अन्नप्राशन",
      names: "First Feeding",
      detail: "Join with blessings"
    }
  },
  {
    id: "cm-008",
    title: "Cradle Welcome",
    titleHi: "क्रैडल वेलकम",
    category: "ceremony",
    style: "minimal",
    colors: [
      "peach",
      "coral",
      "cream"
    ],
    tags: [
      "ceremony",
      "minimal",
      "peach"
    ],
    priceType: "premium",
    popularity: 77,
    dateAdded: "2025-08-22",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#ffedd5",
      gradientVia: "#fed7aa",
      textColor: "#9a3412",
      accentColor: "#ea580c",
      borderStyle: "double",
      borderColor: "#fb923c",
      icon: "sparkles",
      font: "serif",
      pattern: "geometric"
    },
    previewLines: {
      greeting: "Cradle Ceremony",
      names: "Baby Welcome",
      detail: "Love · Light · Family"
    }
  },
  {
    id: "cm-009",
    title: "Thread of Faith",
    titleHi: "थ्रेड ऑफ फेथ",
    category: "ceremony",
    style: "floral",
    colors: [
      "gold",
      "cream",
      "rose"
    ],
    tags: [
      "ceremony",
      "floral",
      "gold"
    ],
    priceType: "premium",
    popularity: 74,
    dateAdded: "2025-09-25",
    theme: {
      gradientFrom: "#fff7ed",
      gradientTo: "#fef3c7",
      gradientVia: "#fecdd3",
      textColor: "#7c2d12",
      accentColor: "#d97706",
      borderStyle: "dashed",
      borderColor: "#f59e0b",
      icon: "music",
      font: "sans",
      pattern: "stars"
    },
    previewLines: {
      greeting: "Thread of Faith",
      names: "Upanayana",
      detail: "Sacred morning"
    }
  }
];

export function getDesignById(id: string): Design | undefined {
  return DESIGNS.find((d) => d.id === id);
}

export function getDesignsByCategory(slug: string): Design[] {
  return DESIGNS.filter((d) => d.category === slug);
}

export function getTrendingDesigns(limit = 8): Design[] {
  return [...DESIGNS].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
}

export function getSimilarDesigns(design: Design, limit = 4): Design[] {
  return DESIGNS.filter(
    (d) => d.id !== design.id && (d.category === design.category || d.style === design.style)
  )
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

export function getAllDesignIds(): string[] {
  return DESIGNS.map((d) => d.id);
}

export function searchDesigns(query: string): Design[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return DESIGNS.filter(
    (d) =>
      d.title.toLowerCase().includes(q) ||
      d.titleHi.includes(q) ||
      d.category.includes(q) ||
      d.tags.some((t) => t.toLowerCase().includes(q)) ||
      d.style.includes(q)
  );
}
