/**
 * Algolia Indexing Script
 * Run: npm run algolia:index
 *
 * This pushes all products from mock-data (or your real DB) into Algolia.
 * Re-run whenever products change.
 */

import algoliasearch from 'algoliasearch';
import { MOCK_PRODUCTS } from '../lib/mock-data';

const APP_ID  = process.env.ALGOLIA_APP_ID!;
const API_KEY = process.env.ALGOLIA_ADMIN_API_KEY!; // Admin key — server only

if (!APP_ID || !API_KEY) {
  console.error('❌  Missing ALGOLIA_APP_ID or ALGOLIA_ADMIN_API_KEY in .env.local');
  process.exit(1);
}

const client = algoliasearch(APP_ID, API_KEY);
const index  = client.initIndex('nexora_products');

// Shape each product for Algolia (objectID is required)
const records = MOCK_PRODUCTS.map((p) => ({
  objectID:      p.id,
  taagerId:      p.taagerId,
  name_en:       p.name.en,
  name_ar:       p.name.ar,
  price:         p.price,
  originalPrice: p.originalPrice ?? null,
  currency:      p.currency,
  images:        p.images,
  rating:        p.rating,
  reviewCount:   p.reviewCount,
  badge:         p.badge ?? null,
  inStock:       p.inStock,
  // Searchable text combines both languages
  _searchableText: `${p.name.en} ${p.name.ar}`,
}));

async function run() {
  console.log(`📦  Indexing ${records.length} products into Algolia…`);

  // Configure index settings (searchable attributes, ranking)
  await index.setSettings({
    searchableAttributes: [
      'name_en',
      'name_ar',
      '_searchableText',
      'badge',
    ],
    attributesForFaceting: [
      'filterOnly(inStock)',
      'filterOnly(price)',
      'badge',
    ],
    customRanking: [
      'desc(rating)',
      'desc(reviewCount)',
    ],
    ranking: [
      'typo', 'geo', 'words', 'filters', 'proximity',
      'attribute', 'exact', 'custom',
    ],
    // Support Arabic text
    ignorePlurals: ['ar', 'en'],
    removeStopWords: ['ar', 'en'],
  });

  const { objectIDs } = await index.saveObjects(records);
  console.log(`✅  Indexed ${objectIDs.length} products successfully!`);
  console.log('   Index name: nexora_products');
  console.log('   Algolia dashboard: https://dashboard.algolia.com');
}

run().catch((err) => {
  console.error('❌  Indexing failed:', err);
  process.exit(1);
});
