import type { Metadata } from 'next';
import { Cairo, Inter } from 'next/font/google';
import '@/app/globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nexora.shop'),
  title: { default: 'Nexora | نيكسورا', template: '%s | Nexora' },
  description:
    'Premium online shopping in Egypt — discover curated products with instant delivery.',
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    alternateLocale: ['en_US'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" className={`${cairo.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-void">{children}</body>
    </html>
  );
}


