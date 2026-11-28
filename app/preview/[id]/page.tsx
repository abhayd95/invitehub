import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAllDesignIds, getDesignById } from "@/data/designs";
import { SITE_CONFIG } from "@/lib/config";
import PreviewPageClient from "@/components/PreviewPageClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllDesignIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const design = getDesignById(id);
  if (!design) return { title: "Preview" };
  return {
    title: `Preview — ${design.title}`,
    description: `Full invitation website preview for ${design.title} on ${SITE_CONFIG.name}.`,
  };
}

export default async function PreviewPage({ params }: PageProps) {
  const { id } = await params;
  const design = getDesignById(id);
  if (!design) notFound();

  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh items-center justify-center bg-maroon-deep text-gold-light">
          Loading preview…
        </div>
      }
    >
      <PreviewPageClient design={design} />
    </Suspense>
  );
}
