'use client';

import { useEffect, useState, useCallback } from 'react';
import type { Order } from '@/lib/types';

interface UseRealtimeOrdersOptions {
  orderId?: string;
  tableId?: number;
}

export function useRealtimeOrders(options: UseRealtimeOrdersOptions = {}) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    try {
      if (options.orderId) {
        const res = await fetch(`/api/orders/${options.orderId}`);
        if (!res.ok) throw new Error('Failed to fetch order');
        const data = await res.json();
        setOrders([data]);
      } else {
        let url = '/api/orders';
        if (options.tableId) url += `?tableId=${options.tableId}`;
        
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch orders');
        const data = await res.json();
        setOrders(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  }, [options.orderId, options.tableId]);

  useEffect(() => {
    fetchOrders();
    // Use polling instead of Supabase Realtime for local mock DB
    const intervalId = setInterval(fetchOrders, 3000); 
    return () => clearInterval(intervalId);
  }, [fetchOrders]);

  return { orders, loading, refetch: fetchOrders };
}
