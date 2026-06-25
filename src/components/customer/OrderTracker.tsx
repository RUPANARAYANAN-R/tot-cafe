'use client';

import { motion } from 'framer-motion';
import { Clock, CheckCircle, Flame, Bell, UtensilsCrossed, Package } from 'lucide-react';
import type { OrderStatus } from '@/lib/types';
import { ORDER_STATUSES } from '@/lib/constants';

interface OrderTrackerProps {
  currentStatus: OrderStatus;
  orderId: string;
  tableNumber: number;
  total: number;
  createdAt: string;
}

const statusIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  pending: Clock,
  accepted: CheckCircle,
  cooking: Flame,
  ready: Bell,
  served: UtensilsCrossed,
};

export default function OrderTracker({
  currentStatus,
  orderId,
  tableNumber,
  total,
  createdAt,
}: OrderTrackerProps) {
  const currentIndex = ORDER_STATUSES.findIndex((s) => s.key === currentStatus);

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Order Info */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-4"
        >
          <Package className="w-8 h-8 text-gold" />
        </motion.div>
        <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white mb-1">
          Order {orderId}
        </h2>
        <p className="text-sm text-muted">Table {tableNumber}</p>
      </div>

      {/* Status Stepper */}
      <div className="relative px-6">
        {ORDER_STATUSES.map((status, index) => {
          const Icon = statusIcons[status.key] || Clock;
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const isLast = index === ORDER_STATUSES.length - 1;

          return (
            <div key={status.key} className="relative flex items-start gap-4">
              {/* Line */}
              {!isLast && (
                <div className="absolute left-5 top-10 w-0.5 h-12 -translate-x-1/2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: isCompleted ? '100%' : '0%' }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="w-full bg-gold rounded-full"
                    style={{ position: 'absolute', top: 0 }}
                  />
                  <div className="w-full h-full bg-border rounded-full" />
                </div>
              )}

              {/* Icon Circle */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.15 }}
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-500 ${
                  isCurrent
                    ? 'bg-gold shadow-lg shadow-gold/30'
                    : isCompleted
                    ? 'bg-gold/20 border-2 border-gold'
                    : 'bg-surface border-2 border-border'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isCurrent
                      ? 'text-background'
                      : isCompleted
                      ? 'text-gold'
                      : 'text-muted-dark'
                  }`}
                />
                {isCurrent && (
                  <motion.div
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full border-2 border-gold/30"
                  />
                )}
              </motion.div>

              {/* Text */}
              <div className={`pb-12 ${isLast ? 'pb-0' : ''}`}>
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                  className={`font-[family-name:var(--font-heading)] font-semibold text-sm ${
                    isCurrent
                      ? 'text-gold'
                      : isCompleted
                      ? 'text-white'
                      : 'text-muted-dark'
                  }`}
                >
                  {status.label}
                </motion.p>
                {isCurrent && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-muted mt-1"
                  >
                    {currentStatus === 'pending' && 'Waiting for the kitchen to accept your order...'}
                    {currentStatus === 'accepted' && 'Your order has been accepted!'}
                    {currentStatus === 'cooking' && 'Our chef is preparing your food...'}
                    {currentStatus === 'ready' && 'Your order is ready for pickup!'}
                    {currentStatus === 'served' && 'Enjoy your meal! 🎉'}
                  </motion.p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
