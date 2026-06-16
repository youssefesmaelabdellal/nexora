import type { Product } from '@/types/product';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    taagerId: 'TGR-001',
    name: { en: 'Wireless Earbuds Pro', ar: 'سماعات لاسلكية برو' },
    price: 1299,
    originalPrice: 1899,
    currency: 'EGP',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=500&fit=crop',
    ],
    rating: 4.8,
    reviewCount: 234,
    badge: 'sale',
    inStock: true,
  },
  {
    id: '2',
    taagerId: 'TGR-002',
    name: { en: 'Smart Watch Series X', ar: 'ساعة ذكية سيريز X' },
    price: 2499,
    originalPrice: 3200,
    currency: 'EGP',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1546868871-7041f2a55cf1?w=400&h=500&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 189,
    badge: 'hot',
    inStock: true,
  },
  {
    id: '3',
    taagerId: 'TGR-003',
    name: { en: 'Premium Leather Bag', ar: 'حقيبة جلد فاخرة' },
    price: 899,
    currency: 'EGP',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop',
    ],
    rating: 4.9,
    reviewCount: 412,
    badge: 'new',
    inStock: true,
  },
  {
    id: '4',
    taagerId: 'TGR-004',
    name: { en: 'Running Shoes Elite', ar: 'حذاء رياضي إlite' },
    price: 1599,
    originalPrice: 2100,
    currency: 'EGP',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=500&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 567,
    badge: 'sale',
    inStock: true,
  },
  {
    id: '5',
    taagerId: 'TGR-005',
    name: { en: 'Skincare Set Premium', ar: 'مجموعة العناية بالبشرة' },
    price: 649,
    currency: 'EGP',
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=500&fit=crop',
    ],
    rating: 4.5,
    reviewCount: 98,
    badge: 'exclusive',
    inStock: true,
  },
  {
    id: '6',
    taagerId: 'TGR-006',
    name: { en: 'Portable Speaker Mini', ar: 'مكبر صوت محمول' },
    price: 449,
    originalPrice: 699,
    currency: 'EGP',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=500&fit=crop',
    ],
    rating: 4.4,
    reviewCount: 156,
    badge: 'sale',
    inStock: true,
  },
  {
    id: '7',
    taagerId: 'TGR-007',
    name: { en: 'Minimal Desk Lamp', ar: 'مصباح مكتب مينيمال' },
    price: 379,
    currency: 'EGP',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=500&fit=crop',
    ],
    rating: 4.3,
    reviewCount: 72,
    inStock: true,
  },
  {
    id: '8',
    taagerId: 'TGR-008',
    name: { en: 'Gaming Mouse RGB', ar: 'ماوس ألعاب RGB' },
    price: 549,
    originalPrice: 799,
    currency: 'EGP',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=500&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 301,
    badge: 'hot',
    inStock: true,
  },
];

export const FLASH_SALE_PRODUCTS = MOCK_PRODUCTS.filter((p) => p.originalPrice);
export const TRENDING_PRODUCTS = MOCK_PRODUCTS.slice(0, 8);
export const RECOMMENDED_PRODUCTS = [...MOCK_PRODUCTS].reverse();

export const TESTIMONIALS = [
  {
    id: '1',
    name: { en: 'Ahmed Hassan', ar: 'أحمد حسن' },
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    rating: 5,
    quote: {
      en: 'Nexora changed how I shop online. Fast delivery and premium quality every time.',
      ar: 'نيكسورا غيّرت طريقة تسوقي. توصيل سريع وجودة ممتازة في كل مرة.',
    },
    initials: 'AH',
  },
  {
    id: '2',
    name: { en: 'Sara Mohamed', ar: 'سارة محمد' },
    location: { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' },
    rating: 5,
    quote: {
      en: 'The best ecommerce experience in Egypt. Beautiful design and seamless checkout.',
      ar: 'أفضل تجربة تسوق إلكتروني في مصر. تصميم جميل ودفع سلس.',
    },
    initials: 'SM',
  },
  {
    id: '3',
    name: { en: 'Omar Khalil', ar: 'عمر خليل' },
    location: { en: 'Giza, Egypt', ar: 'الجيزة، مصر' },
    rating: 4,
    quote: {
      en: 'Great prices and authentic products. Customer support is responsive and helpful.',
      ar: 'أسعار رائعة ومنتجات أصلية. خدمة العملاء سريعة ومفيدة.',
    },
    initials: 'OK',
  },
];

export const CATEGORIES = [
  { slug: 'electronics', icon: 'laptop', labelKey: 'electronics' },
  { slug: 'fashion', icon: 'shirt', labelKey: 'fashion' },
  { slug: 'home', icon: 'sofa', labelKey: 'home' },
  { slug: 'beauty', icon: 'sparkles', labelKey: 'beauty' },
  { slug: 'sports', icon: 'dumbbell', labelKey: 'sports' },
  { slug: 'toys', icon: 'puzzle', labelKey: 'toys' },
  { slug: 'books', icon: 'book', labelKey: 'books' },
  { slug: 'automotive', icon: 'car', labelKey: 'automotive' },
] as const;
