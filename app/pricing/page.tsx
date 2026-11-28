import type { Metadata } from "next";
import { SITE_CONFIG, formatPrice, getStartingPrice } from "@/lib/config";
import PricingPageClient from "@/components/PricingPageClient";

const webFrom = formatPrice(getStartingPrice("website"));
const videoFrom = formatPrice(getStartingPrice("video"));

export const metadata: Metadata = {
  title: "Pricing",
  description: `Website invites from ${webFrom} · Video invites from ${videoFrom}. ${SITE_CONFIG.tagline}`,
  openGraph: {
    title: `Pricing | ${SITE_CONFIG.name}`,
    description: `Website invites from ${webFrom} · Video invites from ${videoFrom}.`,
  },
};

export default function PricingPage() {
  return <PricingPageClient />;
}
