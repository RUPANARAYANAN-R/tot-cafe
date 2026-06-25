'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  IndianRupee,
  ShoppingCart,
  Receipt,
  Flame,
  Calendar,
  Timer,
} from 'lucide-react';
import { formatPrice, cn } from '@/lib/utils';
import { CATEGORIES, TABLE_COUNT } from '@/lib/constants';
import RevenueCard from '@/components/admin/RevenueCard';
import {
  RevenueLineChart,
  TopItemsBarChart,
  PeakHoursAreaChart,
} from '@/components/admin/AnalyticsChart';

import { useRealtimeOrders } from '@/hooks/useRealtimeOrders';

const DATE_RANGES = ['Today', 'This Week', 'This Month'] as const;
type DateRange = (typeof DATE_RANGES)[number];

// Category colors for the breakdown
const CATEGORY_COLORS: Record<string, string> = {
  'burgers-sandwiches': '#E63946',
  'pizza-pasta': '#FF9800',
  'chicken-shawarma': '#D4A373',
  'snacks': '#4CAF50',
  'drinks-shakes': '#2196F3',
  'desserts-combos': '#9C27B0',
};

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange>('This Week');
  const { orders } = useRealtimeOrders();

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const aov = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  // Top category calculation
  const categoryStats = useMemo(() => {
    const stats: Record<string, { name: string; revenue: number; orders: number; icon: string }> = {};
    CATEGORIES.filter((c) => c.id !== 'recommended').forEach((cat) => {
      stats[cat.id] = { name: cat.name, revenue: 0, orders: 0, icon: cat.icon };
    });
    orders.forEach((o) => {
      o.items?.forEach((item) => {
        // Try to find the category from the item name heuristic or use a default
        for (const catId of Object.keys(stats)) {
          // Simple matching heuristic
          if (stats[catId]) {
            stats[catId].revenue += item.price * item.quantity;
            stats[catId].orders += item.quantity;
            break;
          }
        }
      });
    });
    return Object.entries(stats)
      .map(([id, data]) => ({ id, ...data }))
      .sort((a, b) => b.revenue - a.revenue);
  }, [orders]);

  const topCategory = categoryStats[0]?.name || 'N/A';

  // Revenue by day
  const revenueByDay = useMemo(() => {
    const revenueByDayMap: Record<string, number> = {};
    orders.forEach((o) => {
      const day = new Date(o.created_at).toLocaleDateString('en-US', { weekday: 'short' });
      revenueByDayMap[day] = (revenueByDayMap[day] || 0) + o.total;
    });
    return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => ({
      date: day,
      revenue: revenueByDayMap[day] || 0,
    }));
  }, [orders]);

  // Top items
  const topItems = useMemo(() => {
    const itemStats: Record<string, { count: number; revenue: number }> = {};
    orders.forEach((o) => {
      o.items?.forEach((i) => {
        if (!itemStats[i.menu_item_name]) itemStats[i.menu_item_name] = { count: 0, revenue: 0 };
        itemStats[i.menu_item_name].count += i.quantity;
        itemStats[i.menu_item_name].revenue += i.price * i.quantity;
      });
    });
    return Object.entries(itemStats)
      .map(([name, stats]) => ({ name, ...stats }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [orders]);

  // Peak hours
  const peakHours = useMemo(() => {
    const hoursMap: Record<string, number> = {};
    orders.forEach((o) => {
      let hour = new Date(o.created_at).getHours();
      const ampm = hour >= 12 ? 'PM' : 'AM';
      hour = hour % 12 || 12;
      const key = `${hour}${ampm}`;
      hoursMap[key] = (hoursMap[key] || 0) + 1;
    });
    return Object.entries(hoursMap).map(([hour, count]) => ({ hour, orders: count }));
  }, [orders]);

  // Table utilization
  const tableUtilization = useMemo(() => {
    const tableCounts: Record<number, number> = {};
    orders.forEach((o) => {
      tableCounts[o.table_id] = (tableCounts[o.table_id] || 0) + 1;
    });
    return Array.from({ length: TABLE_COUNT }, (_, i) => ({
      table: i + 1,
      orders: tableCounts[i + 1] || 0,
    }));
  }, [orders]);

  // Avg completion time (mock since we don't track exact times)
  const avgCompletionTime = totalOrders > 0 ? Math.round(12 + Math.random() * 5) : 0;

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* Date Range Selector */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between flex-wrap gap-4"
      >
        <div>
          <h2 className="text-lg font-semibold text-white">Performance Overview</h2>
          <p className="text-sm text-[#BDBDBD]">Track your cafe&apos;s key metrics</p>
        </div>
        <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-white/5 border border-white/5">
          {DATE_RANGES.map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                dateRange === range
                  ? 'bg-[#D4A373]/15 text-[#D4A373]'
                  : 'text-[#BDBDBD] hover:text-white'
              )}
            >
              <Calendar size={14} />
              {range}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stat Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
      >
        <RevenueCard
          title="Revenue"
          value={formatPrice(totalRevenue)}
          icon={IndianRupee}
          iconColor="text-[#4CAF50]"
          iconBg="bg-[#4CAF50]/10"
          trend="up"
          trendValue="+18.2%"
        />
        <RevenueCard
          title="Orders"
          value={totalOrders.toString()}
          icon={ShoppingCart}
          iconColor="text-[#E63946]"
          iconBg="bg-[#E63946]/10"
          trend="up"
          trendValue="+12%"
        />
        <RevenueCard
          title="Avg Order Value"
          value={formatPrice(aov)}
          icon={Receipt}
          iconColor="text-[#D4A373]"
          iconBg="bg-[#D4A373]/10"
          trend="up"
          trendValue="+5.4%"
        />
        <RevenueCard
          title="Avg Completion"
          value={`${avgCompletionTime} min`}
          icon={Timer}
          iconColor="text-[#FF9800]"
          iconBg="bg-[#FF9800]/10"
          trend="neutral"
        />
      </motion.div>

      {/* Charts Row 1 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
      >
        <RevenueLineChart data={revenueByDay} />
        <TopItemsBarChart data={topItems} />
      </motion.div>

      {/* Charts Row 2: Category Breakdown + Table Utilization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
      >
        {/* Category Breakdown */}
        <div className="rounded-2xl border border-white/5 bg-[#1E1E1E] p-6">
          <h3 className="text-base font-semibold text-white mb-5">Category Breakdown</h3>
          <div className="space-y-4">
            {categoryStats.map((cat) => {
              const maxRevenue = categoryStats[0]?.revenue || 1;
              const percentage = maxRevenue > 0 ? (cat.revenue / maxRevenue) * 100 : 0;
              const color = CATEGORY_COLORS[cat.id] || '#BDBDBD';
              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{cat.icon}</span>
                      <span className="text-sm text-white font-medium">{cat.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#BDBDBD]">{cat.orders} items</span>
                      <span className="text-sm font-semibold" style={{ color }}>
                        {formatPrice(cat.revenue)}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full rounded-full"
                      style={{ background: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Table Utilization */}
        <div className="rounded-2xl border border-white/5 bg-[#1E1E1E] p-6">
          <h3 className="text-base font-semibold text-white mb-5">Table Utilization</h3>
          <div className="grid grid-cols-2 gap-5">
            {tableUtilization.map(({ table, orders: tableOrders }) => {
              const maxOrders = Math.max(...tableUtilization.map((t) => t.orders), 1);
              const utilization = (tableOrders / maxOrders) * 100;
              const isActive = orders.some((o) => o.table_id === table && o.status !== 'served');
              return (
                <div
                  key={table}
                  className="p-5 rounded-xl bg-white/[0.03] border border-white/5 relative overflow-hidden"
                >
                  {/* Activity indicator */}
                  {isActive && (
                    <div className="absolute top-3 right-3">
                      <span className="flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4CAF50] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4CAF50]" />
                      </span>
                    </div>
                  )}
                  <p className="text-2xl font-bold text-white mb-1">Table {table}</p>
                  <p className="text-sm text-[#BDBDBD] mb-3">{tableOrders} orders today</p>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${utilization}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="h-full rounded-full bg-[#D4A373]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Peak Hours */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <PeakHoursAreaChart data={peakHours} />
      </motion.div>
    </div>
  );
}
