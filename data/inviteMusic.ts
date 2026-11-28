/**
 * Per-category default background music paths.
 * Files live under /public/audio/ — missing files fall back to Web Audio pad.
 */

export const CATEGORY_MUSIC: Record<string, string> = {
  wedding: "/audio/wedding-soft.mp3",
  birthday: "/audio/birthday-upbeat.mp3",
  festival: "/audio/festival-diya.mp3",
  party: "/audio/party-groove.mp3",
  "baby-shower": "/audio/babyshower-lullaby.mp3",
  corporate: "/audio/corporate-ambient.mp3",
  ceremony: "/audio/ceremony-sacred.mp3",
  anniversary: "/audio/anniversary-romantic.mp3",
  engagement: "/audio/engagement-soft.mp3",
  housewarming: "/audio/housewarming-warm.mp3",
};

export function getCategoryMusic(category: string): string | undefined {
  return CATEGORY_MUSIC[category];
}
