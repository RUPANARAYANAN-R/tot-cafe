import { NextRequest, NextResponse } from 'next/server';
import { categories } from '@/data/categories';
import { menuItems } from '@/data/menu-items';

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/menu
// Return all menu items, optionally grouped by category.
// Query params:
//   ?grouped=true  → returns { categories: [{ ...category, items: MenuItem[] }] }
//   ?category=slug → returns items for a specific category
//   (default)      → returns flat array of all menu items
// ─────────────────────────────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const grouped = searchParams.get('grouped');
    const categoryFilter = searchParams.get('category');

    let data = menuItems.filter((item) => item.is_active);

    if (categoryFilter) {
      data = data.filter((item) => item.category_id === categoryFilter);
    }

    if (grouped === 'true' && !categoryFilter) {
      const groupedMenu = categories.map((category) => ({
        ...category,
        items: data.filter((item) => item.category_id === category.id),
      }));
      return NextResponse.json({ categories: groupedMenu });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('GET /api/menu error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch menu' },
      { status: 500 }
    );
  }
}
