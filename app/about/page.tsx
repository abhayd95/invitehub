import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  openGraph: {
    title: `About Us | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.tagline,
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
