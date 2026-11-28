import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Customize",
  description: "Customize your invitation design.",
};

export default function CustomizePage() {
  return <ComingSoon title="Customize Design" />;
}
