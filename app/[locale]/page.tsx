import { setRequestLocale } from 'next-intl/server';
import { HeroSection } from '@/components/hero/HeroSection';
import { CategoriesStrip } from '@/components/home/CategoriesStrip';
import { FlashSaleSection } from '@/components/home/FlashSaleSection';
import { TrendingSection } from '@/components/home/TrendingSection';
import { RecommendationsSection } from '@/components/home/RecommendationsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { NewsletterSection } from '@/components/home/NewsletterSection';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <CategoriesStrip />
      <FlashSaleSection />
      <TrendingSection />
      <RecommendationsSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
