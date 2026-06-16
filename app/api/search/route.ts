/**
 * GET /api/search?q=shoes&locale=en&page=0&inStock=true&maxPrice=2000
 *
 * Proxies search requests to Algolia server-side so the Search-Only API key
 * is never exposed in the browser bundle.
 */

import { NextRequest, NextResponse } from 'next/server';
import algoliasearch from 'algoliasearch';

function getEnv(name: string): string | undefined {
  return process.env[name];
}

// During local builds we may not have Algolia credentials.
// Next.js runs `app/api/*` during static generation / page data collection.
// In that case, fall back to a predictable failure instead of crashing the build.
const APP_ID = getEnv('ALGOLIA_APP_ID');
const SEARCH_API_KEY = getEnv('ALGOLIA_SEARCH_API_KEY');

const client = APP_ID && SEARCH_API_KEY ? algoliasearch(APP_ID, SEARCH_API_KEY) : null;
const index = client ? client.initIndex('nexora_products') : null;

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;

  const query    = searchParams.get('q')        ?? '';
  const page     = Number(searchParams.get('page') ?? 0);
  const inStock  = searchParams.get('inStock')  === 'true';
  const maxPrice = Number(searchParams.get('maxPrice') ?? 9999);

  // Build Algolia filters
  const filters: string[] = [];
  if (inStock)          filters.push('inStock:true');
  if (maxPrice < 9999)  filters.push(`price <= ${maxPrice}`);

  if (!index) {
    return NextResponse.json({ error: 'Algolia is not configured (missing env vars)' }, { status: 503 });
  }

  try {
    const results = await index.search(query, {
      page,
      hitsPerPage: 20,
      filters: filters.join(' AND ') || undefined,
      attributesToRetrieve: [
        'objectID', 'taagerId', 'name_en', 'name_ar',
        'price', 'originalPrice', 'currency',
        'images', 'rating', 'reviewCount', 'badge', 'inStock',
      ],
      attributesToHighlight: ['name_en', 'name_ar'],
    });

    return NextResponse.json({
      hits:       results.hits,
      nbHits:     results.nbHits,
      page:       results.page,
      nbPages:    results.nbPages,
      query:      results.query,
      processingTimeMS: results.processingTimeMS,
    });
  } catch (err) {
    console.error('[/api/search] Algolia error:', err);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}
