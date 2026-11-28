/**
 * Opening scenes, gallery layouts, and lightbox effects —
 * assigned to the 10 category “signature” templates (1:1 openings).
 */

export type OpeningType =
  | "envelope-seal"
  | "curtain-arch"
  | "double-door"
  | "scroll"
  | "gift-box"
  | "balloon-pop"
  | "lantern-release"
  | "book-open"
  | "ticket-tear"
  | "diya-light";

export type GalleryLayout =
  | "masonry"
  | "polaroid-scatter"
  | "arch-mask"
  | "filmstrip"
  | "collage"
  | "circular";

export type LightboxEffect = "zoom-from-thumbnail" | "flip-card" | "curtain-reveal" | "fade-blur";

/** One unique opening per signature (category) template */
export const SIGNATURE_OPENINGS: Record<string, OpeningType> = {
  wedding: "envelope-seal",
  engagement: "curtain-arch",
  corporate: "double-door",
  ceremony: "scroll",
  housewarming: "gift-box",
  birthday: "balloon-pop",
  "baby-shower": "lantern-release",
  anniversary: "book-open",
  party: "ticket-tear",
  festival: "diya-light",
};

/** Gallery layout rotation for signatures */
export const SIGNATURE_GALLERY: Record<string, GalleryLayout> = {
  wedding: "arch-mask",
  engagement: "polaroid-scatter",
  anniversary: "circular",
  "baby-shower": "collage",
  birthday: "masonry",
  festival: "filmstrip",
  party: "polaroid-scatter",
  corporate: "filmstrip",
  ceremony: "arch-mask",
  housewarming: "collage",
};

/** Lightbox effect rotation */
export const SIGNATURE_LIGHTBOX: Record<string, LightboxEffect> = {
  wedding: "curtain-reveal",
  engagement: "zoom-from-thumbnail",
  anniversary: "fade-blur",
  "baby-shower": "fade-blur",
  birthday: "flip-card",
  festival: "curtain-reveal",
  party: "flip-card",
  corporate: "zoom-from-thumbnail",
  ceremony: "fade-blur",
  housewarming: "zoom-from-thumbnail",
};

const OPENING_POOL: OpeningType[] = [
  "envelope-seal",
  "curtain-arch",
  "double-door",
  "scroll",
  "gift-box",
  "balloon-pop",
  "lantern-release",
  "book-open",
  "ticket-tear",
  "diya-light",
];

const LAYOUT_POOL: GalleryLayout[] = [
  "masonry",
  "polaroid-scatter",
  "arch-mask",
  "filmstrip",
  "collage",
  "circular",
];

const LIGHTBOX_POOL: LightboxEffect[] = [
  "zoom-from-thumbnail",
  "flip-card",
  "curtain-reveal",
  "fade-blur",
];

/** Stable hash for rotating non-signature designs */
function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}

export function getOpeningType(category: string, designId?: string): OpeningType {
  if (SIGNATURE_OPENINGS[category]) return SIGNATURE_OPENINGS[category]!;
  const pool = categorySuitableOpenings(category);
  const i = hashId(designId || category) % pool.length;
  return pool[i]!;
}

export function getGalleryLayout(category: string, designId?: string): GalleryLayout {
  if (SIGNATURE_GALLERY[category]) return SIGNATURE_GALLERY[category]!;
  return LAYOUT_POOL[hashId(designId || category) % LAYOUT_POOL.length]!;
}

export function getLightboxEffect(category: string, designId?: string): LightboxEffect {
  if (SIGNATURE_LIGHTBOX[category]) return SIGNATURE_LIGHTBOX[category]!;
  return LIGHTBOX_POOL[hashId((designId || category) + "lb") % LIGHTBOX_POOL.length]!;
}

/** Category-suited openings for non-signature rotation */
function categorySuitableOpenings(category: string): OpeningType[] {
  switch (category) {
    case "wedding":
    case "engagement":
      return ["envelope-seal", "curtain-arch", "book-open", "lantern-release"];
    case "festival":
      return ["diya-light", "lantern-release", "scroll", "curtain-arch"];
    case "birthday":
    case "party":
      return ["balloon-pop", "gift-box", "ticket-tear", "curtain-arch"];
    case "corporate":
      return ["ticket-tear", "double-door", "book-open"];
    case "baby-shower":
      return ["lantern-release", "gift-box", "balloon-pop", "scroll"];
    case "housewarming":
      return ["gift-box", "double-door", "scroll"];
    case "ceremony":
      return ["scroll", "diya-light", "lantern-release", "envelope-seal"];
    case "anniversary":
      return ["book-open", "envelope-seal", "curtain-arch"];
    default:
      return OPENING_POOL;
  }
}

/** Categories that show Dress Code section */
export const DRESS_CODE_CATEGORIES = new Set([
  "wedding",
  "engagement",
  "anniversary",
  "corporate",
  "party",
  "ceremony",
]);
