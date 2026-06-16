/**
 * Algolia client helpers — safe for both server and client use.
 * The SEARCH key is read-only and safe to expose publicly (NEXT_PUBLIC_).
 * The ADMIN key is server-only and must NEVER be in NEXT_PUBLIC_ variables.
 */

import algoliasearch from 'algoliasearch';

// ─── Server-side client (Admin key — full access) ─────────────────────────
function getRequiredEnv(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return v;
}

export function getServerAlgoliaClient() {
  return algoliasearch(
    getRequiredEnv('ALGOLIA_APP_ID'),
    getRequiredEnv('ALGOLIA_ADMIN_API_KEY'),
  );
}

// ─── Client-side / search-only client ────────────────────────────────────
export function getSearchClient() {
  return algoliasearch(
    getRequiredEnv('NEXT_PUBLIC_ALGOLIA_APP_ID'),
    getRequiredEnv('NEXT_PUBLIC_ALGOLIA_SEARCH_KEY'),
  );
}

export const INDEX_NAME = 'nexora_products';

// ─── Types returned by Algolia hits ──────────────────────────────────────
export interface AlgoliaProduct {
  objectID:      string;
  taagerId:      string;
  name_en:       string;
  name_ar:       string;
  price:         number;
  originalPrice: number | null;
  currency:      'EGP';
  images:        string[];
  rating:        number;
  reviewCount:   number;
  badge:         'sale' | 'new' | 'hot' | 'exclusive' | null;
  inStock:       boolean;
  _highlightResult?: {
    name_en?: { value: string };
    name_ar?: { value: string };
  };
}

/** Convert an Algolia hit back to the Product shape used by ProductCard */
export function algoliaHitToProduct(hit: AlgoliaProduct) {
  return {
    id:            hit.objectID,
    taagerId:      hit.taagerId,
    name:          { en: hit.name_en, ar: hit.name_ar },
    price:         hit.price,
    originalPrice: hit.originalPrice ?? undefined,
    currency:      hit.currency,
    images:        hit.images,
    rating:        hit.rating,
    reviewCount:   hit.reviewCount,
    badge:         hit.badge ?? undefined,
    inStock:       hit.inStock,
  };
}
