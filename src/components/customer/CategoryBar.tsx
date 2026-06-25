'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/constants';

interface CategoryBarProps {
  activeCategory: string;
  onCategoryChange: (categorySlug: string) => void;
}

export default function CategoryBar({ activeCategory, onCategoryChange }: CategoryBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(true);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftFade(scrollLeft > 10);
    setShowRightFade(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Scroll active category into view
  useEffect(() => {
    const activeEl = document.getElementById(`cat-${activeCategory}`);
    if (activeEl && scrollRef.current) {
      const container = scrollRef.current;
      const scrollLeft = activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  }, [activeCategory]);

  return (
    <div className="relative w-full">
      {/* Left Fade */}
      {showLeftFade && (
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[rgba(13,13,13,0.9)] to-transparent z-10 pointer-events-none" />
      )}

      {/* Right Fade */}
      {showRightFade && (
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[rgba(13,13,13,0.9)] to-transparent z-10 pointer-events-none" />
      )}

      {/* Categories */}
      <div
        ref={scrollRef}
        className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide px-4 md:px-8 py-4 md:py-5"
      >
        {CATEGORIES.map((category) => (
          <motion.button
            key={category.slug}
            id={`cat-${category.slug}`}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategoryChange(category.slug)}
            className={`flex items-center gap-2.5 px-5 py-2.5 md:px-6 md:py-3 rounded-full whitespace-nowrap text-base font-medium transition-all duration-200 flex-shrink-0 ${
              activeCategory === category.slug
                ? 'category-active shadow-md'
                : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white'
            }`}
          >
            <span className="text-lg md:text-xl">{category.icon}</span>
            <span>{category.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
