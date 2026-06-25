import type { UpsellRule } from '@/lib/types';

export const upsellRules: UpsellRule[] = [
  {
    triggerCategory: 'burgers-sandwiches',
    triggerKeywords: ['burger', 'sandwich', 'wrap'],
    suggestions: [
      {
        itemId: 'snack-1',
        name: 'French Fries',
        image: '/images/food/french-fries.png',
        price: 99,
        reason: 'Perfect side for your burger!',
      },
      {
        itemId: 'drink-1',
        name: 'Oreo Milkshake',
        image: '/images/food/oreo-milkshake.png',
        price: 179,
        reason: 'Most popular combo with burgers',
      },
    ],
  },
  {
    triggerCategory: 'pizza-pasta',
    triggerKeywords: ['pizza'],
    suggestions: [
      {
        itemId: 'drink-6',
        name: 'Fresh Lime Soda',
        image: '/images/food/mojito.png',
        price: 79,
        reason: 'Refreshing drink with your pizza',
      },
      {
        itemId: 'drink-7',
        name: 'Mojito',
        image: '/images/food/mojito.png',
        price: 129,
        reason: 'Cool & refreshing complement',
      },
    ],
  },
  {
    triggerCategory: 'chicken-shawarma',
    triggerKeywords: ['shawarma'],
    suggestions: [
      {
        itemId: 'chicken-4',
        name: 'Chicken Popcorn',
        image: '/images/food/chicken-nuggets.png',
        price: 149,
        reason: 'Add a crunchy starter!',
      },
    ],
  },
  {
    triggerCategory: 'pizza-pasta',
    triggerKeywords: ['pasta'],
    suggestions: [
      {
        itemId: 'snack-4',
        name: 'Garlic Bread',
        image: '/images/food/garlic-bread.png',
        price: 99,
        reason: 'Classic combo with pasta!',
      },
    ],
  },
  {
    triggerCategory: 'chicken-shawarma',
    triggerKeywords: ['chicken plate', 'chicken tikka', 'fried chicken', 'tandoori'],
    suggestions: [
      {
        itemId: 'drink-5',
        name: 'Cold Coffee',
        image: '/images/food/cold-coffee.png',
        price: 139,
        reason: 'Best pairing with chicken!',
      },
    ],
  },
];
