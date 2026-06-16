import { setRequestLocale } from 'next-intl/server';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { ProductDetailClient } from '@/components/product/ProductDetailClient';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return MOCK_PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const product = MOCK_PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  const related = MOCK_PRODUCTS.filter((p) => p.id !== id).slice(0, 4);

  return <ProductDetailClient product={product} related={related} />;
}
