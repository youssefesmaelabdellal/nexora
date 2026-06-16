import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types/product';

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (taagerId: string) => void;
  updateQuantity: (taagerId: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity = 1) => {
        set((state) => {
          const existing = state.items.find((i) => i.taagerId === item.taagerId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.taagerId === item.taagerId
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, { ...item, quantity }] };
        });
      },
      removeItem: (taagerId) => {
        set((state) => ({
          items: state.items.filter((i) => i.taagerId !== taagerId),
        }));
      },
      updateQuantity: (taagerId, quantity) => {
        if (quantity < 1) {
          get().removeItem(taagerId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.taagerId === taagerId ? { ...i, quantity } : i
          ),
        }));
      },
      clearCart: () => set({ items: [] }),
      getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      getSubtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: 'nexora-cart' }
  )
);
