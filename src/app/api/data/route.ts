import { NextResponse } from 'next/server';
import { saveMockOrders } from '@/lib/mock-db';

export async function DELETE() {
  try {
    // Wipe all orders
    saveMockOrders([]);
    return NextResponse.json({ success: true, message: 'All data has been erased' });
  } catch (error) {
    console.error('DELETE /api/data error:', error);
    return NextResponse.json({ error: 'Failed to erase data' }, { status: 500 });
  }
}
