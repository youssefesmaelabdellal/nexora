'use client';

import { useTranslations } from 'next-intl';
import {
  Instagram,
  Facebook,
  Twitter,
} from 'lucide-react';
import { Link } from '@/lib/routing';

function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: TikTokIcon, href: '#', label: 'TikTok' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="text-2xl font-semibold text-text-1">
              Nexora
            </Link>
            <p className="mt-3 text-body text-text-2">{t('tagline')}</p>
            <div className="mt-6 flex gap-4">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="rounded-lg p-2 text-text-2 transition-colors hover:bg-white/5 hover:text-primary"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-heading-3 text-text-1">{t('shop')}</h3>
            <ul className="space-y-3">
              {(['allProducts', 'flashSales', 'newArrivals', 'brands'] as const).map(
                (key) => (
                  <li key={key}>
                    <Link
                      href="/category/electronics"
                      className="text-body text-text-2 transition-colors hover:text-text-1"
                    >
                      {t(key)}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-heading-3 text-text-1">{t('help')}</h3>
            <ul className="space-y-3">
              {(['trackOrder', 'returns', 'faq', 'contact'] as const).map((key) => (
                <li key={key}>
                  <Link
                    href="#"
                    className="text-body text-text-2 transition-colors hover:text-text-1"
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-heading-3 text-text-1">{t('downloadApp')}</h3>
            <div className="mb-6 flex flex-col gap-2">
              <div className="flex h-10 w-32 items-center justify-center rounded-lg border border-border bg-surface-2 text-caption text-text-3">
                App Store
              </div>
              <div className="flex h-10 w-32 items-center justify-center rounded-lg border border-border bg-surface-2 text-caption text-text-3">
                Google Play
              </div>
            </div>
            <h4 className="mb-3 text-body font-medium text-text-1">
              {t('paymentMethods')}
            </h4>
            <div className="flex flex-wrap gap-2">
              {['Visa', 'Mastercard', 'Fawry', t('cod')].map((method) => (
                <span
                  key={method}
                  className="rounded-md border border-border px-2 py-1 text-caption text-text-3"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-caption text-text-3">
          © {new Date().getFullYear()} Nexora. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
