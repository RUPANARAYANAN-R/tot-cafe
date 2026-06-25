import type { Category } from '@/lib/types';

export const categories: Category[] = [
  {
    id: 'recommended',
    name: 'Recommended',
    slug: 'recommended',
    icon: '⭐',
    display_order: 0,
  },
  {
    id: 'burgers-sandwiches',
    name: 'Burgers & Sandwiches',
    slug: 'burgers-sandwiches',
    icon: '🍔',
    display_order: 1,
  },
  {
    id: 'pizza-pasta',
    name: 'Pizza & Pasta',
    slug: 'pizza-pasta',
    icon: '🍕',
    display_order: 2,
  },
  {
    id: 'chicken-shawarma',
    name: 'Chicken & Shawarma',
    slug: 'chicken-shawarma',
    icon: '🍗',
    display_order: 3,
  },
  {
    id: 'snacks',
    name: 'Snacks & Quick Bites',
    slug: 'snacks',
    icon: '🍟',
    display_order: 4,
  },
  {
    id: 'drinks-shakes',
    name: 'Drinks & Shakes',
    slug: 'drinks-shakes',
    icon: '🥤',
    display_order: 5,
  },
  {
    id: 'desserts-combos',
    name: 'Desserts & Combos',
    slug: 'desserts-combos',
    icon: '🍰',
    display_order: 6,
  },
];
