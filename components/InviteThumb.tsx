"use client";

import { useEffect, useRef, useState } from "react";
import type { Design } from "@/data/designs";
import InvitePreview from "@/components/InvitePreview";

/**
 * Invite thumbnail — mounts preview only when near the viewport.
 * Fills parent width; keeps a stable 4:5 phone screen.
 */
interface InviteThumbProps {
  design: Design;
  className?: string;
  /** Always mount preview (skip IO) */
  eager?: boolean;
}

export default function InviteThumb({
  design,
  className = "",
  eager = false,
}: InviteThumbProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Always start false so SSR + first client paint match (avoids hydration mismatch).
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (eager) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "120px", threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [eager, design.id]);

  const show = visible;

  return (
    <div
      ref={ref}
      className={`relative aspect-[4/5] w-full overflow-hidden bg-[var(--card)] ${className}`}
    >
      {show ? (
        <InvitePreview
          design={design}
          size="sm"
          dense
          className="!absolute !inset-0 !h-full !w-full !min-h-0 !rounded-none"
        />
      ) : (
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            background: `linear-gradient(160deg, ${design.theme.gradientFrom}, ${design.theme.gradientVia ?? design.theme.gradientFrom}, ${design.theme.gradientTo})`,
          }}
          aria-hidden
        />
      )}
    </div>
  );
}
