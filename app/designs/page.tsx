import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import DesignsPageClient from "@/components/DesignsPageClient";

export const metadata: Metadata = {
  title: "All Designs",
  description: `Browse all digital invitation designs on ${SITE_CONFIG.name}. Filter by category, style, color, and more.`,
  openGraph: {
    title: `All Designs | ${SITE_CONFIG.name}`,
    description: "Browse invitation card designs for every celebration.",
  },
};

export default function DesignsPage() {
  return <DesignsPageClient />;
}
