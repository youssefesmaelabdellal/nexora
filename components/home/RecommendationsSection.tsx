'use client';

import { useTranslations } from 'next-intl';
import { ProductCard } from '@/components/product/ProductCard';
import { RECOMMENDED_PRODUCTS } from '@/lib/mock-data';

export function RecommendationsSection() {
  const t = useTranslations('recommendations');

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 className="mb-8 text-heading-1 text-text-1">{t('title')}</h2>
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x-mandatory hide-scrollbar">
          {RECOMMENDED_PRODUCTS.map((product) => (
            <div key={product.id} className="snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
