import { setRequestLocale } from 'next-intl/server';
import { SearchPageClient } from '@/components/search/SearchPageClient';

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  const sp = searchParams ? await searchParams : {};
  setRequestLocale(locale);

  return <SearchPageClient initialQuery={sp.q ?? ''} />;
}
