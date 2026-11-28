import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import HowItWorksClient from "@/components/HowItWorksClient";

export const metadata: Metadata = {
  title: "How It Works",
  description: `How InviteHub works — browse, pick, and request your digital invitation. ${SITE_CONFIG.tagline}`,
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
