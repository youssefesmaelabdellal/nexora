'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { ProductCard } from '@/components/product/ProductCard';
import { FLASH_SALE_PRODUCTS } from '@/lib/mock-data';
import { useInterval } from '@/hooks/useInterval';

function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

export function FlashSaleSection() {
  const t = useTranslations('flashSale');
  const [remaining, setRemaining] = useState(24 * 60 * 60 * 1000);

  useEffect(() => {
    setRemaining(24 * 60 * 60 * 1000);
  }, []);

  useInterval(() => {
    setRemaining((prev) => (prev <= 1000 ? 24 * 60 * 60 * 1000 : prev - 1000));
  }, 1000);

  return (
    <section className="relative py-16 md:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          background:
            'linear-gradient(135deg, var(--nexora-primary) 0%, var(--nexora-accent) 100%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-heading-1 text-text-1">⚡ {t('title')}</h2>
          <div className="flex items-center gap-2">
            <span className="text-body text-text-2">{t('endsIn')}</span>
            <span className="rounded-lg bg-surface-2 px-4 py-2 font-mono text-heading-3 text-gold tabular-nums">
              {formatTime(remaining)}
            </span>
          </div>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x-mandatory hide-scrollbar">
          {FLASH_SALE_PRODUCTS.map((product) => (
            <div key={product.id} className="snap-start">
              <ProductCard product={product} showSaleBadge />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
