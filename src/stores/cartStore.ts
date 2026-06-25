'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, CartState } from '@/lib/types';

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      tableNumber: null,

      addItem: (item: CartItem) => {
        const { items } = get();

        // Check if same item with same variant and same addons already exists
        const existingIndex = items.findIndex((existing) => {
          if (existing.menuItemId !== item.menuItemId) return false;

          // Compare variants
          const sameVariant =
            (!existing.variant && !item.variant) ||
            (existing.variant &&
              item.variant &&
              existing.variant.group === item.variant.group &&
              existing.variant.name === item.variant.name);

          if (!sameVariant) return false;

          // Compare addons
          const existingAddons = existing.addons
            .map((a) => a.name)
            .sort()
            .join(',');
          const newAddons = item.addons
            .map((a) => a.name)
            .sort()
            .join(',');

          return existingAddons === newAddons;
        });

        if (existingIndex >= 0) {
          // Increase quantity of existing item
          const updatedItems = [...items];
          updatedItems[existingIndex] = {
            ...updatedItems[existingIndex],
            quantity: updatedItems[existingIndex].quantity + item.quantity,
          };
          set({ items: updatedItems });
        } else {
          set({ items: [...items, item] });
        }
      },

      removeItem: (id: string) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      updateQuantity: (id: string, quantity: number) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((item) => item.id !== id) });
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      updateNotes: (id: string, notes: string) => {
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, notes } : item
          ),
        });
      },

      clearCart: () => {
        set({ items: [], tableNumber: null });
      },

      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'tot-cafe-cart',
      partialize: (state) => ({
        items: state.items,
        tableNumber: state.tableNumber,
      }),
    }
  )
);
