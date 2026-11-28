import fs from "fs";

const styles = ["modern", "traditional", "minimal", "floral", "royal"];
const borders = ["ornate", "double", "dashed", "solid", "none", "lace"];
const fonts = ["script", "serif", "sans"];
const patterns = ["dots", "floral", "geometric", "stars", "none"];
const icons = [
  "sparkles", "star", "music", "gift", "flower", "crown", "moon", "sun", "leaf",
  "cake", "gem", "heart", "baby", "diamond", "home", "briefcase", "flame", "party", "ceremony",
];

const palettes = [
  { from: "#fff7ed", via: "#fecdd3", to: "#fef3c7", text: "#7c2d12", accent: "#d97706", border: "#f59e0b", colors: ["gold", "cream", "rose"] },
  { from: "#4a0e2a", via: "#6b1d4a", to: "#1a0a2e", text: "#f5e6c8", accent: "#d4af37", border: "#d4af37", colors: ["maroon", "gold", "purple"] },
  { from: "#fdf2f8", via: "#ecfdf5", to: "#f3e8ff", text: "#9d174d", accent: "#c084fc", border: "#f9a8d4", colors: ["pink", "lavender", "mint"] },
  { from: "#fafafa", via: null, to: "#f5f5f4", text: "#171717", accent: "#a16207", border: "#171717", colors: ["black", "white", "gold"] },
  { from: "#7f1d1d", via: "#9a3412", to: "#92400e", text: "#fef3c7", accent: "#fbbf24", border: "#fbbf24", colors: ["saffron", "red", "gold"] },
  { from: "#0f0a1a", via: "#312e81", to: "#1e1b4b", text: "#e0e7ff", accent: "#22d3ee", border: "#a855f7", colors: ["purple", "cyan", "pink"] },
  { from: "#ecfdf5", via: "#d1fae5", to: "#fef9c3", text: "#14532d", accent: "#65a30d", border: "#84cc16", colors: ["green", "yellow", "cream"] },
  { from: "#7B1E3A", via: "#5c1530", to: "#3d0c1c", text: "#f5e6c8", accent: "#d4af37", border: "#d4af37", colors: ["maroon", "gold", "cream"] },
  { from: "#fffbeb", via: "#fef3c7", to: "#fce7f3", text: "#881337", accent: "#9f1239", border: "#fda4af", colors: ["ivory", "blush", "sage"] },
  { from: "#ffffff", via: null, to: "#fafaf9", text: "#1c1917", accent: "#b45309", border: "#1c1917", colors: ["white", "black", "gold"] },
  { from: "#1e1b4b", via: "#312e81", to: "#4c1d95", text: "#fef3c7", accent: "#fbbf24", border: "#fbbf24", colors: ["purple", "gold", "navy"] },
  { from: "#14532d", via: "#166534", to: "#365314", text: "#ecfccb", accent: "#facc15", border: "#a3e635", colors: ["green", "gold", "orange"] },
  { from: "#fff7ed", via: "#fed7aa", to: "#ffedd5", text: "#9a3412", accent: "#ea580c", border: "#fb923c", colors: ["peach", "coral", "cream"] },
  { from: "#0c1929", via: "#172554", to: "#1e3a5f", text: "#e0f2fe", accent: "#38bdf8", border: "#3b82f6", colors: ["navy", "blue", "white"] },
  { from: "#0a0a0a", via: "#0f172a", to: "#1a0a2e", text: "#f1f5f9", accent: "#22d3ee", border: "#a855f7", colors: ["black", "cyan", "purple"] },
];

