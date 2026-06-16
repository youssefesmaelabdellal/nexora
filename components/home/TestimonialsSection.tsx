'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { StarRating } from '@/components/ui/StarRating';
import { TESTIMONIALS } from '@/lib/mock-data';
import { getLocalizedName } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function TestimonialsSection() {
  const t = useTranslations('testimonials');
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 className="mb-12 text-center text-heading-1 text-text-1">{t('title')}</h2>

        <div
          className="hidden md:grid md:grid-cols-3 md:gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.id} item={item} locale={locale} />
          ))}
        </div>

        <div
          className="md:hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <TestimonialCard item={TESTIMONIALS[active]} locale={locale} />
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  'h-2 rounded-full transition-all',
                  i === active ? 'w-6 bg-primary' : 'w-2 bg-text-3'
                )}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  item,
  locale,
}: {
  item: (typeof TESTIMONIALS)[0];
  locale: string;
}) {
  return (
    <div className="glass glass-glow p-6">
      <div className="mb-4 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-body font-medium text-primary">
          {item.initials}
        </div>
        <div>
          <p className="text-body font-medium text-text-1">
            {getLocalizedName(item.name, locale)}
          </p>
          <p className="text-caption text-text-3">
            {getLocalizedName(item.location, locale)}
          </p>
        </div>
      </div>
      <StarRating rating={item.rating} className="mb-4" />
      <p className="text-body text-text-2 leading-relaxed">
        &ldquo;{locale === 'ar' ? item.quote.ar : item.quote.en}&rdquo;
      </p>
    </div>
  );
}
