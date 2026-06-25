import { NextRequest, NextResponse } from 'next/server';
import type { Order, OrderItem, OrderStatus } from '@/lib/types';
import { generateOrderId } from '@/lib/utils';
import { getMockOrders, saveMockOrders } from '@/lib/mock-db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get('status') as OrderStatus | null;
    const tableId = searchParams.get('tableId');

    let orders = getMockOrders();

    if (statusFilter) {
      orders = orders.filter(o => o.status === statusFilter);
    }
    if (tableId) {
      orders = orders.filter(o => o.table_id === Number(tableId));
    }

    // Sort by created_at desc
    orders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return NextResponse.json(orders);
  } catch (error) {
    console.error('GET /api/orders error:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

interface CreateOrderBody {
  tableId: number;
  items: {
    menuItemId: string;
    menuItemName: string;
    variantName?: string;
    addons?: string[];
    quantity: number;
    price: number;
    notes?: string;
  }[];
  notes?: string;
  total: number;
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateOrderBody = await request.json();

    if (!body.tableId || !body.items || body.items.length === 0) {
      return NextResponse.json({ error: 'tableId and items are required' }, { status: 400 });
    }

    const orderId = generateOrderId();
    const now = new Date().toISOString();

    const newOrder: Order = {
      id: orderId,
      table_id: body.tableId,
      status: 'pending',
      total: body.total,
      notes: body.notes,
      created_at: now,
      updated_at: now,
      items: body.items.map((item, index) => ({
        id: `${orderId}-item-${index + 1}`,
        order_id: orderId,
        menu_item_id: item.menuItemId,
        menu_item_name: item.menuItemName,
        variant_name: item.variantName,
        addons: item.addons,
        quantity: item.quantity,
        price: item.price,
        notes: item.notes,
      }))
    };

    const orders = getMockOrders();
    orders.push(newOrder);
    saveMockOrders(orders);

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('POST /api/orders error:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
