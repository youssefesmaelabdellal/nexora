'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import type { Product } from '@/types/product';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';

const SORT_OPTIONS = ['featured', 'price_asc', 'price_desc', 'rating'] as const;
type SortOption = typeof SORT_OPTIONS[number];

interface CategoryPageClientProps {
  slug: string;
  labelKey: string;
  products: Product[];
}

function sortProducts(products: Product[], sort: SortOption): Product[] {
  const copy = [...products];
  switch (sort) {
    case 'price_asc':  return copy.sort((a, b) => a.price - b.price);
    case 'price_desc': return copy.sort((a, b) => b.price - a.price);
    case 'rating':     return copy.sort((a, b) => b.rating - a.rating);
    default:           return copy;
  }
}

export function CategoryPageClient({ slug, labelKey, products }: CategoryPageClientProps) {
  const t = useTranslations('categories');
  const tp = useTranslations('product');
  const [sort, setSort] = useState<SortOption>('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(5000);

  const label = t(labelKey as Parameters<typeof t>[0]);

  const filtered = sortProducts(
    products.filter((p) => {
      if (inStockOnly && !p.inStock) return false;
      if (p.price > maxPrice) return false;
      return true;
    }),
    sort
  );

  const sortLabels: Record<SortOption, string> = {
    featured: 'Featured',
    price_asc: 'Price: Low → High',
    price_desc: 'Price: High → Low',
    rating: 'Top Rated',
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-heading-1 capitalize text-text-1">{label}</h1>
          <p className="mt-1 text-caption text-text-3">
            {filtered.length} products
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="appearance-none rounded-xl border border-border bg-surface px-4 py-2.5 pe-8 text-caption text-text-1 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {sortLabels[opt]}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute end-2 top-1/2 -translate-y-1/2 text-text-3" />
          </div>

          {/* Filter toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFilters((v) => !v)}
            className="gap-2"
          >
            <SlidersHorizontal size={16} />
            Filters
          </Button>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-8 rounded-2xl border border-border bg-surface p-6"
        >
          <div className="flex flex-wrap gap-8">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 rounded accent-primary"
              />
              <span className="text-body text-text-2">{tp('in_stock')} only</span>
            </label>

            <div className="flex flex-col gap-2">
              <span className="text-caption text-text-3">Max price: {maxPrice} EGP</span>
              <input
                type="range"
                min={200}
                max={5000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-40 accent-primary"
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center text-text-3">No products match your filters.</div>
      ) : (
        <motion.div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
        >
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show:  { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard product={product} className="w-full" />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
