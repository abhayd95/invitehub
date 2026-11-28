import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import TrendingPageClient from "@/components/TrendingPageClient";

export const metadata: Metadata = {
  title: "Trending Designs",
  description: `Most loved digital invitation designs on ${SITE_CONFIG.name}.`,
  openGraph: {
    title: `Trending Designs | ${SITE_CONFIG.name}`,
    description: "Browse the most popular invitation designs this season.",
  },
};

export default function TrendingPage() {
  return <TrendingPageClient />;
}
