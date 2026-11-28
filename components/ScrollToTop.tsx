"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePreview } from "@/context/PreviewContext";

/** Sits directly above the WhatsApp float on the same right column. */
export default function ScrollToTop() {
  const pathname = usePathname();
  const { isOpen: previewOpen } = usePreview();
  const [show, setShow] = useState(false);
  const hide = previewOpen || pathname.startsWith("/preview");

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 480);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && !hide && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed right-3 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--card)] shadow-lg bottom-[calc(8.25rem+env(safe-area-inset-bottom))] sm:right-4 md:bottom-[5.5rem] md:right-6"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
