'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Check, ShoppingBag } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import type { Product } from '@/types/product';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  cn,
  formatPrice,
  getLocalizedName,
  calcDiscountPercent,
} from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
  showSaleBadge?: boolean;
}

export function ProductCard({ product, className, showSaleBadge }: ProductCardProps) {
  const t = useTranslations('product');
  const locale = useLocale();
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const name = getLocalizedName(product.name, locale);
  const hasSecondImage = product.images.length > 1;
  const discount =
    product.originalPrice &&
    calcDiscountPercent(product.price, product.originalPrice);

  const handleAddToCart = () => {
    addItem({
      taagerId: product.taagerId,
      name: product.name,
      image: product.images[0],
      price: product.price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  const badgeLabels = {
    sale: t('sale'),
    new: t('new'),
    hot: t('hot'),
    exclusive: t('exclusive'),
  };

  return (
    <motion.article
      className={cn(
        'group relative flex w-[280px] shrink-0 flex-col overflow-hidden rounded-2xl glass glass-glow sm:w-[280px]',
        'max-sm:w-full',
        className
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative h-[209px] overflow-hidden bg-black">
        <Image
          src={product.images[0]}
          alt={name}
          width={280}
          height={209}
          className="h-full w-full object-cover transition-opacity duration-300"
          style={{ opacity: hovered && hasSecondImage ? 0 : 1 }}
        />
        {hasSecondImage && (
          <Image
            src={product.images[1]}
            alt={name}
            width={280}
            height={209}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
            style={{ opacity: hovered ? 1 : 0 }}
          />
        )}

        {(showSaleBadge && discount) && (
          <Badge variant="gold" className="absolute start-3 top-3">
            -{discount}%
          </Badge>
        )}

        {product.badge && !showSaleBadge && (
          <Badge
            variant={product.badge === 'sale' ? 'gold' : 'primary'}
            className="absolute start-3 top-3"
          >
            {badgeLabels[product.badge]}
          </Badge>
        )}

        <motion.button
          onClick={() => toggleItem(product.id)}
          className="absolute end-3 top-3 rounded-full bg-black/40 p-2 backdrop-blur-sm"
          whileTap={{ scale: 0.85 }}
          aria-label={t('add_to_wishlist')}
        >
          <motion.div
            animate={{ scale: inWishlist ? [1, 1.3, 1] : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <Heart
              size={18}
              className={cn(
                'transition-colors',
                inWishlist ? 'fill-danger text-danger' : 'text-white'
              )}
            />
          </motion.div>
        </motion.button>

        <motion.button
          initial={{ y: '100%' }}
          animate={{ y: hovered ? 0 : '100%' }}
          transition={{ duration: 0.25 }}
          onClick={handleAddToCart}
          className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-primary/90 py-3 text-body font-medium text-white backdrop-blur-sm"
        >
          <ShoppingBag size={16} />
          {t('quick_add')}
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-body font-medium text-text-1">{name}</h3>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-heading-3 text-text-1">
            {formatPrice(product.price, product.currency, locale)}
          </span>
          {product.originalPrice && (
            <span className="text-caption text-text-3 line-through">
              {formatPrice(product.originalPrice, product.currency, locale)}
            </span>
          )}
        </div>

        <div className="mt-2 flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-caption text-text-3">
            ({product.reviewCount} {t('reviews')})
          </span>
        </div>

        <Button
          variant={added ? 'success' : 'primary'}
          size="sm"
          className="mt-auto w-full"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          {added ? (
            <>
              <Check size={16} />
              {t('added')}
            </>
          ) : (
            t('add_to_cart')
          )}
        </Button>
      </div>
    </motion.article>
  );
}
