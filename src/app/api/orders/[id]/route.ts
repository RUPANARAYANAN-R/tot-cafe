import { NextRequest, NextResponse } from 'next/server';
import { getMockOrders, saveMockOrders } from '@/lib/mock-db';
import type { OrderStatus } from '@/lib/types';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;
    const orders = getMockOrders();
    const order = orders.find((o) => o.id === resolvedParams.id);
    if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });

    return NextResponse.json(order);
  } catch (error) {
    console.error('GET /api/orders/[id] error:', error);
    return NextResponse.json({ error: 'Failed to fetch order' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;
    const body = await request.json();
    const status = body.status as OrderStatus;

    if (!status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 });
    }

    const orders = getMockOrders();
    const orderIndex = orders.findIndex((o) => o.id === resolvedParams.id);
    
    if (orderIndex === -1) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    orders[orderIndex] = { 
      ...orders[orderIndex], 
      status, 
      updated_at: new Date().toISOString() 
    };
    saveMockOrders(orders);

    return NextResponse.json(orders[orderIndex]);
  } catch (error) {
    console.error('PATCH /api/orders/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}
