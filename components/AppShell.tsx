"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppFloat from "@/components/WhatsAppFloat";

/**
 * Hides site chrome on full-screen invite preview routes.
 * Navbar is fixed; home is full-bleed, other pages get top offset.
 */
export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPreview = pathname.startsWith("/preview");
  const isFreePreview = pathname.startsWith("/create-preview");
  const isHome = pathname === "/";

  if (isPreview) {
    return <main className="min-h-svh">{children}</main>;
  }

  if (isFreePreview) {
    // Focused form — no chrome/floats so sticky Preview/Next isn't blocked.
    return <main className="min-h-svh bg-[#f9f3e7]">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main
        className={`flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0 ${
          isHome
            ? ""
            : "pt-[calc(4rem+env(safe-area-inset-top))] md:pt-[calc(4.25rem+env(safe-area-inset-top))]"
        }`}
      >
        {children}
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppFloat />
    </>
  );
}
