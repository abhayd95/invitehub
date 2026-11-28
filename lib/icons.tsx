"use client";

import {
  Cake,
  Gem,
  Heart,
  Baby,
  Diamond,
  Home,
  Briefcase,
  Flame,
  PartyPopper,
  HandHeart,
  Sparkles,
  Star,
  Music,
  Gift,
  Flower2,
  Crown,
  Building2,
  Moon,
  Sun,
  Leaf,
  type LucideIcon,
} from "lucide-react";

/** Category icon keys — never use emoji for icons (avoids tofu boxes). */
export type CategoryIconKey =
  | "birthday"
  | "wedding"
  | "anniversary"
  | "baby-shower"
  | "engagement"
  | "housewarming"
  | "corporate"
  | "festival"
  | "party"
  | "ceremony";

export const CATEGORY_ICONS: Record<CategoryIconKey, LucideIcon> = {
  birthday: Cake,
  wedding: Gem,
  anniversary: Heart,
  "baby-shower": Baby,
  engagement: Diamond,
  housewarming: Home,
  corporate: Briefcase,
  festival: Flame,
  party: PartyPopper,
  ceremony: HandHeart,
};

/** Decorative icons used inside invite previews */
export const PREVIEW_ICONS: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  star: Star,
  music: Music,
  gift: Gift,
  flower: Flower2,
  crown: Crown,
  building: Building2,
  moon: Moon,
  sun: Sun,
  leaf: Leaf,
  cake: Cake,
  gem: Gem,
  heart: Heart,
  baby: Baby,
  diamond: Diamond,
  home: Home,
  briefcase: Briefcase,
  flame: Flame,
  party: PartyPopper,
  ceremony: HandHeart,
};

export function CategoryIcon({
  name,
  className = "w-6 h-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[name as CategoryIconKey] ?? Sparkles;
  return <Icon className={className} aria-hidden strokeWidth={1.75} />;
}

export function PreviewIcon({
  name,
  className = "w-6 h-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = PREVIEW_ICONS[name] ?? Sparkles;
  return <Icon className={className} aria-hidden strokeWidth={1.5} />;
}
