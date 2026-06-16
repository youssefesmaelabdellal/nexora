'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, ArrowLeft } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { HeroSkeleton } from './HeroSkeleton';
import { Link } from '@/lib/routing';

const HeroCanvas = dynamic(() => import('./HeroCanvas').then((m) => m.HeroCanvas), {
  ssr: false,
  loading: () => <HeroSkeleton />,
});

export function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      <Suspense fallback={<HeroSkeleton />}>
        <HeroCanvas />
      </Suspense>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-display-lg font-medium text-text-1 md:text-display-xl"
        >
          {t('headline')}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-6 max-w-xl text-body-lg text-text-2"
        >
          {t('subheadline')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/category/electronics">
            <Button size="lg">
              {t('cta_primary')}
              <Arrow size={18} />
            </Button>
          </Link>
          <Link href="/category/electronics">
            <Button variant="ghost" size="lg">
              {t('cta_secondary')}
            </Button>
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 opacity-50"
      >
        <ChevronDown size={28} className="text-text-2" />
      </motion.div>
    </section>
  );
}
