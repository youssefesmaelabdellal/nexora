import { setRequestLocale } from 'next-intl/server';
import { MOCK_PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { CategoryPageClient } from '@/components/category/CategoryPageClient';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  // Filter products by category (mock: all products shown for any category)
  const products = MOCK_PRODUCTS;

  return <CategoryPageClient slug={slug} labelKey={category.labelKey} products={products} />;
}
