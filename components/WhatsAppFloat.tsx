"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { usePreview } from "@/context/PreviewContext";
import { getDesignById } from "@/data/designs";
import {
  designEnquiryMessage,
  generalEnquiryMessage,
} from "@/lib/whatsapp";

/** Floating WhatsApp chat button — context-aware message. */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const { locale, t } = useLanguage();
  const { isOpen, design: previewDesign } = usePreview();

  const message = useMemo(() => {
    if (isOpen && previewDesign) {
      return designEnquiryMessage(locale, previewDesign);
    }

    const designMatch = pathname?.match(/^\/(?:design|preview)\/([^/]+)/);
    if (designMatch?.[1]) {
      const design = getDesignById(designMatch[1]);
      if (design) return designEnquiryMessage(locale, design);
    }

    // Pricing + everywhere else → general enquiry
    return generalEnquiryMessage(locale);
  }, [pathname, locale, isOpen, previewDesign]);

  return (
    <WhatsAppButton
      message={message}
      toBusiness
      variant="float"
      ariaLabel={t("common.whatsapp")}
    />
  );
}
