import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Beautiful Digital Invitations`,
  description: SITE_CONFIG.tagline,
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.tagline,
  },
};

export default function Page() {
  return <HomePage />;
}
