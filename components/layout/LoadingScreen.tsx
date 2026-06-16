'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useUIStore } from '@/store/ui';

const LOADING_KEY = 'nexora-loading-seen';
const MAX_DURATION = 2500;

export function LoadingScreen() {
  const t = useTranslations('loading');
  const { loadingComplete, setLoadingComplete } = useUIStore();
  const [visible, setVisible] = useState(true);
  const [showSkip, setShowSkip] = useState(false);
  const [progress, setProgress] = useState(0);

  const complete = useCallback(() => {
    setVisible(false);
    setTimeout(() => setLoadingComplete(true), 600);
    if (typeof window !== 'undefined') {
      localStorage.setItem(LOADING_KEY, 'true');
    }
  }, [setLoadingComplete]);

  useEffect(() => {
    const seen = localStorage.getItem(LOADING_KEY);
    if (seen) {
      setLoadingComplete(true);
      setVisible(false);
      return;
    }

    const start = Date.now();
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min((elapsed / MAX_DURATION) * 100, 100));
    }, 16);

    const skipTimer = setTimeout(() => setShowSkip(true), 800);
    const completeTimer = setTimeout(complete, MAX_DURATION);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(skipTimer);
      clearTimeout(completeTimer);
    };
  }, [complete, setLoadingComplete]);

  if (loadingComplete && !visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          layoutId="loading-screen"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.h1
            initial={{ opacity: 0, letterSpacing: '0.4em' }}
            animate={{ opacity: 1, letterSpacing: '0.05em' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="text-display-lg font-medium text-text-1 md:text-display-xl"
          >
            NEXORA
          </motion.h1>

          <div className="absolute bottom-[40%] h-px w-48 overflow-hidden bg-white/10 md:w-64">
            <motion.div
              className="h-full bg-primary"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          <AnimatePresence>
            {showSkip && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={complete}
                className="absolute bottom-12 text-caption text-text-3 transition-colors hover:text-text-2"
              >
                {t('skip')}
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
