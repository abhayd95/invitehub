import type { Metadata } from "next";
import FreePreviewPageClient from "@/components/FreePreviewPageClient";

export const metadata: Metadata = {
  title: "Create your free preview",
  description: "See your invitation with your names first. Pay only if you love it.",
};

export default function CreatePreviewPage() {
  return <FreePreviewPageClient />;
}
