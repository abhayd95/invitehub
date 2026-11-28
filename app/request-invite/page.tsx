import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Request Invite",
  description: "Request a custom digital invitation from InviteHub.",
};

export default function RequestInvitePage() {
  return <ComingSoon title="Request Invite" />;
}
