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

export interface CartItem {
  taagerId: string;
  name: { ar: string; en: string };
  image: string;
  price: number;
  quantity: number;
  variant?: { size?: string; color?: string };
}
