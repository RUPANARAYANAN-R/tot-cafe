'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronUp, ChevronDown, Trash2, ArrowRight } from 'lucide-react';
import CartItemComponent from './CartItem';
import { formatPrice } from '@/lib/utils';
import type { CartItem } from '@/lib/types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onPlaceOrder: () => void;
  isPlacingOrder?: boolean;
}

export default function Cart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
  isPlacingOrder = false,
}: CartProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) return null;

  return (
    <>
      {/* Mobile Cart - Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        {/* Expanded Cart */}
        <AnimatePresence>
          {isExpanded && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsExpanded(false)}
                className="fixed inset-0 bg-black/50 z-40"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed bottom-0 left-0 right-0 bg-card rounded-t-3xl z-50 max-h-[75vh] flex flex-col"
              >
                {/* Handle */}
                <div className="flex justify-center pt-3">
                  <div className="w-10 h-1 bg-border-light rounded-full" />
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    Your Order ({itemCount})
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={onClearCart}
                      className="text-xs text-primary hover:text-primary-hover transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear
                    </button>
                    <button
                      onClick={() => setIsExpanded(false)}
                      className="p-1 rounded-full hover:bg-surface transition-colors"
                    >
                      <ChevronDown className="w-5 h-5 text-muted" />
                    </button>
                  </div>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-5">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <CartItemComponent
                        key={item.id}
                        item={item}
                        onUpdateQuantity={onUpdateQuantity}
                        onRemove={onRemoveItem}
                      />
                    ))}
                  </AnimatePresence>
                </div>

                {/* Total & Order Button */}
                <div className="px-5 py-4 border-t border-border bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted">Total</span>
                    <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                      {formatPrice(total)}
                    </span>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={onPlaceOrder}
                    disabled={isPlacingOrder}
                    className="btn-primary w-full py-4 rounded-2xl text-base disabled:opacity-50"
                  >
                    {isPlacingOrder ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Placing Order...
                      </div>
                    ) : (
                      <>
                        Place Order
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Collapsed Bar */}
        {!isExpanded && (
          <motion.button
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            onClick={() => setIsExpanded(true)}
            className="w-full gradient-primary px-5 py-4 flex items-center justify-between shadow-lg shadow-primary/20"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <ShoppingBag className="w-6 h-6 text-white" />
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white text-primary rounded-full text-xs font-bold flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              </div>
              <span className="font-semibold text-white">View Cart</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-[family-name:var(--font-heading)] font-bold text-lg text-white">
                {formatPrice(total)}
              </span>
              <ChevronUp className="w-5 h-5 text-white/70" />
            </div>
          </motion.button>
        )}
      </div>

      {/* Desktop Cart - Right Side Panel */}
      <div className="hidden md:block fixed top-0 right-0 w-96 h-full bg-card border-l border-border z-30 flex flex-col">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-border">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-gold" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                Your Order
              </h3>
              <span className="px-2 py-0.5 bg-primary/20 text-primary rounded-full text-xs font-semibold">
                {itemCount}
              </span>
            </div>
            {items.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-muted hover:text-primary transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-5">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <CartItemComponent
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemove={onRemoveItem}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Total & Order Button */}
          <div className="px-5 py-5 border-t border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted">Total</span>
              <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                {formatPrice(total)}
              </span>
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onPlaceOrder}
              disabled={isPlacingOrder}
              className="btn-primary w-full py-4 rounded-2xl text-base disabled:opacity-50"
            >
              {isPlacingOrder ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Placing Order...
                </div>
              ) : (
                <>
                  Place Order
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </>
  );
}