const cats = {
  birthday: {
    samples: [
      ["You're Invited!", "Riya's 1st Birthday", "Cake · Games · Joy"],
      ["A Royal Celebration", "Aarav Turns 5", "Palace Party"],
      ["Let's Party!", "Ananya's Birthday Bash", "Confetti & Cupcakes"],
      ["You're invited", "Kabir is Turning 30", "Dinner · Drinks · Dancing"],
      ["जन्मदिन की शुभकामनाएँ", "Vihaan's Birthday", "Join our festive gathering"],
      ["NIGHT OUT", "Ishaan Glow Party", "Lights · Beats · Cake"],
      ["Picnic & Cake", "Myra's Garden Birthday", "Bring a blanket & smile"],
      ["Celebrate With Us", "Saanvi Turns Sweet 16", "Sweet Sixteen Soirée"],
      ["Birthday Wishes", "Dev's Big Day", "Family celebration"],
    ],
    titles: ["Golden Balloon Birthday", "Royal Crown Birthday", "Pastel Confetti Fun", "Minimal Age Marker", "Traditional Motif Birthday", "Neon Night Birthday", "Garden Picnic Birthday", "Sweet Sixteen Sparkle", "Family Birthday Classic"],
    titlesHi: ["गोल्डन बैलून", "रॉयल क्राउन", "पेस्टल कंफ़ेटी", "मिनिमल एज", "पारंपरिक मोटिफ़", "नियॉन नाइट", "गार्डन पिकनिक", "स्वीट सिक्स्टीन", "फैमिली बर्थडे"],
  },
  wedding: {
    samples: [
      ["आप सादर आमंत्रित हैं", "Abhay & Shreya", "Wedding Ceremony"],
      ["You Are Cordially Invited", "Rohan & Priya", "Save the Date"],
      ["Join Us", "Aditya & Ananya", "Wedding Celebration"],
      ["A Royal Union", "Kabir & Ishita", "Palace Reception"],
      ["मेहंदी की रात", "Vihaan & Saanvi", "Music · Colors · Joy"],
      ["As the Sun Sets", "Arjun & Diya", "Beachside Vows"],
      ["Together Forever", "Nikhil & Rhea", "Reception Dinner"],
      ["With Love", "Karan & Neha", "The Wedding"],
      ["शुभ विवाह", "Siddharth & Kavya", "Sacred Ceremony"],
    ],
    titles: ["Maroon Gold Mandala", "Ivory Floral Romance", "Modern Minimal Wedding", "Royal Palace Wedding", "Mehendi Green Bliss", "Sunset Peach Wedding", "Classic Reception Card", "Contemporary Couple", "Shubh Vivah Traditional"],
    titlesHi: ["मरून गोल्ड मंडला", "आइवरी फ्लोरल", "मॉडर्न मिनिमल", "रॉयल पैलेस", "मेहंदी ग्रीन", "सनसेट पीच", "क्लासिक रिसेप्शन", "कंटेम्पररी कपल", "शुभ विवाह"],
  },
  anniversary: {
    samples: [
      ["Celebrating Love", "Raj & Sunita · 50 Years", "Anniversary Dinner"],
      ["Still Falling", "Amit & Pooja", "Anniversary Soirée"],
      ["25 Years", "Vikram & Anita", "Silver Anniversary"],
      ["An Evening of Love", "Years of Us", "Black Tie Optional"],
      ["विवाह वर्षगांठ", "Suresh & Lakshmi", "Celebrate with us"],
      ["Love Painted Softly", "Our Anniversary", "Brunch & Memories"],
      ["Forever Yours", "10 Beautiful Years", "Garden Lunch"],
      ["Heart to Heart", "15 Years Strong", "Family Gathering"],
      ["Golden Bond", "40 Years Together", "Blessings & Joy"],
    ],
    titles: ["Golden Years Together", "Heartstring Romance", "Silver Minimal Duo", "Purple Velvet Night", "Traditional Anniversary", "Blush Watercolor Love", "Decade of Love", "Crystal Years", "Ruby Bond Card"],
    titlesHi: ["गोल्डन इयर्स", "हार्टस्ट्रिंग", "सिल्वर मिनिमल", "पर्पल वेलवेट", "पारंपरिक सालगिरह", "ब्लश वॉटरकलर", "दशक प्रेम", "क्रिस्टल इयर्स", "रूबी बॉन्ड"],
  },
  "baby-shower": {
    samples: [
      ["Oh Baby!", "Welcome Baby Boy", "A little one is on the way"],
      ["A Little Princess", "Kiara's Baby Shower", "Join our bloom celebration"],
      ["Tiny Miracle", "We're Expecting", "Shower us with love"],
      ["Twinkle Twinkle", "Little Star", "Baby shower under the stars"],
      ["गोद भराई", "Blessed Arrival", "Join the celebrations"],
      ["Honey, We're Expecting!", "Teddy Picnic", "Games · Gifts · Giggles"],
      ["Bun in the Oven", "Baby Shower Brunch", "Sunday · 11 AM"],
      ["Hello Little One", "Gender Reveal Party", "Pink or Blue?"],
      ["Sweet Arrival", "Nursery Open House", "Gifts welcome"],
    ],
    titles: ["Soft Cloud Baby Blue", "Pink Blossom Shower", "Gender Neutral Sage", "Starry Night Nursery", "Traditional Godh Bharai", "Teddy Bear Picnic", "Brunch Baby Shower", "Gender Reveal Glow", "Nursery Open House"],
    titlesHi: ["बेबी ब्लू", "पिंक ब्लॉसम", "जेंडर न्यूट्रल", "स्टारी नाइट", "गोद भराई", "टेडी पिकनिक", "ब्रंच शावर", "जेंडर रिवील", "नर्सरी ओपन"],
  },
  engagement: {
    samples: [
      ["She Said Yes!", "Abhay & Shreya", "Celebrate with us"],
      ["A Promise Made", "Engagement Party", "Cocktails & Cheers"],
      ["Ring Ceremony", "Two Souls Unite", "Garden Gathering"],
      ["सगाई समारोह", "Rohan & Priya", "Blessings requested"],
      ["Engaged", "A New Chapter", "Please join us"],
      ["Pop the Cork!", "We're Engaged", "Toast with us tonight"],
      ["Forever Starts Now", "Ring Exchange", "Evening celebration"],
      ["Love Locked In", "Engagement Dinner", "Save the evening"],
      ["Our Promise", "Sagayi Night", "Family & Friends"],
    ],
    titles: ["Diamond Sparkle Ring", "Rose Gold Promise", "Floral Ring Ceremony", "Classic Sagayi Card", "Minimal Line Art Love", "Champagne Toast Night", "Forever Starts Card", "Love Locked Invite", "Sagayi Night Gold"],
    titlesHi: ["डायमंड स्पार्कल", "रोज़ गोल्ड", "फ्लोरल रिंग", "क्लासिक सगाई", "मिनिमल लाइन", "शैम्पेन टोस्ट", "फॉरएवर स्टार्ट्स", "लव लॉक्ड", "सगाई नाइट"],
  },
  housewarming: {
    samples: [
      ["गृह प्रवेश", "New Beginnings", "Join our Griha Pravesh Puja"],
      ["New Address!", "The Sharma Family", "Come see our new home"],
      ["Home Sweet Home", "Open House", "Food · Friends · Warmth"],
      ["A New Palace", "Housewarming", "Dinner Reception"],
      ["Welcome In", "Our New Home", "Sunday Open House"],
      ["वास्तु पूजा", "Blessed Home", "Join the sacred ceremony"],
      ["Keys & Cake", "Housewarming Brunch", "You're invited"],
      ["First Night In", "Warm Welcome", "Evening gather"],
      ["Bless This Home", "Griha Pravesh", "Puja · Lunch · Joy"],
    ],
    titles: ["Sacred Griha Pravesh", "Modern Home Keys", "Warm Hearth Gathering", "Royal New Abode", "Minimal Doorframe", "Vastu Blessing Card", "Keys & Cake Brunch", "First Night Warmth", "Bless This Home"],
    titlesHi: ["पवित्र गृह प्रवेश", "मॉडर्न होम कीज़", "वार्म हर्थ", "रॉयल अबोड", "मिनिमल डोर", "वास्तु ब्लेसिंग", "कीज़ एंड केक", "फर्स्ट नाइट", "ब्लेस दिस होम"],
  },
  corporate: {
    samples: [
      ["You're Invited", "Annual Summit 2026", "Innovation · Leadership"],
      ["Launch Event", "Product Reveal", "Be the first to see it"],
      ["Black Tie Gala", "Annual Awards", "Dinner & Recognition"],
      ["Team Together", "Annual Offsite", "Retreat · Workshops"],
      ["Connect & Grow", "Networking Night", "Drinks · Ideas · People"],
      ["Grand Opening", "Inauguration Ceremony", "Ribbon Cutting Event"],
      ["Client Appreciation", "Thank You Evening", "Cocktails at 7"],
      ["Town Hall", "All Hands Meeting", "Q4 Updates"],
      ["Workshop Day", "Design Sprint Kickoff", "Coffee · Ideas · Build"],
    ],
    titles: ["Summit Conference Blue", "Product Launch Glow", "Elegant Gala Dinner", "Team Offsite Green", "Networking Mixer", "Inauguration Ribbon", "Client Appreciation", "Town Hall Card", "Workshop Sprint"],
    titlesHi: ["समिट ब्लू", "प्रोडक्ट लॉन्च", "गाला डिनर", "टीम ऑफसाइट", "नेटवर्किंग", "इनाugarेशन", "क्लाइंट इवेंट", "टाउन हॉल", "वर्कशॉप"],
  },
  festival: {
    samples: [
      ["शुभ दीपावली", "Festival of Lights", "Join our Diwali celebration"],
      ["Eid Mubarak", "Celebrate Together", "Feast & Fellowship"],
      ["Merry Christmas", "Holiday Gathering", "Carols · Cocoa · Cheer"],
      ["Happy Holi!", "Festival of Colors", "Play · Dance · Celebrate"],
      ["नवरात्रि", "Garba Night", "Dance till midnight"],
      ["Season's Greetings", "Festive Wishes", "Warm regards from our home"],
      ["शुभ रक्षाबंधन", "Rakhi Celebration", "Sibling love"],
      ["Ganesh Chaturthi", "Bappa Morya", "Aarti · Prasad · Joy"],
      ["Onam Wishes", "Floral Pookalam", "Feast with us"],
    ],
    titles: ["Diwali Lamp Glow", "Eid Crescent Moon", "Christmas Holly Cheer", "Holi Color Splash", "Navratri Garba Night", "Minimal Festive Wishes", "Rakhi Bond Card", "Ganesh Chaturthi Gold", "Onam Pookalam"],
    titlesHi: ["दिवाली लैंप", "ईद क्रिसेंट", "क्रिसमस होली", "होली स्प्लैश", "नवरात्रि गरबा", "मिनिमल फेस्टिव", "राखी बॉन्ड", "गणेश चतुर्थी", "ओणम"],
  },
  party: {
    samples: [
      ["PARTY TIME", "Dance All Night", "DJ · Lights · Vibes"],
      ["An Evening Outdoors", "Garden Party", "Sunset · Sips · Songs"],
      ["Masks Required", "Masquerade Ball", "Mystery · Music · Magic"],
      ["Dive In!", "Pool Party", "Swimsuits & Sunglasses"],
      ["Boogie Night", "Disco Party", "70s dress code"],
      ["You're invited", "A Gathering", "Details inside"],
      ["House Party", "Friday Night In", "BYOB · Playlist"],
      ["Rooftop Vibes", "Skyline Party", "City lights await"],
      ["Costume Bash", "Theme Party Night", "Come dressed up"],
    ],
    titles: ["Neon Dance Floor", "Garden Soirée", "Masquerade Mystery", "Poolside Splash", "Retro Disco Ball", "Minimal Invite Card", "Friday House Party", "Rooftop Skyline", "Costume Theme Bash"],
    titlesHi: ["नियॉन डांस", "गार्डन सोआरे", "मास्करेड", "पूलसाइड", "रेट्रो डिस्को", "मिनिमल कार्ड", "हाउस पार्टी", "रूफटॉप", "कॉस्ट्यूम बैश"],
  },
  ceremony: {
    samples: [
      ["नामकरण संस्कार", "Naming Ceremony", "Blessings for our little one"],
      ["मुंडन संस्कार", "First Haircut", "Join our sacred ritual"],
      ["उपनयन संस्कार", "Sacred Thread", "Janeu Ceremony invitation"],
      ["A Sacred Moment", "Family Ceremony", "Your blessings mean everything"],
      ["With Divine Blessings", "Sacred Ceremony", "An auspicious occasion"],
      ["You're Invited", "Family Ceremony", "Simple · Sacred · Together"],
      ["अन्नप्राशन", "First Feeding", "Join with blessings"],
      ["Cradle Ceremony", "Baby Welcome", "Love · Light · Family"],
      ["Thread of Faith", "Upanayana", "Sacred morning"],
    ],
    titles: ["Sacred Naamkaran", "Mundan Ceremony Soft", "Janeu Thread Ceremony", "Modern Ceremony Card", "Royal Sanskara Invite", "Minimal Blessing Note", "Annaprashan Gold", "Cradle Welcome", "Thread of Faith"],
    titlesHi: ["नामकरण", "मुंडन", "जनेऊ", "मॉडर्न संस्कार", "रॉयल संस्कार", "मिनिमल ब्लेसिंग", "अन्नप्राशन", "क्रैडल वेलकम", "थ्रेड ऑफ फेथ"],
  },
};

