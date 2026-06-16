'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, SlidersHorizontal, Loader2 } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { algoliaHitToProduct, type AlgoliaProduct } from '@/lib/algolia';

interface SearchResult {
  hits:     AlgoliaProduct[];
  nbHits:   number;
  page:     number;
  nbPages:  number;
  query:    string;
  processingTimeMS: number;
}

interface SearchPageClientProps {
  initialQuery: string;
}

export function SearchPageClient({ initialQuery }: SearchPageClientProps) {
  const t      = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [query,        setQuery]        = useState(initialQuery);
  const [results,      setResults]      = useState<SearchResult | null>(null);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState<string | null>(null);
  const [showFilters,  setShowFilters]  = useState(false);
  const [inStockOnly,  setInStockOnly]  = useState(false);
  const [maxPrice,     setMaxPrice]     = useState(5000);
  const [page,         setPage]         = useState(0);

  const inputRef  = useRef<HTMLInputElement>(null);
  const debouncer = useRef<NodeJS.Timeout>();

  // Auto-focus on mount
  useEffect(() => { inputRef.current?.focus(); }, []);

  // Sync query to URL for shareability / SEO
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    const newUrl = query ? `${pathname}?${params}` : pathname;
    router.replace(newUrl, { scroll: false });
  }, [query, pathname, router]);

  const doSearch = useCallback(async (q: string, pg = 0) => {
    if (!q.trim()) { setResults(null); return; }
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ q, page: String(pg) });
      if (inStockOnly)    params.set('inStock', 'true');
      if (maxPrice < 5000) params.set('maxPrice', String(maxPrice));

      const res  = await fetch(`/api/search?${params}`);
      if (!res.ok) throw new Error('Search request failed');
      const data: SearchResult = await res.json();
      setResults(data);
      setPage(pg);
    } catch {
      setError('Search is unavailable right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [inStockOnly, maxPrice]);

  // Debounced search on query / filter change
  useEffect(() => {
    clearTimeout(debouncer.current);
    debouncer.current = setTimeout(() => doSearch(query, 0), 350);
    return () => clearTimeout(debouncer.current);
  }, [query, inStockOnly, maxPrice, doSearch]);

  const products = results?.hits.map(algoliaHitToProduct) ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">

      {/* ── Search bar ── */}
      <div className="relative mx-auto max-w-2xl">
        <Search size={20} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-text-3" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`${t('search')}…`}
          className="w-full rounded-2xl border border-border bg-surface py-4 pe-12 ps-12 text-body text-text-1 placeholder:text-text-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        {loading ? (
          <Loader2 size={18} className="absolute end-4 top-1/2 -translate-y-1/2 animate-spin text-text-3" />
        ) : query ? (
          <button onClick={() => setQuery('')} className="absolute end-4 top-1/2 -translate-y-1/2 text-text-3 hover:text-text-1">
            <X size={18} />
          </button>
        ) : null}
      </div>

      {/* ── Filter bar ── */}
      {query && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-caption text-text-3">
            {loading ? 'Searching…' : results
              ? `${results.nbHits} results for "${results.query}" · ${results.processingTimeMS}ms`
              : ''}
          </p>
          <Button variant="ghost" size="sm" onClick={() => setShowFilters(v => !v)} className="gap-2">
            <SlidersHorizontal size={15} />
            Filters
          </Button>
        </div>
      )}

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 overflow-hidden rounded-2xl border border-border bg-surface px-6 py-5"
          >
            <div className="flex flex-wrap items-center gap-8">
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={e => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 rounded accent-primary"
                />
                <span className="text-body text-text-2">In Stock only</span>
              </label>
              <div className="flex flex-col gap-1">
                <span className="text-caption text-text-3">Max price: {maxPrice} EGP</span>
                <input
                  type="range" min={200} max={5000} step={100}
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-40 accent-primary"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Results / states ── */}
      <AnimatePresence mode="wait">
        {error ? (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="mt-16 text-center">
            <p className="text-heading-3 text-danger">{error}</p>
          </motion.div>

        ) : !query.trim() ? (
          <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="mt-16 text-center text-text-3">
            Start typing to search products…
          </motion.p>

        ) : loading && !results ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="mt-16 flex justify-center">
            <Loader2 size={36} className="animate-spin text-primary" />
          </motion.div>

        ) : products.length === 0 ? (
          <motion.div key="no-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="mt-16 text-center">
            <p className="text-heading-3 text-text-1">No results for &ldquo;{query}&rdquo;</p>
            <p className="mt-2 text-body text-text-3">Try different keywords or remove filters</p>
          </motion.div>

        ) : (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {products.map((product, i) => (
                <motion.div key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}>
                  <ProductCard product={product} className="w-full" />
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {results && results.nbPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <Button variant="ghost" size="sm"
                  disabled={page === 0}
                  onClick={() => doSearch(query, page - 1)}>
                  ← Prev
                </Button>
                <span className="text-caption text-text-3">
                  Page {page + 1} of {results.nbPages}
                </span>
                <Button variant="ghost" size="sm"
                  disabled={page >= results.nbPages - 1}
                  onClick={() => doSearch(query, page + 1)}>
                  Next →
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
