import type { Metadata } from "next";
import CustomizeRedirect from "@/components/CustomizeRedirect";

export const metadata: Metadata = {
  title: "Customize",
  description: "Customize your invitation design.",
};

/** Static-export safe: client redirect preserves ?design=&type= query. */
export default function CustomizePage() {
  return <CustomizeRedirect />;
}