const prefixMap = {
  birthday: "bd",
  wedding: "wd",
  anniversary: "an",
  "baby-shower": "bs",
  engagement: "eg",
  housewarming: "hw",
  corporate: "cp",
  festival: "fs",
  party: "pt",
  ceremony: "cm",
};

const out = [];
for (const [cat, data] of Object.entries(cats)) {
  for (let i = 0; i < 9; i++) {
    const p = palettes[(out.length + i * 2) % palettes.length];
    const [greeting, names, detail] = data.samples[i];
    out.push({
      id: `${prefixMap[cat]}-${String(i + 1).padStart(3, "0")}`,
      title: data.titles[i],
      titleHi: data.titlesHi[i],
      category: cat,
      style: styles[i % styles.length],
      colors: p.colors,
      tags: [cat.replace("-", " "), styles[i % styles.length], p.colors[0]],
      priceType: i % 3 === 0 ? "free" : "premium",
      popularity: 95 - i * 2 - (out.length % 7),
      dateAdded: `2025-${String((i % 12) + 1).padStart(2, "0")}-${String((i * 3 % 27) + 1).padStart(2, "0")}`,
      theme: {
        gradientFrom: p.from,
        gradientTo: p.to,
        ...(p.via ? { gradientVia: p.via } : {}),
        textColor: p.text,
        accentColor: p.accent,
        borderStyle: borders[i % borders.length],
        borderColor: p.border,
        icon: icons[(out.length + i) % icons.length],
        font: fonts[i % fonts.length],
        pattern: patterns[i % patterns.length],
      },
      previewLines: { greeting, names, detail },
    });
  }
}

function toTs(obj) {
  return JSON.stringify(obj, null, 2).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:");
}

const header = `/**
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

export const DESIGNS: Design[] = `;

const footer = `;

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
`;

fs.writeFileSync("data/designs.ts", header + toTs(out) + footer);
console.log("Wrote", out.length, "designs");
