'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { Button } from '@/components/ui/Button';
import { formatPrice, getLocalizedName } from '@/lib/utils';

export function CartPageClient() {
  const t = useTranslations('product');
  const tc = useTranslations('checkout');
  const locale = useLocale();
  const { items, removeItem, updateQuantity, clearCart, getSubtotal } = useCartStore();
  const [ordered, setOrdered] = useState(false);

  const subtotal = getSubtotal();
  const shipping = subtotal >= 500 ? 0 : 60;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    setOrdered(true);
    clearCart();
  };

  if (ordered) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
        >
          <CheckCircle2 size={64} className="text-success" />
        </motion.div>
        <h1 className="text-heading-1 text-text-1">Order Placed!</h1>
        <p className="text-body text-text-3">
          Your order has been confirmed. You&apos;ll receive it within 2-5 business days.
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <ShoppingBag size={56} className="text-text-3" />
        <h1 className="text-heading-2 text-text-1">{t('add_to_cart')} — Cart is Empty</h1>
        <p className="text-body text-text-3">Add some products and come back here.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <h1 className="mb-8 text-heading-1 text-text-1">{tc('step_review')} Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items list */}
        <div className="lg:col-span-2">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.taagerId}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="mb-4 flex gap-4 rounded-2xl border border-border bg-surface p-4"
              >
                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-black">
                  <Image
                    src={item.image}
                    alt={getLocalizedName(item.name, locale)}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-body font-medium text-text-1">
                      {getLocalizedName(item.name, locale)}
                    </h3>
                    <button
                      onClick={() => removeItem(item.taagerId)}
                      className="shrink-0 text-text-3 hover:text-danger transition-colors"
                      aria-label="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-heading-3 text-text-1">
                      {formatPrice(item.price * item.quantity, 'EGP', locale)}
                    </span>

                    {/* Quantity */}
                    <div className="flex items-center gap-2 rounded-xl border border-border bg-void px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.taagerId, item.quantity - 1)}
                        className="p-1 text-text-3 hover:text-text-1 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center text-body text-text-1">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.taagerId, item.quantity + 1)}
                        className="p-1 text-text-3 hover:text-text-1 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order summary */}
        <div className="h-fit rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-6 text-heading-3 text-text-1">Order Summary</h2>

          <div className="space-y-3">
            <div className="flex justify-between text-body text-text-2">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal, 'EGP', locale)}</span>
            </div>
            <div className="flex justify-between text-body text-text-2">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="text-success">Free</span>
                ) : (
                  formatPrice(shipping, 'EGP', locale)
                )}
              </span>
            </div>
            <div className="border-t border-border pt-3">
              <div className="flex justify-between text-heading-3 text-text-1">
                <span>Total</span>
                <span>{formatPrice(total, 'EGP', locale)}</span>
              </div>
            </div>
          </div>

          {shipping > 0 && (
            <p className="mt-3 text-caption text-text-3">
              Add {formatPrice(500 - subtotal, 'EGP', locale)} more for free shipping
            </p>
          )}

          <div className="mt-6 space-y-3">
            <Button size="lg" className="w-full" onClick={handlePlaceOrder}>
              {tc('place_order')} — {tc('cod')}
            </Button>
            <Button variant="ghost" size="md" className="w-full" onClick={clearCart}>
              Clear Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
