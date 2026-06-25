'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Search,
  Clock,
  Plus,
  X,
  Save,
  Trash2,
  Edit3,
  AlertTriangle,
} from 'lucide-react';
import { MenuItem } from '@/lib/types';
import { formatPrice, cn } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

const badgeLabels: Record<string, { label: string; color: string }> = {
  bestseller: { label: 'Bestseller', color: 'text-[#FFD700] bg-[#FFD700]/10' },
  hot: { label: 'Hot', color: 'text-[#E63946] bg-[#E63946]/10' },
  most_ordered: { label: 'Most Ordered', color: 'text-[#4CAF50] bg-[#4CAF50]/10' },
  chef_pick: { label: "Chef's Pick", color: 'text-[#D4A373] bg-[#D4A373]/10' },
};

const BADGE_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'bestseller', label: '★ Bestseller' },
  { value: 'hot', label: '🔥 Hot' },
  { value: 'most_ordered', label: '📈 Most Ordered' },
  { value: 'chef_pick', label: "👨‍🍳 Chef's Pick" },
];

interface EditFormData {
  id: string;
  name: string;
  description: string;
  price: number;
  prep_time: number;
  category_id: string;
  is_veg: boolean;
  is_active: boolean;
  badge: string;
  image_url: string;
}

export default function MenuManagementPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Modal states
  const [editItem, setEditItem] = useState<EditFormData | null>(null);
  const [isAddMode, setIsAddMode] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    fetch('/api/menu')
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredCategories = CATEGORIES.filter((c) => c.id !== 'recommended');

  const filteredItems = useMemo(() => {
    let result = items;
    if (activeCategory !== 'all') {
      result = result.filter((item) => item.category_id === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [items, activeCategory, search]);

  const toggleActive = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, is_active: !item.is_active } : item
      )
    );
  }, []);

  const getCategoryName = useCallback((categoryId: string) => {
    const cat = CATEGORIES.find((c) => c.id === categoryId);
    return cat?.name ?? categoryId;
  }, []);

  const openEditModal = useCallback((item: MenuItem) => {
    setEditItem({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      prep_time: item.prep_time,
      category_id: item.category_id,
      is_veg: item.is_veg,
      is_active: item.is_active,
      badge: item.badge || '',
      image_url: item.image_url,
    });
    setIsAddMode(false);
  }, []);

  const openAddModal = useCallback(() => {
    setEditItem({
      id: `new-${Date.now()}`,
      name: '',
      description: '',
      price: 0,
      prep_time: 10,
      category_id: filteredCategories[0]?.id || '',
      is_veg: true,
      is_active: true,
      badge: '',
      image_url: '/images/food/pizza.png',
    });
    setIsAddMode(true);
  }, [filteredCategories]);

  const handleSave = useCallback(() => {
    if (!editItem) return;
    setSaveStatus('saving');

    // Simulate save delay
    setTimeout(() => {
      if (isAddMode) {
        const newItem: MenuItem = {
          id: editItem.id,
          name: editItem.name,
          description: editItem.description,
          price: editItem.price,
          prep_time: editItem.prep_time,
          category_id: editItem.category_id,
          image_url: editItem.image_url,
          is_veg: editItem.is_veg,
          is_signature: false,
          is_active: editItem.is_active,
          badge: (editItem.badge || null) as MenuItem['badge'],
        };
        setItems((prev) => [newItem, ...prev]);
      } else {
        setItems((prev) =>
          prev.map((item) =>
            item.id === editItem.id
              ? {
                  ...item,
                  name: editItem.name,
                  description: editItem.description,
                  price: editItem.price,
                  prep_time: editItem.prep_time,
                  category_id: editItem.category_id,
                  is_veg: editItem.is_veg,
                  is_active: editItem.is_active,
                  badge: (editItem.badge || null) as MenuItem['badge'],
                  image_url: editItem.image_url,
                }
              : item
          )
        );
      }
      setSaveStatus('saved');
      setTimeout(() => {
        setEditItem(null);
        setSaveStatus('idle');
      }, 600);
    }, 500);
  }, [editItem, isAddMode]);

  const handleDelete = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setShowDeleteConfirm(null);
    setEditItem(null);
  }, []);

  // Stats
  const totalItems = items.length;
  const activeItems = items.filter((i) => i.is_active).length;
  const vegItems = items.filter((i) => i.is_veg).length;

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-lg font-semibold text-white">Menu Items</h2>
          <p className="text-sm text-[#BDBDBD]">
            {totalItems} total · {activeItems} active · {vegItems} veg
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#BDBDBD]" />
            <input
              type="text"
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:outline-none focus:border-[#D4A373]/50 focus:ring-1 focus:ring-[#D4A373]/25 transition-all"
            />
          </div>

          {/* Add Item Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={openAddModal}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E63946] hover:bg-[#C62828] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#E63946]/20 whitespace-nowrap"
          >
            <Plus size={16} />
            Add Item
          </motion.button>
        </div>
      </motion.div>

      {/* Category Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="flex gap-5 md:gap-6 overflow-x-auto pb-4 scrollbar-hide mb-6"
      >
        <button
          onClick={() => setActiveCategory('all')}
          className={cn(
            'px-5 py-2.5 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium whitespace-nowrap transition-all',
            activeCategory === 'all'
              ? 'bg-[#D4A373]/15 text-[#D4A373]'
              : 'bg-white/5 text-[#BDBDBD] hover:text-white hover:bg-white/10'
          )}
        >
          All
        </button>
        {filteredCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              'flex items-center gap-2.5 px-5 py-2.5 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium whitespace-nowrap transition-all',
              activeCategory === cat.id
                ? 'bg-[#D4A373]/15 text-[#D4A373]'
                : 'bg-white/5 text-[#BDBDBD] hover:text-white hover:bg-white/10'
            )}
          >
            <span>{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </motion.div>

      {/* Items Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="rounded-2xl border border-white/5 overflow-hidden"
      >
        {/* Table Header */}
        <div className="hidden md:grid md:grid-cols-[56px_1fr_140px_80px_80px_80px_64px] gap-4 items-center px-5 py-4 bg-white/[0.03] border-b border-white/5 text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]/60">
          <span />
          <span>Item</span>
          <span>Category</span>
          <span>Price</span>
          <span>Prep</span>
          <span>Variants</span>
          <span className="text-center">Active</span>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-white/5">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-[#D4A373]/30 border-t-[#D4A373] rounded-full animate-spin" />
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-[#BDBDBD] font-medium">No items found</p>
              <p className="text-sm text-[#BDBDBD]/50 mt-1">Try adjusting your search or filter</p>
            </div>
          ) : (
            filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.02 }}
                className={cn(
                  'grid grid-cols-1 md:grid-cols-[56px_1fr_140px_80px_80px_80px_64px] gap-4 md:gap-6 items-center px-5 py-5 md:py-6 transition-colors hover:bg-white/[0.03] cursor-pointer group',
                  idx % 2 === 1 && 'bg-white/[0.015]',
                  !item.is_active && 'opacity-50'
                )}
                onClick={() => openEditModal(item)}
              >
                {/* Thumbnail */}
                <div className="hidden md:flex items-center justify-center w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-white/5">
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    width={44}
                    height={44}
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Name + desc */}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {/* Mobile thumbnail */}
                    <div className="md:hidden w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-white/5">
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        width={40}
                        height={40}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    {/* Veg/Non-veg indicator */}
                    <span
                      className={cn(
                        'shrink-0 w-3.5 h-3.5 border-2 rounded-sm flex items-center justify-center',
                        item.is_veg
                          ? 'border-[#4CAF50]'
                          : 'border-[#E63946]'
                      )}
                    >
                      <span
                        className={cn(
                          'w-1.5 h-1.5 rounded-full',
                          item.is_veg ? 'bg-[#4CAF50]' : 'bg-[#E63946]'
                        )}
                      />
                    </span>
                    <span className="text-sm font-medium text-white truncate">
                      {item.name}
                    </span>
                    {item.badge && badgeLabels[item.badge] && (
                      <span
                        className={cn(
                          'hidden sm:inline-flex px-1.5 py-0.5 rounded text-[10px] font-semibold',
                          badgeLabels[item.badge].color
                        )}
                      >
                        {badgeLabels[item.badge].label}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#BDBDBD]/60 truncate mt-0.5 ml-5.5">
                    {item.description}
                  </p>
                </div>

                {/* Category */}
                <span className="hidden md:block text-xs text-[#BDBDBD] truncate">
                  {getCategoryName(item.category_id)}
                </span>

                {/* Price */}
                <span className="text-sm font-semibold text-[#D4A373]">
                  {formatPrice(item.price)}
                </span>

                {/* Prep time */}
                <span className="hidden md:flex items-center gap-1 text-xs text-[#BDBDBD]">
                  <Clock size={12} />
                  {item.prep_time}m
                </span>

                {/* Variants count */}
                <span className="hidden md:block text-xs text-[#BDBDBD]">
                  {item.variants && item.variants.length > 0 ? (
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[#D4A373]">
                      {item.variants.length} options
                    </span>
                  ) : (
                    <span className="text-[#BDBDBD]/30">—</span>
                  )}
                </span>

                {/* Toggle */}
                <div className="flex justify-center" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => toggleActive(item.id)}
                    className={cn(
                      'relative w-10 h-5.5 rounded-full transition-colors duration-200',
                      item.is_active ? 'bg-[#4CAF50]' : 'bg-white/10'
                    )}
                    aria-label={`Toggle ${item.name}`}
                  >
                    <motion.span
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className={cn(
                        'absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm',
                        item.is_active ? 'left-[calc(100%-20px)]' : 'left-0.5'
                      )}
                    />
                  </button>
                </div>

                {/* Edit icon on hover — desktop */}
                <div className="hidden md:flex absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Edit3 size={14} className="text-[#D4A373]" />
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      {/* ─── Edit / Add Item Modal ─── */}
      <AnimatePresence>
        {editItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setEditItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[560px] md:max-h-[85vh] z-50 bg-[#1E1E1E] rounded-2xl border border-white/10 shadow-2xl overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#1E1E1E]">
                <h3 className="text-lg font-semibold text-white">
                  {isAddMode ? 'Add New Item' : 'Edit Item'}
                </h3>
                <button
                  onClick={() => setEditItem(null)}
                  className="p-2 rounded-lg text-[#BDBDBD] hover:text-white hover:bg-white/5 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="px-6 py-6 space-y-6">
                {/* Preview */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 shrink-0">
                    <Image
                      src={editItem.image_url}
                      alt={editItem.name || 'Preview'}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {editItem.name || 'New Item'}
                    </p>
                    <p className="text-xs text-[#BDBDBD]/60 truncate">
                      {editItem.description || 'Add a description...'}
                    </p>
                    <p className="text-sm font-semibold text-[#D4A373] mt-1">
                      {formatPrice(editItem.price)}
                    </p>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-medium text-[#BDBDBD] mb-1.5">
                    Item Name
                  </label>
                  <input
                    type="text"
                    value={editItem.name}
                    onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
                    placeholder="e.g. Classic Chicken Burger"
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-[#BDBDBD]/30 focus:outline-none focus:border-[#D4A373]/50 focus:ring-1 focus:ring-[#D4A373]/25 transition-all"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-medium text-[#BDBDBD] mb-1.5">
                    Description
                  </label>
                  <textarea
                    value={editItem.description}
                    onChange={(e) => setEditItem({ ...editItem, description: e.target.value })}
                    placeholder="Brief description of the item..."
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-[#BDBDBD]/30 focus:outline-none focus:border-[#D4A373]/50 focus:ring-1 focus:ring-[#D4A373]/25 transition-all resize-none"
                  />
                </div>

                {/* Price + Prep Time Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <div>
                    <label className="block text-xs font-medium text-[#BDBDBD] mb-1.5">
                      Price (₹)
                    </label>
                    <input
                      type="number"
                      value={editItem.price}
                      onChange={(e) => setEditItem({ ...editItem, price: Number(e.target.value) })}
                      min={0}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A373]/50 focus:ring-1 focus:ring-[#D4A373]/25 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#BDBDBD] mb-1.5">
                      Prep Time (min)
                    </label>
                    <input
                      type="number"
                      value={editItem.prep_time}
                      onChange={(e) => setEditItem({ ...editItem, prep_time: Number(e.target.value) })}
                      min={1}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A373]/50 focus:ring-1 focus:ring-[#D4A373]/25 transition-all"
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-medium text-[#BDBDBD] mb-1.5">
                    Category
                  </label>
                  <select
                    value={editItem.category_id}
                    onChange={(e) => setEditItem({ ...editItem, category_id: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A373]/50 focus:ring-1 focus:ring-[#D4A373]/25 transition-all appearance-none"
                  >
                    {filteredCategories.map((cat) => (
                      <option key={cat.id} value={cat.id} className="bg-[#1E1E1E]">
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Badge */}
                <div>
                  <label className="block text-xs font-medium text-[#BDBDBD] mb-1.5">
                    Badge
                  </label>
                  <select
                    value={editItem.badge}
                    onChange={(e) => setEditItem({ ...editItem, badge: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A373]/50 focus:ring-1 focus:ring-[#D4A373]/25 transition-all appearance-none"
                  >
                    {BADGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-[#1E1E1E]">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Toggles Row */}
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <button
                      type="button"
                      onClick={() => setEditItem({ ...editItem, is_veg: !editItem.is_veg })}
                      className={cn(
                        'relative w-10 h-5.5 rounded-full transition-colors duration-200',
                        editItem.is_veg ? 'bg-[#4CAF50]' : 'bg-white/10'
                      )}
                    >
                      <motion.span
                        layout
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className={cn(
                          'absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm',
                          editItem.is_veg ? 'left-[calc(100%-20px)]' : 'left-0.5'
                        )}
                      />
                    </button>
                    <span className="text-sm text-[#BDBDBD]">Vegetarian</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <button
                      type="button"
                      onClick={() => setEditItem({ ...editItem, is_active: !editItem.is_active })}
                      className={cn(
                        'relative w-10 h-5.5 rounded-full transition-colors duration-200',
                        editItem.is_active ? 'bg-[#4CAF50]' : 'bg-white/10'
                      )}
                    >
                      <motion.span
                        layout
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className={cn(
                          'absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm',
                          editItem.is_active ? 'left-[calc(100%-20px)]' : 'left-0.5'
                        )}
                      />
                    </button>
                    <span className="text-sm text-[#BDBDBD]">Active</span>
                  </label>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 flex items-center justify-between px-6 py-4 border-t border-white/5 bg-[#1E1E1E]">
                {!isAddMode ? (
                  <button
                    onClick={() => setShowDeleteConfirm(editItem.id)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#E63946] hover:bg-[#E63946]/10 transition-colors"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setEditItem(null)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-[#BDBDBD] hover:text-white hover:bg-white/5 transition-all"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    disabled={saveStatus === 'saving' || !editItem.name.trim()}
                    className={cn(
                      'flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all',
                      saveStatus === 'saved'
                        ? 'bg-[#4CAF50] text-white'
                        : 'bg-[#D4A373] text-[#121212] hover:bg-[#E8C49A] disabled:opacity-50 disabled:cursor-not-allowed'
                    )}
                  >
                    {saveStatus === 'saving' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#121212]/30 border-t-[#121212] rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : saveStatus === 'saved' ? (
                      <>
                        <Save size={16} />
                        Saved!
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        {isAddMode ? 'Add Item' : 'Save Changes'}
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ─── Delete Confirmation ─── */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              onClick={() => setShowDeleteConfirm(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] w-[380px] bg-[#1E1E1E] rounded-2xl border border-white/10 shadow-2xl p-6"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#E63946]/10 flex items-center justify-center mb-4">
                  <AlertTriangle size={28} className="text-[#E63946]" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Delete Item?</h3>
                <p className="text-sm text-[#BDBDBD] mb-6">
                  This action cannot be undone. The item will be permanently removed from the menu.
                </p>
                <div className="flex gap-3 w-full">
                  <button
                    onClick={() => setShowDeleteConfirm(null)}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 text-sm font-medium text-[#BDBDBD] hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDelete(showDeleteConfirm)}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-[#E63946] text-sm font-semibold text-white hover:bg-[#C62828] transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
