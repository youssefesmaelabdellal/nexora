'use client';

import { motion } from 'framer-motion';
import {
  Laptop,
  Shirt,
  Sofa,
  Sparkles,
  Dumbbell,
  Puzzle,
  BookOpen,
  Car,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/routing';
import { CATEGORIES } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const ICON_MAP = {
  laptop: Laptop,
  shirt: Shirt,
  sofa: Sofa,
  sparkles: Sparkles,
  dumbbell: Dumbbell,
  puzzle: Puzzle,
  book: BookOpen,
  car: Car,
};

export function CategoriesStrip() {
  const t = useTranslations('categories');

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 className="mb-8 text-heading-1 text-text-1">{t('title')}</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x-mandatory hide-scrollbar">
          {CATEGORIES.map(({ slug, icon, labelKey }) => {
            const Icon = ICON_MAP[icon];
            return (
              <Link key={slug} href={`/category/${slug}`} className="snap-start">
                <motion.div
                  whileHover={{ y: -4 }}
                  className={cn(
                    'flex h-[140px] w-[120px] shrink-0 flex-col items-center justify-center gap-3 glass',
                    'transition-shadow hover:shadow-[0_0_0_1px_var(--nexora-border-glow)]'
                  )}
                >
                  <Icon size={40} className="text-primary" strokeWidth={1.5} />
                  <span className="px-2 text-center text-caption text-text-2">
                    {t(labelKey)}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
