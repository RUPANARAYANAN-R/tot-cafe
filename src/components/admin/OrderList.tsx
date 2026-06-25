'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Inbox } from 'lucide-react';
import { Order, OrderStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import OrderCard from './OrderCard';

const TABS: { key: OrderStatus; label: string; dotColor: string }[] = [
  { key: 'pending', label: 'Pending', dotColor: 'bg-[#BDBDBD]' },
  { key: 'accepted', label: 'Accepted', dotColor: 'bg-[#4CAF50]' },
  { key: 'cooking', label: 'Cooking', dotColor: 'bg-[#FF9800]' },
  { key: 'ready', label: 'Ready', dotColor: 'bg-[#D4A373]' },
];

import { useRealtimeOrders } from '@/hooks/useRealtimeOrders';
interface OrderListProps {
  onOrdersLoaded?: (orders: Order[]) => void;
  tableFilter?: number | null;
}

export default function OrderList({ onOrdersLoaded, tableFilter }: OrderListProps) {
  const { orders, loading } = useRealtimeOrders();
  const [activeTab, setActiveTab] = useState<OrderStatus>('pending');
  // We can track last order length to simulate the "flash" when a new pending order arrives
  const [flash, setFlash] = useState(false);
  const [prevPendingCount, setPrevPendingCount] = useState(0);

  // Notify parent of orders for stat calculations
  useEffect(() => {
    onOrdersLoaded?.(orders);
  }, [orders, onOrdersLoaded]);

  // Flash when new pending order arrives
  useEffect(() => {
    const currentPending = orders.filter((o) => o.status === 'pending').length;
    if (currentPending > prevPendingCount) {
      setFlash(true);
      setTimeout(() => setFlash(false), 2000);
    }
    setPrevPendingCount(currentPending);
  }, [orders, prevPendingCount]);

  const handleUpdateStatus = useCallback(
    async (orderId: string, newStatus: OrderStatus) => {
      try {
        await fetch(`/api/orders/${orderId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus }),
        });
      } catch (error) {
        console.error('Failed to update status', error);
      }
    },
    []
  );

  const baseOrders = tableFilter ? orders.filter((o) => o.table_id === tableFilter) : orders;
  const filteredOrders = baseOrders.filter((o) => o.status === activeTab);

  const getCount = (status: OrderStatus) =>
    orders.filter((o) => o.status === status).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={32} className="animate-spin text-[#D4A373]" />
      </div>
    );
  }

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-5 md:gap-6 overflow-x-auto pb-4 scrollbar-hide mb-10">
        {TABS.map((tab) => {
          const count = getCount(tab.key);
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'relative flex items-center gap-2.5 px-5 py-3 md:px-6 md:py-3.5 rounded-xl text-sm md:text-base font-medium whitespace-nowrap transition-all duration-200',
                active
                  ? 'bg-[#D4A373]/15 text-[#D4A373]'
                  : 'bg-white/5 text-[#BDBDBD] hover:bg-white/10 hover:text-white'
              )}
            >
              <span className={cn('w-2 h-2 rounded-full', tab.dotColor)} />
              {tab.label}
              {count > 0 && (
                <span
                  className={cn(
                    'ml-1 px-1.5 py-0.5 rounded-md text-[11px] font-bold',
                    active ? 'bg-[#D4A373]/20 text-[#D4A373]' : 'bg-white/10 text-[#BDBDBD]',
                    tab.key === 'pending' && count > 0 && flash && 'animate-pulse bg-[#E63946]/30 text-[#E63946]'
                  )}
                >
                  {count}
                </span>
              )}
              {active && (
                <motion.div
                  layoutId="order-tab-underline"
                  className="absolute -bottom-1 left-2 right-2 h-[2px] rounded-full bg-[#D4A373]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Order Grid */}
      <AnimatePresence mode="popLayout">
        {filteredOrders.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
              <Inbox size={28} className="text-[#BDBDBD]/50" />
            </div>
            <p className="text-[#BDBDBD] font-medium">No {activeTab} orders</p>
            <p className="text-sm text-[#BDBDBD]/50 mt-1">
              Orders will appear here in real time
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 xl:gap-8 2xl:gap-10">
            {filteredOrders.map((order, idx) => (
              <OrderCard
                key={order.id}
                order={order}
                index={idx}
                onUpdateStatus={handleUpdateStatus}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
