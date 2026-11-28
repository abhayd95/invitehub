"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { Design } from "@/data/designs";
import DesignCard from "@/components/DesignCard";
import { useLanguage } from "@/context/LanguageContext";

/** First paint only — more cards via explicit button */
const INITIAL = 8;
const BATCH = 8;

interface ProgressiveDesignGridProps {
  designs: Design[];
  /** Remount via key={resetKey} from parent when filters change */
  resetKey: string;
  className?: string;
}

/**
 * Responsive design grid — does not load all cards upfront.
 * User clicks “Load more designs” for the next batch.
 */
export default function ProgressiveDesignGrid({
  designs,
  className = "",
}: ProgressiveDesignGridProps) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(INITIAL);

  const shown = designs.slice(0, visible);
  const hasMore = visible < designs.length;

  if (designs.length === 0) {
    return <p className="py-16 text-center text-[var(--muted)]">{t("designs.noResults")}</p>;
  }

  return (
    <div className="w-full min-w-0">
      <div
        className={`grid w-full grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 ${className}`}
      >
        {shown.map((d, i) => (
          <DesignCard
            key={d.id}
            design={d}
            list={designs}
            index={i}
            animateIn={!reduce && i >= Math.max(0, visible - BATCH)}
          />
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 flex flex-col items-center gap-2 pb-6">
          <p className="text-xs text-[var(--muted)]">
            {shown.length} / {designs.length}
          </p>
          <button
            type="button"
            onClick={() => setVisible((v) => Math.min(v + BATCH, designs.length))}
            className="btn-maroon rounded-full px-8 py-3.5 text-sm font-semibold shadow-md"
          >
            {t("sections.loadMoreDesigns")}
          </button>
        </div>
      )}
    </div>
  );
}
