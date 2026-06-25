'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Plus, Sparkles } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import type { CartItem } from '@/lib/types';
import { upsellRules } from '@/data/upsell-rules';

interface UpsellBannerProps {
  cartItems: CartItem[];
  onAddItem: (itemId: string) => void;
}

export default function UpsellBanner({ cartItems, onAddItem }: UpsellBannerProps) {
  const suggestions = useMemo(() => {
    const cartItemNames = cartItems.map((item) => item.name.toLowerCase());
    const cartItemIds = cartItems.map((item) => item.menuItemId);

    const matched: typeof upsellRules[0]['suggestions'] = [];

    for (const rule of upsellRules) {
      const hasMatch = rule.triggerKeywords.some((keyword) =>
        cartItemNames.some((name) => name.includes(keyword.toLowerCase()))
      );

      if (hasMatch) {
        for (const suggestion of rule.suggestions) {
          // Don't suggest items already in cart
          if (!cartItemIds.includes(suggestion.itemId) && !matched.find((m) => m.itemId === suggestion.itemId)) {
            matched.push(suggestion);
          }
        }
      }
    }

    return matched.slice(0, 3);
  }, [cartItems]);

  if (suggestions.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-4 mb-3 p-4 bg-card rounded-2xl border border-gold/20"
    >
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-gold" />
        <h4 className="font-[family-name:var(--font-heading)] text-sm font-semibold text-gold">
          Complete your meal
        </h4>
      </div>

      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
        {suggestions.map((suggestion, index) => (
          <motion.div
            key={suggestion.itemId}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex-shrink-0 w-36 bg-surface rounded-xl border border-border overflow-hidden"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={suggestion.image}
                alt={suggestion.name}
                fill
                className="object-cover"
                sizes="144px"
              />
            </div>
            <div className="p-2.5">
              <p className="text-xs font-medium text-white line-clamp-1">{suggestion.name}</p>
              <p className="text-[10px] text-gold mt-0.5">{suggestion.reason}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-semibold text-white">
                  {formatPrice(suggestion.price)}
                </span>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => onAddItem(suggestion.itemId)}
                  className="w-6 h-6 rounded-md gradient-primary flex items-center justify-center"
                >
                  <Plus className="w-3.5 h-3.5 text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
