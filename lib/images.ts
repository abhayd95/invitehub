/**
 * Category image resolver — /public/images/<category>/gallery-N.jpg (or .webp).
 * Callers fall back to CategoryArt SVG on image onError.
 */

export type GalleryImage = {
  src: string;
  alt: string;
  kind: "file" | "svg";
};

/** Prefer jpg (shipped assets); webp still supported if you convert later */
const FILE_NAMES = [
  "gallery-1.jpg",
  "gallery-2.jpg",
  "gallery-3.jpg",
  "gallery-4.jpg",
  "gallery-5.jpg",
  "gallery-6.jpg",
] as const;

/** Map category → illustration scene keys used by CategoryArt. */
export const CATEGORY_SCENES: Record<string, string[]> = {
  wedding: ["mandap", "florals", "couple", "rings", "lanterns", "arch"],
  birthday: ["balloons", "cake", "bunting", "confetti", "gift", "stars"],
  anniversary: ["rings", "florals", "candles", "arch", "hearts", "stars"],
  "baby-shower": ["mobile", "clouds", "stars", "balloon", "rattle", "blanket"],
  engagement: ["rings", "hearts", "florals", "sparkle", "arch", "candles"],
  housewarming: ["home", "keys", "plant", "diya", "rangoli", "door"],
  corporate: ["skyline", "handshake", "stage", "badge", "chart", "lights"],
  festival: ["diya", "rangoli", "lanterns", "moon", "sparklers", "mandala"],
  party: ["disco", "neon", "confetti", "speakers", "balloons", "stars"],
  ceremony: ["mandap", "diya", "flowers", "kalash", "rangoli", "arch"],
};

/**
 * Returns up to 6 gallery entries for the invite website.
 */
export function getImages(category: string, labels: string[] = []): GalleryImage[] {
  const scenes = CATEGORY_SCENES[category] ?? CATEGORY_SCENES.wedding!;
  return scenes.slice(0, 6).map((scene, i) => ({
    src: `/images/${category}/${FILE_NAMES[i]}`,
    alt: labels[i] || `${category} ${scene}`,
    kind: "file" as const,
  }));
}

export function getCoverImage(category: string): string {
  return `/images/${category}/cover.jpg`;
}

/** Photo / couple moment for invite “A moment” section */
export function getMomentImage(category: string): string | null {
  const known: Record<string, string> = {
    wedding: "/images/wedding/couple-meadow.jpg",
    birthday: "/images/birthday/couple.jpg",
    anniversary: "/images/anniversary/couple.jpg",
    engagement: "/images/engagement/couple.jpg",
    "baby-shower": "/images/baby-shower/couple.jpg",
    festival: "/images/festival/cover.jpg",
    party: "/images/party/cover.jpg",
    corporate: "/images/corporate/cover.jpg",
    housewarming: "/images/housewarming/gallery-1.jpg",
    ceremony: "/images/ceremony/gallery-1.jpg",
  };
  return known[category] ?? getCoverImage(category);
}
