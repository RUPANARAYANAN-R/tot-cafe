'use client';

import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import type { CartItem as CartItemType } from '@/lib/types';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0 }}
      className="flex gap-3 py-3 border-b border-border/50 last:border-0"
    >
      {/* Image */}
      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="64px"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-white line-clamp-1">{item.name}</h4>
        
        {/* Variant & Addons */}
        <div className="mt-0.5">
          {item.variant && (
            <span className="text-[11px] text-gold">
              {item.variant.name}
            </span>
          )}
          {item.addons.length > 0 && (
            <span className="text-[11px] text-muted ml-1">
              + {item.addons.map((a) => a.name).join(', ')}
            </span>
          )}
        </div>

        {item.notes && (
          <p className="text-[11px] text-muted-dark italic mt-0.5 line-clamp-1">
            &ldquo;{item.notes}&rdquo;
          </p>
        )}

        {/* Price & Controls */}
        <div className="flex items-center justify-between mt-1.5">
          <span className="font-[family-name:var(--font-heading)] font-semibold text-sm text-white">
            {formatPrice(item.price * item.quantity)}
          </span>

          <div className="flex items-center gap-1.5">
            {item.quantity === 1 ? (
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => onRemove(item.id)}
                className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </motion.button>
            ) : (
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                className="w-7 h-7 rounded-lg bg-surface border border-border flex items-center justify-center text-white"
              >
                <Minus className="w-3.5 h-3.5" />
              </motion.button>
            )}

            <span className="w-5 text-center text-sm font-semibold text-white">
              {item.quantity}
            </span>

            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="w-7 h-7 rounded-lg bg-surface border border-border flex items-center justify-center text-white"
            >
              <Plus className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
