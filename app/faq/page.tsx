import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import FaqPageClient from "@/components/FaqPageClient";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about ${SITE_CONFIG.name} digital invitations, pricing, and delivery.`,
};

export default function FaqPage() {
  return <FaqPageClient />;
}
