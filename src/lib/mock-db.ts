import fs from 'fs';
import path from 'path';
import { Order } from './types';

const DB_FILE = path.join(process.cwd(), '.data', 'orders.json');

export function getMockOrders(): Order[] {
  try {
    if (!fs.existsSync(DB_FILE)) {
      // Create dir and file if not exists
      const dir = path.dirname(DB_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(DB_FILE, JSON.stringify([]));
      return [];
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

export function saveMockOrders(orders: Order[]) {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(orders, null, 2));
}
