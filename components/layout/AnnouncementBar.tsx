'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/lib/routing';

const MESSAGES = ['shipping', 'arrivals', 'sale'] as const;

export function AnnouncementBar() {
  const t = useTranslations('announcement');
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const switchLocale = () => {
    const newLocale = locale === 'ar' ? 'en' : 'ar';
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="sticky top-0 z-[60] flex h-10 items-center justify-between glass border-x-0 border-t-0 rounded-none px-4 md:px-8">
      <div className="relative flex-1 overflow-hidden text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-caption text-text-2"
          >
            {t(MESSAGES[index])}
          </motion.p>
        </AnimatePresence>
      </div>
      <button
        onClick={switchLocale}
        className="ms-4 shrink-0 rounded-md border border-border px-2 py-0.5 text-caption font-medium text-text-1 transition-colors hover:border-primary/50 hover:text-primary"
        aria-label="Switch language"
      >
        {locale === 'ar' ? 'EN' : 'AR'}
      </button>
    </div>
  );
}
