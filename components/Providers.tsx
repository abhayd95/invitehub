"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { PreviewProvider } from "@/context/PreviewContext";
import PreviewModal from "@/components/PreviewModal";
import SplashLoader from "@/components/SplashLoader";
import SparkleTrail from "@/components/SparkleTrail";
import RouteProgress from "@/components/RouteProgress";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";

/** Client-side providers + global overlays. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PreviewProvider>
          <SplashLoader />
          <SparkleTrail />
          <RouteProgress />
          <ScrollProgress />
          {children}
          <PreviewModal />
          <ScrollToTop />
        </PreviewProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
