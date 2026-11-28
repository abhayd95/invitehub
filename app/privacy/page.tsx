import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import LegalPageClient from "@/components/LegalPageClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_CONFIG.name} — how we collect and use your information.`,
};

export default function PrivacyPage() {
  return <LegalPageClient kind="privacy" />;
}
