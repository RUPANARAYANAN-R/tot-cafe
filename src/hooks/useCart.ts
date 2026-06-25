'use client';

import { useCartStore } from '@/stores/cartStore';

export function useCart() {
  const items = useCartStore((state) => state.items);
  const tableNumber = useCartStore((state) => state.tableNumber);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const updateNotes = useCartStore((state) => state.updateNotes);
  const clearCart = useCartStore((state) => state.clearCart);
  const getTotal = useCartStore((state) => state.getTotal);
  const getItemCount = useCartStore((state) => state.getItemCount);

  return {
    items,
    tableNumber,
    addItem,
    removeItem,
    updateQuantity,
    updateNotes,
    clearCart,
    total: getTotal(),
    itemCount: getItemCount(),
  };
}
