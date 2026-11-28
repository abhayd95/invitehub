import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllDesignIds,
  getDesignById,
  getSimilarDesigns,
} from "@/data/designs";
import { getCategoryBySlug } from "@/data/categories";
import { SITE_CONFIG } from "@/lib/config";
import DesignDetailClient from "@/components/DesignDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllDesignIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const design = getDesignById(id);
  if (!design) return { title: "Design" };
  return {
    title: design.title,
    description: `${design.title} — ${design.style} ${design.category} invitation design on ${SITE_CONFIG.name}.`,
    openGraph: {
      title: `${design.title} | ${SITE_CONFIG.name}`,
      description: `Beautiful ${design.style} invitation for ${design.category.replace("-", " ")}.`,
    },
  };
}

export default async function DesignDetailPage({ params }: PageProps) {
  const { id } = await params;
  const design = getDesignById(id);
  if (!design) notFound();

  const category = getCategoryBySlug(design.category);
  const similar = getSimilarDesigns(design, 4);

  return (
    <DesignDetailClient
      design={design}
      categoryName={category?.name ?? design.category}
      categorySlug={design.category}
      similar={similar}
    />
  );
}
