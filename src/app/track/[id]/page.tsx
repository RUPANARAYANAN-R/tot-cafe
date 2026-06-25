'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useRealtimeOrders } from '@/hooks/useRealtimeOrders';
import { Clock, ChefHat, CheckCircle, Bell, ArrowLeft, Loader2 } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import type { OrderStatus } from '@/lib/types';

interface TrackPageProps {
  params: Promise<{ id: string }>;
}

const statusConfig: Record<
  OrderStatus,
  { label: string; description: string; icon: React.ReactNode; color: string; bgColor: string; progress: number }
> = {
  pending: {
    label: 'Order Received',
    description: 'We have received your order and will confirm it shortly.',
    icon: <Clock size={24} />,
    color: 'text-[#BDBDBD]',
    bgColor: 'bg-[#BDBDBD]/10',
    progress: 25,
  },
  accepted: {
    label: 'Order Confirmed',
    description: 'Your order has been confirmed and is next in line.',
    icon: <CheckCircle size={24} />,
    color: 'text-[#4CAF50]',
    bgColor: 'bg-[#4CAF50]/10',
    progress: 50,
  },
  cooking: {
    label: 'Preparing',
    description: 'Our chefs are preparing your delicious meal.',
    icon: <ChefHat size={24} />,
    color: 'text-[#FF9800]',
    bgColor: 'bg-[#FF9800]/10',
    progress: 75,
  },
  ready: {
    label: 'Ready to Serve',
    description: 'Your food is ready and will be served shortly.',
    icon: <Bell size={24} />,
    color: 'text-[#D4A373]',
    bgColor: 'bg-[#D4A373]/10',
    progress: 100,
  },
  served: {
    label: 'Served',
    description: 'Enjoy your meal! Let us know if you need anything else.',
    icon: <CheckCircle size={24} />,
    color: 'text-[#E63946]',
    bgColor: 'bg-[#E63946]/10',
    progress: 100,
  },
};

export default function TrackOrderPage({ params }: TrackPageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const { orders, loading } = useRealtimeOrders({ orderId: resolvedParams.id });

  const order = orders[0];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <Loader2 size={48} className="animate-spin text-gold mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Loading your order...</h2>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
          <Clock className="w-8 h-8 text-muted" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Order Not Found</h2>
        <p className="text-muted mb-8 max-w-sm">
          We couldn't find the order you're looking for. It might have been completed or the link is invalid.
        </p>
        <button
          onClick={() => router.push('/')}
          className="px-6 py-3 rounded-xl gradient-primary text-white font-bold transition-transform hover:scale-105 active:scale-95"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  const currentStatus = statusConfig[order.status];

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Header */}
      <div className="sticky top-0 z-10 glass-heavy border-b border-border/50">
        <div className="flex items-center p-4">
          <button
            onClick={() => router.push(`/order?t=${order.table_id}`)}
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 text-center pr-10">
            <h1 className="font-[family-name:var(--font-heading)] font-bold text-white">
              Order #{order.id.slice(-6).toUpperCase()}
            </h1>
            <p className="text-xs text-gold font-medium">Table {order.table_id}</p>
          </div>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-6 py-8">
        {/* Status Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-3xl p-8 border border-border/50 text-center mb-8 relative overflow-hidden"
        >
          {/* Progress Bar Background */}
          <div className="absolute bottom-0 left-0 h-1.5 bg-white/5 w-full">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${currentStatus.progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full ${order.status === 'served' ? 'bg-[#E63946]' : 'bg-gold'}`}
            />
          </div>

          <div
            className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4 ${currentStatus.bgColor} ${currentStatus.color}`}
          >
            {currentStatus.icon}
          </div>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white mb-2">
            {currentStatus.label}
          </h2>
          <p className="text-sm text-muted max-w-[250px] mx-auto">
            {currentStatus.description}
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl border border-border/50 overflow-hidden"
        >
          <div className="p-4 border-b border-border/50 bg-white/[0.02]">
            <h3 className="font-[family-name:var(--font-heading)] font-semibold text-white">
              Order Summary
            </h3>
          </div>
          
          <div className="p-4 space-y-4">
            {order.items?.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gold font-bold text-sm shrink-0">
                  {item.quantity}x
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-white text-sm line-clamp-1">{item.menu_item_name}</h4>
                  {item.variant_name && (
                    <p className="text-xs text-muted">{item.variant_name}</p>
                  )}
                  {item.addons && item.addons.length > 0 && (
                    <p className="text-[10px] text-muted-dark">+ {item.addons.join(', ')}</p>
                  )}
                </div>
                <div className="text-sm font-semibold text-white shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-border/50 bg-white/[0.02]">
            <div className="flex items-center justify-between">
              <span className="text-muted font-medium">Total Amount</span>
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                {formatPrice(order.total)}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
