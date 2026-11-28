import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import LegalPageClient from "@/components/LegalPageClient";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ordering digital invitations from ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return <LegalPageClient kind="terms" />;
}
