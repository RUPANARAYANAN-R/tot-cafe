'use client';

import FoodCard from './FoodCard';
import type { MenuItem } from '@/lib/types';

interface FoodGridProps {
  items: MenuItem[];
  onAddItem: (item: MenuItem) => void;
  categoryId?: string;
}

export default function FoodGrid({ items, onAddItem, categoryId }: FoodGridProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="text-5xl mb-4">🍽️</div>
        <p className="text-muted text-center font-medium">No items found</p>
        <p className="text-muted-dark text-sm text-center mt-1">
          Try a different search or category
        </p>
      </div>
    );
  }

  return (
    <div
      id={categoryId ? `section-${categoryId}` : undefined}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-8"
    >
      {items.map((item, index) => (
        <FoodCard
          key={item.id}
          item={item}
          index={index}
          onAdd={onAddItem}
        />
      ))}
    </div>
  );
}
