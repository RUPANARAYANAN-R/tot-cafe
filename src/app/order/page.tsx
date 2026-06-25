'use client';

import { useState, useMemo, useCallback, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import LandingHero from '@/components/customer/LandingHero';
import CategoryBar from '@/components/customer/CategoryBar';
import SearchBar from '@/components/customer/SearchBar';
import FoodGrid from '@/components/customer/FoodGrid';
import RecommendedSection from '@/components/customer/RecommendedSection';
import ProductModal from '@/components/customer/ProductModal';
import Cart from '@/components/customer/Cart';
import UpsellBanner from '@/components/customer/UpsellBanner';
import { menuItems } from '@/data/menu-items';
import { CATEGORIES } from '@/lib/constants';
import type { MenuItem, CartItem } from '@/lib/types';

function OrderPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tableNumber = parseInt(searchParams.get('t') || '1', 10);

  const [showHero, setShowHero] = useState(true);
  const [activeCategory, setActiveCategory] = useState('recommended');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tot-cart');
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch { /* ignore */ }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('tot-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Get recommended items
  const recommendedItems = useMemo(
    () => menuItems.filter((item) => item.badge != null),
    []
  );

  // Filter items by category and search
  const filteredItems = useMemo(() => {
    let items = menuItems;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          CATEGORIES.find((c) => c.id === item.category_id)
            ?.name.toLowerCase()
            .includes(q)
      );
    }

    return items;
  }, [searchQuery]);

  // Group items by category
  const itemsByCategory = useMemo(() => {
    const grouped: Record<string, MenuItem[]> = {};
    for (const category of CATEGORIES) {
      if (category.id === 'recommended') continue;
      grouped[category.id] = filteredItems.filter(
        (item) => item.category_id === category.id
      );
    }
    return grouped;
  }, [filteredItems]);

  // Active category items
  const activeItems = useMemo(() => {
    if (activeCategory === 'recommended') return recommendedItems;
    if (searchQuery) return filteredItems;
    return itemsByCategory[activeCategory] || [];
  }, [activeCategory, recommendedItems, filteredItems, itemsByCategory, searchQuery]);

  const handleStartOrdering = () => {
    setShowHero(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = useCallback((slug: string) => {
    setActiveCategory(slug);
    setSearchQuery('');
    // Scroll to section
    if (slug !== 'recommended') {
      const section = document.getElementById(`section-${slug}`);
      if (section) {
        const headerOffset = 120; // height of sticky nav
        const elementPosition = section.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementPosition - headerOffset, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (query) {
      setActiveCategory('recommended'); // Show all during search
    }
  }, []);

  const handleAddItem = useCallback((item: MenuItem) => {
    if (item.variants && item.variants.length > 0) {
      setSelectedItem(item);
      setIsModalOpen(true);
    } else {
      // Add directly to cart without modal
      const cartItem: CartItem = {
        id: `${item.id}-${Date.now()}`,
        menuItemId: item.id,
        name: item.name,
        image: item.image_url,
        price: item.price,
        basePrice: item.price,
        addons: [],
        quantity: 1,
        notes: '',
      };
      setCartItems((prev) => {
        const existing = prev.find(
          (ci) => ci.menuItemId === item.id && !ci.variant && ci.addons.length === 0
        );
        if (existing) {
          return prev.map((ci) =>
            ci.id === existing.id ? { ...ci, quantity: ci.quantity + 1 } : ci
          );
        }
        return [...prev, cartItem];
      });
    }
  }, []);

  const handleAddToCart = useCallback((cartItem: CartItem) => {
    setCartItems((prev) => [...prev, cartItem]);
  }, []);

  const handleUpdateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleUpsellAdd = useCallback((itemId: string) => {
    const item = menuItems.find((m) => m.id === itemId);
    if (item) {
      handleAddItem(item);
    }
  }, [handleAddItem]);

  const handlePlaceOrder = useCallback(async () => {
    setIsPlacingOrder(true);
    try {
      const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableId: tableNumber,
          items: cartItems.map((item) => ({
            menuItemId: item.menuItemId,
            menuItemName: item.name,
            variantName: item.variant?.name,
            addons: item.addons.map((a) => a.name),
            quantity: item.quantity,
            price: item.price,
            notes: item.notes,
          })),
          total,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setCartItems([]);
        localStorage.removeItem('tot-cart');
        router.push(`/track/${data.id}?t=${tableNumber}`);
      }
    } catch (error) {
      console.error('Order failed:', error);
    } finally {
      setIsPlacingOrder(false);
    }
  }, [cartItems, tableNumber, router]);

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pr-96">
      {/* Landing Hero */}
      <AnimatePresence>
        {showHero && (
          <motion.div
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
          >
            <LandingHero
              tableNumber={tableNumber}
              onStartOrdering={handleStartOrdering}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Fixed Top Navigation ─── */}
      {!showHero && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="fixed top-0 left-0 right-0 z-50 md:right-96"
        >
          {/* Top Header Bar */}
          <div className="glass-heavy border-b border-white/5">
            <div className="flex items-center justify-between px-4 py-3">
              {/* Left: Logo + Title */}
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo.jpeg"
                  alt="TOT Cafe"
                  width={36}
                  height={36}
                  className="rounded-lg"
                />
                <div>
                  <h1 className="font-[family-name:var(--font-heading)] text-base font-bold text-white leading-tight">
                    TOT Cafe
                  </h1>
                  <p className="text-[11px] text-muted-dark leading-tight">
                    Smart Dining Experience
                  </p>
                </div>
              </div>

              {/* Right: Table Badge + Cart indicator (mobile) */}
              <div className="flex items-center gap-3">
                {/* Cart count — mobile only */}
                {itemCount > 0 && (
                  <div className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/15">
                    <span className="text-xs font-bold text-primary">
                      {itemCount} item{itemCount !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span className="text-xs font-semibold text-gold">
                    Table {tableNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Category Bar — pinned below header */}
            <CategoryBar
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </motion.div>
      )}

      {/* Menu Content */}
      <div className={showHero ? '' : 'pt-[120px]'}>
        {/* Search */}
        {!showHero && (
          <div className="mt-2">
            <SearchBar
              onSearch={handleSearch}
              resultCount={searchQuery ? filteredItems.length : undefined}
            />
          </div>
        )}

        {/* Upsell Banner */}
        {cartItems.length > 0 && (
          <UpsellBanner
            cartItems={cartItems}
            onAddItem={handleUpsellAdd}
          />
        )}

        {/* Content */}
        {searchQuery ? (
          // Search Results
          <div className="mt-2">
            <FoodGrid items={filteredItems} onAddItem={handleAddItem} />
          </div>
        ) : activeCategory === 'recommended' ? (
          // Recommended + All Categories
          <div className="space-y-8">
            <RecommendedSection
              items={recommendedItems}
              onItemClick={(item) => {
                setSelectedItem(item);
                setIsModalOpen(true);
              }}
            />

            {CATEGORIES.filter((c) => c.id !== 'recommended').map((category) => {
              const items = itemsByCategory[category.id];
              if (!items || items.length === 0) return null;
              return (
                <div key={category.id} id={`section-${category.id}`}>
                  <div className="flex items-center gap-2 px-4 mb-3">
                    <span className="text-lg">{category.icon}</span>
                    <h2 className="font-[family-name:var(--font-heading)] text-base font-bold text-white">
                      {category.name}
                    </h2>
                    <span className="text-xs text-muted">({items.length})</span>
                  </div>
                  <FoodGrid
                    items={items}
                    onAddItem={handleAddItem}
                    categoryId={category.id}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          // Single Category View
          <div className="mt-2">
            <div className="flex items-center gap-2 px-4 mb-3">
              <span className="text-lg">
                {CATEGORIES.find((c) => c.slug === activeCategory)?.icon}
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-base font-bold text-white">
                {CATEGORIES.find((c) => c.slug === activeCategory)?.name}
              </h2>
              <span className="text-xs text-muted">({activeItems.length})</span>
            </div>
            <FoodGrid items={activeItems} onAddItem={handleAddItem} />
          </div>
        )}

        {/* Bottom Spacer */}
        <div className="h-24" />
      </div>

      {/* Product Modal */}
      <ProductModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedItem(null);
        }}
        onAddToCart={handleAddToCart}
      />

      {/* Cart */}
      <Cart
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
        isPlacingOrder={isPlacingOrder}
      />
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        </div>
      }
    >
      <OrderPageContent />
    </Suspense>
  );
}
