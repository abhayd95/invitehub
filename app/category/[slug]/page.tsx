import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CATEGORIES, getCategoryBySlug, getAllCategorySlugs } from "@/data/categories";
import { getDesignsByCategory } from "@/data/designs";
import { SITE_CONFIG } from "@/lib/config";
import CategoryDesigns from "@/components/CategoryDesigns";
import CategoryHero from "@/components/CategoryHero";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category" };
  return {
    title: category.name,
    description: category.description,
    openGraph: {
      title: `${category.name} Invitations | ${SITE_CONFIG.name}`,
      description: category.description,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const designs = getDesignsByCategory(slug);

  return (
    <>
      <CategoryHero category={category} count={designs.length} />
      <CategoryDesigns designs={designs} />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="font-heading mb-4 text-xl text-[var(--accent)]">More categories</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.slug !== slug).map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="surface-card rounded-full px-4 py-2 text-sm capitalize transition-colors hover:border-gold"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
