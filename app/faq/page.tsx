import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about InviteHub.",
};

export default function FaqPage() {
  return <ComingSoon title="FAQ" />;
}
