'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
} from 'lucide-react';
import { Link, usePathname } from '@/lib/routing';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import { useUIStore } from '@/store/ui';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/', key: 'home' },
  { href: '/category/electronics', key: 'shop' },
  { href: '/category/electronics', key: 'categories' },
  { href: '/category/electronics?sort=price_asc', key: 'deals' },
  { href: '#', key: 'about' },
] as const;

function CountBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span className="absolute -end-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
      {count > 99 ? '99+' : count}
    </span>
  );
}

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const isRtl = locale === 'ar';
  const cartCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.getCount());
  const { isSearchOpen, isMobileMenuOpen, setSearchOpen, setMobileMenuOpen } =
    useUIStore();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  const drawerSide = isRtl ? 'left' : 'right';
  const drawerX = isRtl ? '-100%' : '100%';

  return (
    <>
      <nav className="sticky top-10 z-50 glass border-x-0 border-t-0 rounded-none">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
          <div className={cn('flex items-center gap-8', isRtl && 'flex-row-reverse')}>
            <Link href="/" className="text-xl font-semibold tracking-tight text-text-1">
              Nexora
            </Link>
            <div className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.map(({ href, key }) => (
                <Link
                  key={key}
                  href={href}
                  className="text-body text-text-2 transition-colors hover:text-text-1"
                >
                  {t(key)}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.form
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="absolute inset-x-4 top-full mt-2 md:relative md:inset-auto md:mt-0 md:flex md:flex-1 md:max-w-xs lg:max-w-sm"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (searchQuery.trim()) {
                      window.location.href = `/${locale}/search?q=${encodeURIComponent(searchQuery)}`;
                    }
                  }}
                >
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('search')}
                    autoFocus
                    className="w-full rounded-xl border border-border bg-surface-2 px-4 py-2 text-body text-text-1 placeholder:text-text-3 focus:border-primary/50 focus:outline-none"
                  />
                </motion.form>
              )}
            </AnimatePresence>

            <button
              onClick={() => setSearchOpen(!isSearchOpen)}
              className="rounded-lg p-2 text-text-2 transition-colors hover:bg-white/5 hover:text-text-1"
              aria-label={t('search')}
            >
              <Search size={20} />
            </button>

            <Link
              href="/cart"
              className="relative hidden rounded-lg p-2 text-text-2 transition-colors hover:bg-white/5 hover:text-text-1 sm:block"
              aria-label={t('wishlist')}
            >
              <Heart size={20} />
              <CountBadge count={wishlistCount} />
            </Link>

            <Link
              href="/cart"
              className="relative rounded-lg p-2 text-text-2 transition-colors hover:bg-white/5 hover:text-text-1"
              aria-label={t('cart')}
            >
              <ShoppingBag size={20} />
              <CountBadge count={cartCount} />
            </Link>

            <button
              className="hidden rounded-lg p-2 text-text-2 transition-colors hover:bg-white/5 hover:text-text-1 sm:block"
              aria-label={t('login')}
            >
              <User size={20} />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-2 text-text-2 transition-colors hover:bg-white/5 hover:text-text-1 lg:hidden"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: drawerX }}
              animate={{ x: 0 }}
              exit={{ x: drawerX }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={cn(
                'fixed top-0 z-50 flex h-full w-72 flex-col glass rounded-none pt-24 lg:hidden',
                drawerSide === 'left' ? 'left-0' : 'right-0'
              )}
            >
              {NAV_LINKS.map(({ href, key }) => (
                <Link
                  key={key}
                  href={href}
                  className="border-b border-border px-6 py-4 text-body-lg text-text-1 transition-colors hover:bg-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(key)}
                </Link>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
