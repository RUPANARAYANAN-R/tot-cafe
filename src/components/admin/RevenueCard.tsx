'use client';

import { motion } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RevenueCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export default function RevenueCard({
  title,
  value,
  icon: Icon,
  iconColor = 'text-[#D4A373]',
  iconBg = 'bg-[#D4A373]/10',
  trend = 'neutral',
  trendValue,
}: RevenueCardProps) {
  const trendConfig = {
    up: { icon: TrendingUp, color: 'text-[#4CAF50]', bg: 'bg-[#4CAF50]/10' },
    down: { icon: TrendingDown, color: 'text-[#E63946]', bg: 'bg-[#E63946]/10' },
    neutral: { icon: Minus, color: 'text-[#BDBDBD]', bg: 'bg-white/5' },
  };

  const TrendIcon = trendConfig[trend].icon;

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#1E1E1E] p-6 lg:p-7"
    >
      {/* Subtle glassmorphism gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />

      <div className="relative z-10">
        {/* Top row: icon + trend */}
        <div className="flex items-start justify-between mb-5">
          <div className={cn('flex items-center justify-center w-12 h-12 rounded-xl', iconBg)}>
            <Icon size={22} className={iconColor} />
          </div>

          {trendValue && (
            <span
              className={cn(
                'flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold',
                trendConfig[trend].bg,
                trendConfig[trend].color
              )}
            >
              <TrendIcon size={12} />
              {trendValue}
            </span>
          )}
        </div>

        {/* Value */}
        <p className="text-2xl lg:text-3xl font-bold text-white tracking-tight">{value}</p>

        {/* Title */}
        <p className="text-sm text-[#BDBDBD] mt-1.5">{title}</p>
      </div>
    </motion.div>
  );
}
