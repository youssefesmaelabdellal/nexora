'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductCard } from '@/components/product/ProductCard';
import { TRENDING_PRODUCTS } from '@/lib/mock-data';
import { Link } from '@/lib/routing';

export function TrendingSection() {
  const t = useTranslations('trending');
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = cardsRef.current?.children;
    if (!cards || cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-heading-1 text-text-1">{t('title')}</h2>
          <Link
            href="/category/electronics"
            className="text-body text-primary transition-colors hover:text-primary-dim"
          >
            {t('viewAll')} →
          </Link>
        </div>
        <div
          ref={cardsRef}
          className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
        >
          {TRENDING_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              className="w-full shrink"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
