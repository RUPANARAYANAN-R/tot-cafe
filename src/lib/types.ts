// Database types
export type OrderStatus = 'pending' | 'accepted' | 'cooking' | 'ready' | 'served';

export interface Table {
  id: string;
  table_number: number;
  qr_code: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  display_order: number;
}

export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  prep_time: number; // minutes
  image_url: string;
  is_veg: boolean;
  is_signature: boolean;
  is_active: boolean;
  badge?: 'bestseller' | 'hot' | 'most_ordered' | 'chef_pick' | null;
  variants?: ItemVariant[];
  addons?: ItemAddon[];
}

export interface ItemVariant {
  id: string;
  menu_item_id: string;
  variant_group: string; // e.g. 'Size', 'Sauce', 'Style'
  variant_name: string;
  price_delta: number; // +/- from base price
}

export interface ItemAddon {
  id: string;
  menu_item_id: string;
  addon_name: string;
  price: number;
}

export interface Order {
  id: string;
  table_id: number;
  status: OrderStatus;
  total: number;
  notes?: string;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string;
  menu_item_name: string;
  variant_name?: string;
  addons?: string[];
  quantity: number;
  price: number;
  notes?: string;
}

// Cart types
export interface CartItem {
  id: string; // unique cart item id
  menuItemId: string;
  name: string;
  image: string;
  price: number; // final calculated price
  basePrice: number;
  variant?: { group: string; name: string; priceDelta: number };
  addons: { name: string; price: number }[];
  quantity: number;
  notes: string;
}

export interface CartState {
  items: CartItem[];
  tableNumber: number | null;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateNotes: (id: string, notes: string) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

// Upsell types
export interface UpsellRule {
  triggerCategory: string;
  triggerKeywords: string[];
  suggestions: {
    itemId: string;
    name: string;
    image: string;
    price: number;
    reason: string;
  }[];
}

// Analytics types
export interface AnalyticsData {
  todayRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  topSellingItems: { name: string; count: number; revenue: number }[];
  peakHours: { hour: number; orders: number }[];
  revenueByDay: { date: string; revenue: number }[];
}
