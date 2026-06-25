'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Clock, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { formatPrice, formatTime } from '@/lib/utils';
import type { MenuItem } from '@/lib/types';

interface RecommendedSectionProps {
  items: MenuItem[];
  onItemClick: (item: MenuItem) => void;
}

function getBadgeConfig(badge: string | null | undefined) {
  switch (badge) {
    case 'bestseller': return { label: '★ Bestseller', className: 'badge-bestseller' };
    case 'hot': return { label: '🔥 Hot', className: 'badge-hot' };
    case 'chef_pick': return { label: '👨‍🍳 Chef Pick', className: 'badge-chef-pick' };
    case 'most_ordered': return { label: '📈 Most Ordered', className: 'badge-most-ordered' };
    default: return null;
  }
}

export default function RecommendedSection({ items, onItemClick }: RecommendedSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 260;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="mb-6">
      {/* Header */}
      <div className="flex items-center justify-between px-4 mb-4">
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Star className="w-5 h-5 text-gold fill-gold" />
          </motion.div>
          <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
            Recommended
          </h2>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center hover:bg-card-hover hover:border-gold/30 transition-all duration-200"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center hover:bg-card-hover hover:border-gold/30 transition-all duration-200"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </motion.button>
        </div>
      </div>

      {/* Scrollable Cards */}
      <div
        ref={scrollRef}
        className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-hide px-4 md:px-6 pb-4"
      >
        {items.map((item, index) => {
          const badge = getBadgeConfig(item.badge);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              onClick={() => onItemClick(item)}
              className="flex-shrink-0 w-64 md:w-72 bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/25 transition-all duration-300 cursor-pointer group shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/20"
            >
              {/* Image */}
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={item.image_url}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="240px"
                />
                {badge && (
                  <div className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.className}`}>
                    {badge.label}
                  </div>
                )}
                <div className="absolute top-2.5 right-2.5">
                  <div className={item.is_veg ? 'veg-indicator' : 'nonveg-indicator'} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-4 w-full flex flex-col">
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-sm text-white mb-1 line-clamp-1 group-hover:text-gold-light transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-xs text-muted line-clamp-1 mb-2">
                  {item.description}
                </p>
                <div className="flex w-full items-center justify-between mt-auto pt-2">
                  <div className="flex flex-col">
                    <span className="font-[family-name:var(--font-heading)] font-bold text-base text-white">
                      {formatPrice(item.price)}
                    </span>
                    <div className="flex items-center gap-1 text-muted-dark mt-0.5">
                      <Clock className="w-3 h-3" />
                      <span className="text-[11px]">{formatTime(item.prep_time)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
