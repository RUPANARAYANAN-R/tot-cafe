'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ChevronDown, Sparkles, Utensils } from 'lucide-react';

interface LandingHeroProps {
  tableNumber: number;
  onStartOrdering: () => void;
}

export default function LandingHero({ tableNumber, onStartOrdering }: LandingHeroProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="relative w-full h-[85vh] min-h-[500px] flex flex-col items-center justify-end overflow-hidden">
      {/* Background Image with Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 20, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero/cafe-interior.png"
            alt="TOT Cafe Interior"
            fill
            className="object-cover"
            priority
            quality={90}
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-background" />
      </div>

      {/* Ambient particles */}
      {mounted && (
        <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-gold/20"
              initial={{
                x: `${Math.random() * 100}%`,
                y: `${60 + Math.random() * 40}%`,
                opacity: 0,
              }}
              animate={{
                y: [`${60 + Math.random() * 40}%`, `${Math.random() * 20}%`],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 6 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pb-12 w-full max-w-lg">
        {/* Logo with glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="mb-6 relative"
        >
          <div className="absolute inset-0 rounded-2xl bg-gold/10 blur-2xl scale-150" />
          <Image
            src="/images/logo.jpeg"
            alt="TOT Cafe"
            width={110}
            height={110}
            className="rounded-2xl shadow-2xl relative z-10"
          />
        </motion.div>

        {/* Welcome Text */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold text-white mb-2"
        >
          Welcome to{' '}
          <span className="text-gradient-gold">TOT Cafe</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-muted text-base md:text-lg mb-2 flex items-center gap-2 justify-center"
        >
          <Utensils className="w-4 h-4 text-gold" />
          Smart Dining Experience
        </motion.p>

        {/* Table Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8 animate-glow-ring"
        >
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm font-semibold text-gold">
            Table {tableNumber}
          </span>
        </motion.div>

        {/* Start Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(230, 57, 70, 0.4)' }}
          whileTap={{ scale: 0.97 }}
          onClick={onStartOrdering}
          className="btn-primary w-full max-w-xs py-4 text-lg rounded-2xl shadow-2xl shadow-primary/30 animate-pulse-glow"
        >
          <Sparkles className="w-5 h-5" />
          Start Ordering
        </motion.button>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-8"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-[11px] text-muted-dark">Scroll to browse</span>
            <ChevronDown className="w-5 h-5 text-muted-dark" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
