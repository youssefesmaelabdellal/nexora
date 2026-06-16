'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Check, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/types/product';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import { cn, formatPrice, getLocalizedName, calcDiscountPercent } from '@/lib/utils';

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const t = useTranslations('product');
  const locale = useLocale();
  const [imgIndex, setImgIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const name = getLocalizedName(product.name, locale);
  const discount = product.originalPrice
    ? calcDiscountPercent(product.price, product.originalPrice)
    : null;

  const handleAdd = () => {
    addItem({ taagerId: product.taagerId, name: product.name, image: product.images[0], price: product.price }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const badgeLabels: Record<string, string> = {
    sale: t('sale'), new: t('new'), hot: t('hot'), exclusive: t('exclusive'),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      {/* Main section */}
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Images */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-black">
            <AnimatePresence mode="wait">
              <motion.div
                key={imgIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={product.images[imgIndex]}
                  alt={name}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setImgIndex((i) => (i - 1 + product.images.length) % product.images.length)}
                  className="absolute start-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm hover:bg-black/70"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setImgIndex((i) => (i + 1) % product.images.length)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm hover:bg-black/70"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

            {product.badge && (
              <Badge
                variant={product.badge === 'sale' ? 'gold' : 'primary'}
                className="absolute start-4 top-4"
              >
                {badgeLabels[product.badge]}
              </Badge>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={cn(
                    'relative h-16 w-16 overflow-hidden rounded-xl border-2 transition-colors',
                    i === imgIndex ? 'border-primary' : 'border-border'
                  )}
                >
                  <Image src={src} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-heading-1 text-text-1">{name}</h1>
            <div className="mt-3 flex items-center gap-3">
              <StarRating rating={product.rating} />
              <span className="text-caption text-text-3">
                ({product.reviewCount} {t('reviews')})
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-display-lg text-text-1">
              {formatPrice(product.price, product.currency, locale)}
            </span>
            {product.originalPrice && (
              <span className="text-heading-3 text-text-3 line-through">
                {formatPrice(product.originalPrice, product.currency, locale)}
              </span>
            )}
            {discount && (
              <Badge variant="gold">-{discount}%</Badge>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2">
            <div className={cn('h-2 w-2 rounded-full', product.inStock ? 'bg-success' : 'bg-danger')} />
            <span className="text-body text-text-2">
              {product.inStock ? t('in_stock') : t('out_of_stock')}
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <span className="text-body text-text-2">Quantity:</span>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-text-3 hover:text-text-1">-</button>
              <span className="w-6 text-center text-body text-text-1">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="text-text-3 hover:text-text-1">+</button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant={added ? 'success' : 'primary'}
              size="lg"
              className="flex-1"
              onClick={handleAdd}
              disabled={!product.inStock}
            >
              {added ? <><Check size={18} />{t('added')}</> : <><ShoppingBag size={18} />{t('add_to_cart')}</>}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => toggleItem(product.id)}
              aria-label={t('add_to_wishlist')}
            >
              <Heart
                size={20}
                className={cn(inWishlist ? 'fill-danger text-danger' : 'text-text-2')}
              />
            </Button>
          </div>

          {/* Free shipping note */}
          {product.price >= 500 && (
            <p className="rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-caption text-success">
              ✓ This order qualifies for free shipping
            </p>
          )}
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-heading-2 text-text-1">You May Also Like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} className="w-full" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
