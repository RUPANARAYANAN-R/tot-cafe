'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  ChevronRight,
  MapPin,
  Clock,
  Star,
  ArrowRight,
  Utensils,
  ChefHat,
  Flame,
  X,
} from 'lucide-react';
import { menuItems, recommendedItemIds } from '@/data/menu-items';
import { formatPrice } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

const featuredItems = menuItems.filter((item) =>
  recommendedItemIds.slice(0, 6).includes(item.id)
);

const specialOffers = [
  {
    title: 'Family Feast',
    subtitle: 'Full chicken plate + sides + drinks',
    price: 899,
    originalPrice: 1099,
    badge: '🔥 Limited Time',
    gradient: 'from-[#E63946] to-[#FF6B6B]',
    itemId: 'combo-4',
  },
  {
    title: 'Burger Combo',
    subtitle: 'Any burger + fries + drink',
    price: 279,
    originalPrice: 349,
    badge: '⭐ Popular',
    gradient: 'from-[#D4A373] to-[#E8C49A]',
    itemId: 'combo-2',
  },
  {
    title: 'Pizza Combo',
    subtitle: '8" pizza + garlic bread + drink',
    price: 349,
    originalPrice: 429,
    badge: '🍕 Best Value',
    gradient: 'from-[#9C27B0] to-[#BA68C8]',
    itemId: 'combo-3',
  },
];

function getBadgeConfig(badge: string | null | undefined) {
  switch (badge) {
    case 'bestseller':
      return { label: '★ Bestseller', className: 'badge-bestseller' };
    case 'hot':
      return { label: '🔥 Hot', className: 'badge-hot' };
    case 'chef_pick':
      return { label: '👨‍🍳 Chef Pick', className: 'badge-chef-pick' };
    case 'most_ordered':
      return { label: '📈 Most Ordered', className: 'badge-most-ordered' };
    default:
      return null;
  }
}

