"use client";

import type { Design } from "@/data/designs";
import ProgressiveDesignGrid from "@/components/ProgressiveDesignGrid";

export default function CategoryDesigns({ designs }: { designs: Design[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <ProgressiveDesignGrid
        designs={designs}
        resetKey={designs.map((d) => d.id).join(",")}
      />
    </section>
  );
}
