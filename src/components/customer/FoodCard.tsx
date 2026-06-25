'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Clock, Plus } from 'lucide-react';
import { formatPrice, formatTime } from '@/lib/utils';
import type { MenuItem } from '@/lib/types';

interface FoodCardProps {
  item: MenuItem;
  index: number;
  onAdd: (item: MenuItem) => void;
}

function getBadgeClass(badge: string | null | undefined): string {
  switch (badge) {
    case 'bestseller': return 'badge-bestseller';
    case 'hot': return 'badge-hot';
    case 'chef_pick': return 'badge-chef-pick';
    case 'most_ordered': return 'badge-most-ordered';
    default: return '';
  }
}

function getBadgeLabel(badge: string | null | undefined): string {
  switch (badge) {
    case 'bestseller': return '★ Bestseller';
    case 'hot': return '🔥 Hot';
    case 'chef_pick': return '👨‍🍳 Chef Pick';
    case 'most_ordered': return '📈 Most Ordered';
    default: return '';
  }
}

export default function FoodCard({ item, index, onAdd }: FoodCardProps) {
  const hasVariants = item.variants && item.variants.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/20 transition-all duration-300 group cursor-pointer shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/20"
      onClick={() => onAdd(item)}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image_url}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Badge */}
        {item.badge && (
          <motion.div
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.05 + 0.2 }}
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${getBadgeClass(item.badge)}`}
          >
            {getBadgeLabel(item.badge)}
          </motion.div>
        )}

        {/* Veg/Non-veg indicator */}
        <div className="absolute top-3 right-3">
          <div className={item.is_veg ? 'veg-indicator' : 'nonveg-indicator'} />
        </div>

        {/* Gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card via-card/50 to-transparent" />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-4 w-full flex flex-col">
        <h3 className="font-[family-name:var(--font-heading)] font-semibold text-sm text-white leading-tight mb-1 line-clamp-1 group-hover:text-gold-light transition-colors duration-300">
          {item.name}
        </h3>

        <p className="text-xs text-muted line-clamp-1 mb-2.5">
          {item.description}
        </p>

        {/* Variant hint */}
        {hasVariants && (
          <p className="text-[11px] text-gold mb-2 flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-gold inline-block" />
            {item.variants!.length} options available
          </p>
        )}

        {/* Bottom row */}
        <div className="flex w-full items-center justify-between mt-auto pt-2">
          <div className="flex flex-col">
            <p className="font-[family-name:var(--font-heading)] font-bold text-base text-white">
              {formatPrice(item.price)}
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              <Clock className="w-3 h-3 text-muted-dark" />
              <span className="text-[11px] text-muted-dark">
                {formatTime(item.prep_time)}
              </span>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            onClick={(e) => {
              e.stopPropagation();
              onAdd(item);
            }}
            className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
          >
            <Plus className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
