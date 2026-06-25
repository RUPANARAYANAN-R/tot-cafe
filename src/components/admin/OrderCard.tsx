'use client';

import { motion } from 'framer-motion';
import { Clock, ChefHat, Bell, CheckCircle, User } from 'lucide-react';
import { Order, OrderStatus } from '@/lib/types';
import { formatPrice, getTimeAgo, cn } from '@/lib/utils';

interface OrderCardProps {
  order: Order;
  index: number;
  onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
}

const statusConfig: Record<
  OrderStatus,
  { label: string; color: string; bgColor: string; icon: React.ReactNode }
> = {
  pending: {
    label: 'Pending',
    color: 'text-[#BDBDBD]',
    bgColor: 'bg-[#BDBDBD]/10',
    icon: <Clock size={12} />,
  },
  accepted: {
    label: 'Accepted',
    color: 'text-[#4CAF50]',
    bgColor: 'bg-[#4CAF50]/10',
    icon: <CheckCircle size={12} />,
  },
  cooking: {
    label: 'Cooking',
    color: 'text-[#FF9800]',
    bgColor: 'bg-[#FF9800]/10',
    icon: <ChefHat size={12} />,
  },
  ready: {
    label: 'Ready',
    color: 'text-[#D4A373]',
    bgColor: 'bg-[#D4A373]/10',
    icon: <Bell size={12} />,
  },
  served: {
    label: 'Served',
    color: 'text-[#E63946]',
    bgColor: 'bg-[#E63946]/10',
    icon: <CheckCircle size={12} />,
  },
};

interface ActionButton {
  label: string;
  nextStatus: OrderStatus;
  className: string;
}

const actionButtons: Partial<Record<OrderStatus, ActionButton>> = {
  pending: {
    label: 'Accept Order',
    nextStatus: 'accepted',
    className: 'bg-[#4CAF50] hover:bg-[#388E3C] text-white',
  },
  accepted: {
    label: 'Start Cooking',
    nextStatus: 'cooking',
    className: 'bg-[#FF9800] hover:bg-[#F57C00] text-white',
  },
  cooking: {
    label: 'Mark Ready',
    nextStatus: 'ready',
    className: 'bg-[#D4A373] hover:bg-[#C49563] text-[#121212]',
  },
  ready: {
    label: 'Mark Served',
    nextStatus: 'served',
    className: 'bg-[#E63946] hover:bg-[#C62828] text-white',
  },
};

export default function OrderCard({ order, index, onUpdateStatus }: OrderCardProps) {
  const status = statusConfig[order.status];
  const action = actionButtons[order.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      layout
      className="rounded-2xl border border-white/5 bg-[#1E1E1E] overflow-hidden hover:border-white/10 transition-colors"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-[#D4A373] tracking-wide">
            #{order.id.slice(-6).toUpperCase()}
          </span>
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-xs text-white font-medium">
            <User size={11} />
            Table {order.table_id}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium',
              status.bgColor,
              status.color
            )}
          >
            {status.icon}
            {status.label}
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="px-5 py-4 space-y-3">
        {order.items?.map((item) => (
          <div key={item.id} className="flex items-start justify-between text-sm">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[#D4A373] font-semibold text-xs">{item.quantity}×</span>
                <span className="text-white truncate">{item.menu_item_name}</span>
              </div>
              {item.variant_name && (
                <p className="text-[11px] text-[#BDBDBD] ml-6">
                  {item.variant_name}
                </p>
              )}
              {item.addons && item.addons.length > 0 && (
                <p className="text-[11px] text-[#BDBDBD]/60 ml-6">
                  + {item.addons.join(', ')}
                </p>
              )}
            </div>
            <span className="text-sm text-[#BDBDBD] font-medium shrink-0 ml-2">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Notes */}
      {order.notes && (
        <div className="px-5 pb-3">
          <p className="text-xs italic text-[#BDBDBD]/70 bg-white/3 rounded-lg px-3 py-2">
            📝 {order.notes}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-4 border-t border-white/5 bg-white/[0.02]">
        <div>
          <p className="text-xs text-[#BDBDBD]">{getTimeAgo(order.created_at)}</p>
          <p className="text-base font-bold text-white mt-0.5">
            {formatPrice(order.total)}
          </p>
        </div>

        {action && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onUpdateStatus(order.id, action.nextStatus)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-semibold transition-colors',
              action.className
            )}
          >
            {action.label}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
