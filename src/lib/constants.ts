export const APP_NAME = 'TOT Cafe';
export const APP_TAGLINE = 'Smart Dining Experience';

export const ORDER_STATUSES = [
  { key: 'pending', label: 'Order Placed', icon: 'Clock', color: '#BDBDBD' },
  { key: 'accepted', label: 'Accepted', icon: 'CheckCircle', color: '#4CAF50' },
  { key: 'cooking', label: 'Cooking', icon: 'Flame', color: '#FF9800' },
  { key: 'ready', label: 'Ready', icon: 'Bell', color: '#D4A373' },
  { key: 'served', label: 'Served', icon: 'UtensilsCrossed', color: '#E63946' },
] as const;

export const CATEGORIES = [
  { id: 'recommended', name: 'Recommended', slug: 'recommended', icon: '⭐', display_order: 0 },
  { id: 'burgers-sandwiches', name: 'Burgers & Sandwiches', slug: 'burgers-sandwiches', icon: '🍔', display_order: 1 },
  { id: 'pizza-pasta', name: 'Pizza & Pasta', slug: 'pizza-pasta', icon: '🍕', display_order: 2 },
  { id: 'chicken-shawarma', name: 'Chicken & Shawarma', slug: 'chicken-shawarma', icon: '🍗', display_order: 3 },
  { id: 'snacks', name: 'Snacks & Quick Bites', slug: 'snacks', icon: '🍟', display_order: 4 },
  { id: 'drinks-shakes', name: 'Drinks & Shakes', slug: 'drinks-shakes', icon: '🥤', display_order: 5 },
  { id: 'desserts-combos', name: 'Desserts & Combos', slug: 'desserts-combos', icon: '🍰', display_order: 6 },
] as const;

export const TABLE_COUNT = 4;
