import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE_CONFIG.name}. Questions about digital invitations, custom designs, and orders.`,
  openGraph: {
    title: `Contact | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.tagline,
  },
};

export default function ContactPage() {
  return <ContactForm />;
}
