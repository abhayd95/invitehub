/**
 * Template / category asset resolver.
 * Only returns URLs for files we know exist (or conventional cover/gallery paths).
 * Never returns phantom /templates/… paths that 404 in the browser.
 */

export type TemplateAssetName =
  | "envelope"
  | "envelope-open"
  | "seal"
  | "arch"
  | "curtains"
  | "florals"
  | "corners"
  | "venue"
  | "dresscode"
  | "torn-paper"
  | "couple"
  | "cover"
  | `gallery-${1 | 2 | 3 | 4 | 5 | 6}`;

/** Known-on-disk assets (relative to /public) */
const MANIFEST: Record<string, Partial<Record<TemplateAssetName, string>>> = {
  _shared: {
    seal: "/images/_shared/wax-seal-blank.jpg",
    florals: "/images/_shared/floral-frame.jpg",
    corners: "/images/_shared/floral-corners.jpg",
    "torn-paper": "/images/_shared/torn-paper.jpg",
  },
  wedding: {
    envelope: "/images/wedding/envelope-closed.jpg",
    "envelope-open": "/images/wedding/envelope-open.jpg",
    arch: "/images/wedding/curtain-arch.jpg",
    venue: "/images/wedding/venue-banquet.jpg",
    dresscode: "/images/wedding/dress-code.jpg",
    couple: "/images/wedding/couple-meadow.jpg",
    cover: "/images/wedding/couple-meadow.jpg",
    "gallery-1": "/images/wedding/gallery-1.jpg",
    "gallery-2": "/images/wedding/gallery-2.jpg",
    "gallery-3": "/images/wedding/gallery-3.jpg",
    "gallery-4": "/images/wedding/gallery-4.jpg",
    "gallery-5": "/images/wedding/gallery-5.jpg",
    "gallery-6": "/images/wedding/gallery-6.jpg",
  },
  birthday: {
    cover: "/images/birthday/cover.jpg",
    couple: "/images/birthday/couple.jpg",
    "gallery-1": "/images/birthday/gallery-1.jpg",
    "gallery-2": "/images/birthday/gallery-2.jpg",
    "gallery-3": "/images/birthday/gallery-3.jpg",
    "gallery-4": "/images/birthday/gallery-4.jpg",
    "gallery-5": "/images/birthday/gallery-5.jpg",
    "gallery-6": "/images/birthday/gallery-6.jpg",
  },
  festival: {
    cover: "/images/festival/cover.jpg",
    couple: "/images/festival/cover.jpg",
  },
  "baby-shower": {
    cover: "/images/baby-shower/cover.jpg",
    couple: "/images/baby-shower/couple.jpg",
  },
  corporate: {
    cover: "/images/corporate/cover.jpg",
    couple: "/images/corporate/cover.jpg",
  },
  party: {
    cover: "/images/party/cover.jpg",
    couple: "/images/party/cover.jpg",
  },
  anniversary: {
    couple: "/images/anniversary/couple.jpg",
    cover: "/images/anniversary/couple.jpg",
  },
  engagement: {
    couple: "/images/engagement/couple.jpg",
    cover: "/images/engagement/couple.jpg",
  },
};

/**
 * Resolve a public URL for a template asset, or null if unknown.
 */
export function getTemplateAsset(
  templateId: string,
  assetName: TemplateAssetName
): string | null {
  const tmplHit = MANIFEST[templateId]?.[assetName];
  if (tmplHit) return tmplHit;

  const shared = MANIFEST._shared?.[assetName];
  if (shared) return shared;

  // Couple → cover fallback
  if (assetName === "couple") {
    return MANIFEST[templateId]?.cover ?? `/images/${templateId}/cover.jpg`;
  }

  if (assetName.startsWith("gallery-") || assetName === "cover") {
    const ext = assetName === "cover" ? "cover.jpg" : `${assetName}.jpg`;
    return `/images/${templateId}/${ext}`;
  }

  // Missing decorative asset → null (UI uses SVG / hides)
  return null;
}

export function getTemplateAssetFallback(
  templateId: string,
  names: TemplateAssetName[]
): string | null {
  for (const n of names) {
    const u = getTemplateAsset(templateId, n);
    if (u) return u;
  }
  return null;
}

export function listManifestAssets(): typeof MANIFEST {
  return MANIFEST;
}