export default function HomePage() {
  const router = useRouter();
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [particles, setParticles] = useState<any[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // Generate particles on mount
  useEffect(() => {
    setParticles(
      [...Array(20)].map(() => ({
        x: `${Math.random() * 100}%`,
        y: `${Math.random() * 100}%`,
        targetY1: `${50 + Math.random() * 50}%`,
        targetY2: `${Math.random() * 30}%`,
        duration: 5 + Math.random() * 5,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  const handleOrderNow = () => {
    setIsTableModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* ──────────────────── HERO SECTION ──────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center">
        {/* Parallax Background */}
        <motion.div style={{ scale: heroScale }} className="absolute inset-0 z-0">
          <Image
            src="/images/hero/cafe-interior.png"
            alt="TOT Cafe ambiance"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-background" />
        </motion.div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
          {particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-gold/30"
              initial={{
                x: p.x,
                y: p.y,
                opacity: 0,
              }}
              animate={{
                y: [p.targetY1, p.targetY2],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Hero Content — centered */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 w-full px-6 py-24"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="mb-8 relative"
            >
              <div className="absolute inset-0 rounded-2xl bg-gold/10 blur-2xl scale-150" />
              <Image
                src="/images/logo.jpeg"
                alt="TOT Cafe"
                width={100}
                height={100}
                className="rounded-2xl shadow-2xl relative z-10"
              />
            </motion.div>

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm font-medium text-gold">Now Open · Dine In</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-5"
            >
              Welcome to{' '}
              <span className="text-gradient-gold">TOT Cafe</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-lg md:text-xl text-muted/90 mb-10 leading-relaxed max-w-2xl"
            >
              Experience premium dining with our curated menu of gourmet burgers,
              artisan pizzas, and signature chicken plates — all at your fingertips.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mb-10"
            >
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(230, 57, 70, 0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={handleOrderNow}
                className="btn-primary px-10 py-4 text-lg rounded-2xl shadow-2xl shadow-primary/30"
              >
                <Sparkles className="w-5 h-5" />
                Order Now
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>

            {/* Info chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap items-center justify-center gap-6"
            >
              <div className="flex items-center gap-2 text-muted/80 text-sm">
                <MapPin className="w-4 h-4 text-gold" />
                <span>Multiple Locations</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-muted/30 hidden sm:block" />
              <div className="flex items-center gap-2 text-muted/80 text-sm">
                <Clock className="w-4 h-4 text-gold" />
                <span>10 AM - 11 PM</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-muted/30 hidden sm:block" />
              <div className="flex items-center gap-2 text-muted/80 text-sm">
                <Star className="w-4 h-4 text-gold fill-gold" />
                <span>4.8 Rating</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-muted-dark">Scroll to explore</span>
            <div className="w-5 h-8 rounded-full border-2 border-muted-dark/50 flex items-start justify-center p-1">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-gold"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ──────────────────── FEATURED DISHES CAROUSEL ──────────────────── */}
      <section className="relative z-10 -mt-6 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          >
            {featuredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                onClick={handleOrderNow}
                className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-gold/20 transition-all duration-300 cursor-pointer min-w-[260px] sm:min-w-[280px] snap-start flex-shrink-0"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="280px"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[rgba(30,30,30,0.95)] to-transparent" />
                  {item.badge && (
                    <div
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${getBadgeConfig(item.badge)?.className}`}
                    >
                      {getBadgeConfig(item.badge)?.label}
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-[family-name:var(--font-heading)] font-bold text-white text-base">
                    {item.name}
                  </h3>
                  <p className="text-sm text-muted line-clamp-1 mt-1">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-[family-name:var(--font-heading)] font-bold text-lg text-gold">
                      {formatPrice(item.price)}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl gradient-primary text-white text-xs font-semibold">
                      Order
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ──────────────────── FEATURES BAR ──────────────────── */}
      <section className="relative z-10 -mt-1">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6"
          >
            {[
              { icon: Utensils, label: 'Dine In', desc: 'Table ordering' },
              { icon: ChefHat, label: 'Chef Specials', desc: 'Curated daily' },
              { icon: Flame, label: 'Fresh & Hot', desc: 'Made to order' },
              { icon: Sparkles, label: '55+ Dishes', desc: 'Full menu' },
            ].map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass rounded-2xl p-5 flex flex-col items-center text-center border border-white/5 hover:border-gold/20 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-white text-sm">
                  {label}
                </h3>
                <p className="text-xs text-muted-dark mt-1">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ──────────────────── SPECIAL OFFERS ──────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-white mb-2">
              Special <span className="text-gradient-gold">Offers</span>
            </h2>
            <p className="text-muted">Exclusive combos at unbeatable prices</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {specialOffers.map((offer, i) => {
              const item = menuItems.find((m) => m.id === offer.itemId);
              return (
                <motion.div
                  key={offer.itemId}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  onClick={handleOrderNow}
                  className="relative rounded-3xl overflow-hidden cursor-pointer group"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${offer.gradient} opacity-90`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Food image in the background */}
                  {item && (
                    <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500">
                      <Image
                        src={item.image_url}
                        alt={offer.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  )}

                  <div className="relative z-10 p-6 min-h-[200px] flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold text-white mb-3">
                        {offer.badge}
                      </span>
                      <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white mb-1">
                        {offer.title}
                      </h3>
                      <p className="text-white/70 text-sm">{offer.subtitle}</p>
                    </div>
                    <div className="flex items-end justify-between mt-4">
                      <div>
                        <span className="text-white/50 text-sm line-through mr-2">
                          {formatPrice(offer.originalPrice)}
                        </span>
                        <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                          {formatPrice(offer.price)}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center group-hover:bg-white/30 transition-colors">
                        <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────────────────── FEATURED DISHES ──────────────────── */}
      <section className="py-16 px-6 bg-surface/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-10"
          >
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-white mb-2">
                Featured <span className="text-gradient-gold">Dishes</span>
              </h2>
              <p className="text-muted">Our most popular items, handpicked for you</p>
            </div>
            <motion.button
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOrderNow}
              className="hidden md:flex items-center gap-2 text-gold hover:text-gold-light transition-colors font-medium"
            >
              View Full Menu
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {featuredItems.map((item, i) => {
              const badge = getBadgeConfig(item.badge);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -5 }}
                  onClick={handleOrderNow}
                  className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-gold/30 transition-all duration-300 cursor-pointer group shadow-lg shadow-black/20"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                    {badge && (
                      <div
                        className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${badge.className}`}
                      >
                        {badge.label}
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <div className={item.is_veg ? 'veg-indicator' : 'nonveg-indicator'} />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-[family-name:var(--font-heading)] font-semibold text-white mb-1 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-muted line-clamp-2 mb-3">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-heading)] font-bold text-lg text-white">
                        {formatPrice(item.price)}
                      </span>
                      <motion.div
                        whileTap={{ scale: 0.85 }}
                        className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow"
                      >
                        <ArrowRight className="w-5 h-5 text-white" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile - View Full Menu button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="md:hidden flex justify-center mt-8"
          >
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleOrderNow}
              className="flex items-center gap-2 text-gold font-medium"
            >
              View Full Menu
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ──────────────────── CATEGORY SHOWCASE ──────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-white mb-2">
              Explore Our <span className="text-gradient-gold">Menu</span>
            </h2>
            <p className="text-muted">Something for every craving</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {CATEGORIES.filter((c) => c.id !== 'recommended').map((category, i) => {
              const catItems = menuItems.filter((m) => m.category_id === category.id);
              const previewItem = catItems[0];
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -5, scale: 1.03 }}
                  onClick={handleOrderNow}
                  className="relative rounded-2xl overflow-hidden cursor-pointer group aspect-[4/3]"
                >
                  {previewItem && (
                    <Image
                      src={previewItem.image_url}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-colors duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-2xl mb-1 block">{category.icon}</span>
                    <h3 className="font-[family-name:var(--font-heading)] font-bold text-white text-sm md:text-base">
                      {category.name}
                    </h3>
                    <p className="text-xs text-white/60 mt-0.5">{catItems.length} items</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────────────────── CTA SECTION ──────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 gradient-primary opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_70%)]" />

            <div className="relative z-10 text-center py-16 px-8">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur mb-6"
              >
                <Utensils className="w-8 h-8 text-white" />
              </motion.div>

              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Order?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-md mx-auto">
                Tap below to browse our full menu and start your dining experience
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOrderNow}
                className="bg-white text-primary font-[family-name:var(--font-heading)] font-bold px-10 py-4 rounded-2xl text-lg shadow-2xl hover:shadow-white/20 transition-shadow inline-flex items-center gap-3"
              >
                <Sparkles className="w-5 h-5" />
                Start Ordering
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──────────────────── FOOTER ──────────────────── */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.jpeg"
              alt="TOT Cafe"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <div>
              <h4 className="font-[family-name:var(--font-heading)] font-bold text-white text-sm">
                TOT Cafe
              </h4>
              <p className="text-xs text-muted-dark">Smart Dining Experience</p>
            </div>
          </div>
          <p className="text-xs text-muted-dark">
            © {new Date().getFullYear()} TOT Cafe. All rights reserved.
          </p>
        </div>
      </footer>
      {/* ──────────────────── TABLE SELECTION MODAL ──────────────────── */}
      <AnimatePresence>
        {isTableModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsTableModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm bg-[#1E1E1E] rounded-3xl border border-white/10 p-6 shadow-2xl"
            >
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setIsTableModalOpen(false)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="text-center mb-6 mt-2">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white mb-2">
                  Select Your Table
                </h3>
                <p className="text-muted text-sm">
                  Please select your table number to start ordering
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-2">
                {[1, 2, 3, 4].map((table) => (
                  <motion.button
                    key={table}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push(`/order?t=${table}`)}
                    className="flex flex-col items-center justify-center gap-2 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 hover:bg-white/10 transition-colors"
                  >
                    <span className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white">
                      {table}
                    </span>
                    <span className="text-xs text-muted-dark font-medium tracking-wider uppercase">
                      Table
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
