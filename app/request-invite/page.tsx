import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import RequestInvitePageClient from "@/components/RequestInvitePageClient";

export const metadata: Metadata = {
  title: "Request Invite",
  description: `Request a custom digital invitation from ${SITE_CONFIG.name}. Share your event details on WhatsApp.`,
};

export default function RequestInvitePage() {
  return <RequestInvitePageClient />;
}
