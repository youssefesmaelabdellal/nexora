export interface Product {
  id: string;
  taagerId: string;
  name: { ar: string; en: string };
  price: number;
  originalPrice?: number;
  currency: 'EGP';
  images: string[];
  rating: number;
  reviewCount: number;
  badge?: 'sale' | 'new' | 'hot' | 'exclusive';
  inStock: boolean;
}

export interface Category {
  slug: string;
  nameKey: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: { ar: string; en: string };
  location: { ar: string; en: string };
  rating: number;
  quote: { ar: string; en: string };
  initials: string;
}

export interface CartItem {
  taagerId: string;
  name: { ar: string; en: string };
  image: string;
  price: number;
  quantity: number;
  variant?: { size?: string; color?: string };
}
