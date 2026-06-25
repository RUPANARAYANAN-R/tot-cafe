'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, Minus, Plus, Clock, MessageSquare, ChevronRight } from 'lucide-react';
import { formatPrice, formatTime } from '@/lib/utils';
import type { MenuItem, ItemVariant, ItemAddon, CartItem } from '@/lib/types';

interface ProductModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export default function ProductModal({ item, isOpen, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<ItemVariant | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<ItemAddon[]>([]);
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  // Group variants by variant_group
  const variantGroups = useMemo(() => {
    if (!item?.variants?.length) return {};
    return item.variants.reduce((groups, variant) => {
      const group = variant.variant_group;
      if (!groups[group]) groups[group] = [];
      groups[group].push(variant);
      return groups;
    }, {} as Record<string, ItemVariant[]>);
  }, [item?.variants]);

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedAddons([]);
      setNotes('');
      setShowNotes(false);
      // Auto-select first variant of each group
      if (item.variants?.length) {
        const groups = item.variants.reduce((g, v) => {
          if (!g[v.variant_group]) g[v.variant_group] = v;
          return g;
        }, {} as Record<string, ItemVariant>);
        const firstVariant = Object.values(groups)[0] || null;
        setSelectedVariant(firstVariant);
      } else {
        setSelectedVariant(null);
      }
    }
  }, [item]);

  const calculatePrice = useMemo(() => {
    if (!item) return 0;
    let price = item.price;
    if (selectedVariant) price += selectedVariant.price_delta;
    selectedAddons.forEach((addon) => {
      price += addon.price;
    });
    return price * quantity;
  }, [item, selectedVariant, selectedAddons, quantity]);

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    let price = item.price;
    if (selectedVariant) price += selectedVariant.price_delta;
    selectedAddons.forEach((addon) => {
      price += addon.price;
    });
    return price;
  }, [item, selectedVariant, selectedAddons]);

  const toggleAddon = (addon: ItemAddon) => {
    setSelectedAddons((prev) =>
      prev.find((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const handleAdd = () => {
    if (!item) return;
    const cartItem: CartItem = {
      id: `${item.id}-${selectedVariant?.id || 'base'}-${Date.now()}`,
      menuItemId: item.id,
      name: item.name,
      image: item.image_url,
      price: unitPrice,
      basePrice: item.price,
      variant: selectedVariant
        ? {
            group: selectedVariant.variant_group,
            name: selectedVariant.variant_name,
            priceDelta: selectedVariant.price_delta,
          }
        : undefined,
      addons: selectedAddons.map((a) => ({ name: a.addon_name, price: a.price })),
      quantity,
      notes,
    };
    onAddToCart(cartItem);
    onClose();
  };

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal - Bottom Sheet on Mobile, Centered on Desktop */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 w-full md:max-w-lg md:rounded-2xl"
          >
            <div className="bg-card rounded-t-3xl md:rounded-2xl max-h-[90vh] overflow-y-auto">
              {/* Drag Handle (Mobile) */}
              <div className="flex justify-center pt-3 md:hidden">
                <div className="w-10 h-1 bg-border-light rounded-full" />
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white" />
              </button>

              {/* Image */}
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={item.image_url}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover md:rounded-t-2xl"
                />
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card to-transparent" />

                {/* Veg/NonVeg */}
                <div className="absolute top-4 left-4">
                  <div className={item.is_veg ? 'veg-indicator' : 'nonveg-indicator'} />
                </div>
              </div>

              {/* Content */}
              <div className="px-5 pb-6 -mt-4 relative">
                {/* Name & Description */}
                <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white mb-1">
                  {item.name}
                </h2>
                <p className="text-sm text-muted mb-1">{item.description}</p>

                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    {formatPrice(item.price)}
                  </span>
                  <div className="flex items-center gap-1 text-muted-dark">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-xs">{formatTime(item.prep_time)}</span>
                  </div>
                </div>

                {/* Variant Groups */}
                {Object.entries(variantGroups).map(([group, variants]) => (
                  <div key={group} className="mb-4">
                    <h3 className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white mb-2.5">
                      Choose {group}
                      <span className="text-xs text-muted ml-2 font-normal">Required</span>
                    </h3>
                    <div className="space-y-2">
                      {variants.map((variant) => (
                        <button
                          key={variant.id}
                          onClick={() => setSelectedVariant(variant)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-200 ${
                            selectedVariant?.id === variant.id
                              ? 'border-gold bg-gold/10'
                              : 'border-border bg-surface hover:border-border-light'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                selectedVariant?.id === variant.id
                                  ? 'border-gold'
                                  : 'border-muted-dark'
                              }`}
                            >
                              {selectedVariant?.id === variant.id && (
                                <div className="w-2.5 h-2.5 rounded-full bg-gold" />
                              )}
                            </div>
                            <span className="text-sm text-white">{variant.variant_name}</span>
                          </div>
                          {variant.price_delta !== 0 && (
                            <span className="text-sm text-gold">
                              {variant.price_delta > 0 ? '+' : ''}{formatPrice(variant.price_delta)}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Add-ons */}
                {item.addons && item.addons.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white mb-2.5">
                      Add Extra
                      <span className="text-xs text-muted ml-2 font-normal">Optional</span>
                    </h3>
                    <div className="space-y-2">
                      {item.addons.map((addon) => {
                        const isSelected = selectedAddons.find((a) => a.id === addon.id);
                        return (
                          <button
                            key={addon.id}
                            onClick={() => toggleAddon(addon)}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-200 ${
                              isSelected
                                ? 'border-gold bg-gold/10'
                                : 'border-border bg-surface hover:border-border-light'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                                  isSelected ? 'border-gold bg-gold' : 'border-muted-dark'
                                }`}
                              >
                                {isSelected && (
                                  <svg
                                    className="w-3 h-3 text-background"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={3}
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M5 13l4 4L19 7"
                                    />
                                  </svg>
                                )}
                              </div>
                              <span className="text-sm text-white">{addon.addon_name}</span>
                            </div>
                            <span className="text-sm text-gold">+{formatPrice(addon.price)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Notes */}
                <div className="mb-5">
                  {!showNotes ? (
                    <button
                      onClick={() => setShowNotes(true)}
                      className="flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Add special instructions</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                    >
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g., less spicy, extra cheese, no onion..."
                        rows={2}
                        className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-dark focus:border-gold outline-none resize-none"
                      />
                    </motion.div>
                  )}
                </div>

                {/* Quantity + Add Button */}
                <div className="flex items-center gap-4">
                  {/* Quantity */}
                  <div className="flex items-center gap-3 bg-surface rounded-xl border border-border px-2 py-1">
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-card flex items-center justify-center text-white hover:bg-card-hover transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </motion.button>
                    <span className="w-6 text-center font-semibold text-white">
                      {quantity}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-card flex items-center justify-center text-white hover:bg-card-hover transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.button>
                  </div>

                  {/* Add to Cart */}
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAdd}
                    className="flex-1 btn-primary py-3.5 rounded-xl text-base"
                  >
                    Add — {formatPrice(calculatePrice)}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
