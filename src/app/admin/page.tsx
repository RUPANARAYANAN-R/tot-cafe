'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingCart,
  IndianRupee,
  Users,
  Receipt,
  Filter,
} from 'lucide-react';
import { Order } from '@/lib/types';
import { formatPrice, cn } from '@/lib/utils';
import { TABLE_COUNT } from '@/lib/constants';
import RevenueCard from '@/components/admin/RevenueCard';
import OrderList from '@/components/admin/OrderList';

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [tableFilter, setTableFilter] = useState<number | null>(null);

  const handleOrdersLoaded = useCallback((loadedOrders: Order[]) => {
    setOrders(loadedOrders);
  }, []);

  // Calculate stats from orders
  const todayOrders = orders.length;
  const todayRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeTables = new Set(
    orders.filter((o) => o.status !== 'served').map((o) => o.table_id)
  ).size;
  const avgOrderValue = todayOrders > 0 ? Math.round(todayRevenue / todayOrders) : 0;

  // Order status counts
  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const cookingCount = orders.filter((o) => o.status === 'cooking').length;
  const readyCount = orders.filter((o) => o.status === 'ready').length;
  const servedCount = orders.filter((o) => o.status === 'served').length;

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6"
      >
        <RevenueCard
          title="Today's Orders"
          value={todayOrders.toString()}
          icon={ShoppingCart}
          iconColor="text-[#E63946]"
          iconBg="bg-[#E63946]/10"
          trend="up"
          trendValue="+12%"
        />
        <RevenueCard
          title="Today's Revenue"
          value={formatPrice(todayRevenue)}
          icon={IndianRupee}
          iconColor="text-[#4CAF50]"
          iconBg="bg-[#4CAF50]/10"
          trend="up"
          trendValue="+8%"
        />
        <RevenueCard
          title="Active Tables"
          value={`${activeTables} / ${TABLE_COUNT}`}
          icon={Users}
          iconColor="text-[#D4A373]"
          iconBg="bg-[#D4A373]/10"
          trend="neutral"
        />
        <RevenueCard
          title="Avg Order Value"
          value={formatPrice(avgOrderValue)}
          icon={Receipt}
          iconColor="text-[#9C27B0]"
          iconBg="bg-[#9C27B0]/10"
          trend="up"
          trendValue="+5%"
        />
      </motion.div>

      {/* Order Status Summary Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-5"
      >
        {[
          { label: 'Pending', count: pendingCount, color: 'bg-[#BDBDBD]', textColor: 'text-[#BDBDBD]' },
          { label: 'Cooking', count: cookingCount, color: 'bg-[#FF9800]', textColor: 'text-[#FF9800]' },
          { label: 'Ready', count: readyCount, color: 'bg-[#D4A373]', textColor: 'text-[#D4A373]' },
          { label: 'Served', count: servedCount, color: 'bg-[#4CAF50]', textColor: 'text-[#4CAF50]' },
        ].map(({ label, count, color, textColor }) => (
          <div
            key={label}
            className="flex items-center gap-4 px-5 py-4 lg:px-6 lg:py-5 rounded-xl bg-white/[0.03] border border-white/5"
          >
            <div className={cn('w-3 h-3 rounded-full', color)} />
            <div>
              <p className={cn('text-2xl lg:text-3xl font-bold', textColor)}>{count}</p>
              <p className="text-xs lg:text-sm text-[#BDBDBD]/60 font-medium mt-0.5">{label}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Table Filter */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.12 }}
        className="flex items-center gap-5 flex-wrap"
      >
        <div className="flex items-center gap-2 text-sm text-[#BDBDBD]">
          <Filter size={16} />
          <span className="font-medium">Filter by Table:</span>
        </div>
        <div className="flex gap-4 md:gap-5 overflow-x-auto pb-2 scrollbar-hide ml-1">
          <button
            onClick={() => setTableFilter(null)}
            className={cn(
              'px-5 py-2.5 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium transition-all',
              tableFilter === null
                ? 'bg-[#D4A373]/15 text-[#D4A373]'
                : 'bg-white/5 text-[#BDBDBD] hover:text-white hover:bg-white/10'
            )}
          >
            All
          </button>
          {Array.from({ length: TABLE_COUNT }, (_, i) => i + 1).map((num) => {
            const tableOrders = orders.filter((o) => o.table_id === num && o.status !== 'served').length;
            return (
              <button
                key={num}
                onClick={() => setTableFilter(tableFilter === num ? null : num)}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-medium transition-all whitespace-nowrap',
                  tableFilter === num
                    ? 'bg-[#D4A373]/15 text-[#D4A373]'
                    : 'bg-white/5 text-[#BDBDBD] hover:text-white hover:bg-white/10'
                )}
              >
                Table {num}
                {tableOrders > 0 && (
                  <span className="px-1.5 py-0.5 rounded bg-[#E63946]/20 text-[#E63946] text-[10px] font-bold">
                    {tableOrders}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Order List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      >
        <OrderList onOrdersLoaded={handleOrdersLoaded} tableFilter={tableFilter} />
      </motion.div>
    </div>
  );
}
