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
  const isHome = pathname === "/";

  if (isPreview) {
    return <main className="min-h-svh">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className={`flex-1 pb-20 md:pb-0 ${isHome ? "" : "pt-16 md:pt-[4.25rem]"}`}>
        {children}
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppFloat />
    </>
  );
}
