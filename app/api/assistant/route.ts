import { NextRequest, NextResponse } from 'next/server';
import { db } from '@lib/db';

export async function POST(req: NextRequest) {
  const { q, orders: clientOrders } = await req.json();
  const orders = (clientOrders && Array.isArray(clientOrders)) ? clientOrders : await db.getOrders();

  // Very simple rule-based answers for demo
  const lower = String(q).toLowerCase();
  if (lower.includes('most profitable')) {
    const productToProfit = new Map<string, number>();
    for (const o of orders) {
      for (const it of o.items) {
        productToProfit.set(it.name, (productToProfit.get(it.name) ?? 0) + it.unitPrice * it.quantity);
      }
    }
    const best = [...productToProfit.entries()].sort((a,b)=> b[1]-a[1])[0];
    if (best) return NextResponse.json({ a: `${best[0]} was most profitable with sales ${(best[1]/100).toFixed(2)}.` });
    return NextResponse.json({ a: 'No sales data yet.' });
  }

  if (lower.includes('total sales')) {
    const total = orders.reduce((s,o)=> s+o.total, 0);
    return NextResponse.json({ a: `Total sales: ${(total/100).toFixed(2)}.` });
  }

  return NextResponse.json({ a: 'Ask about top products, total sales, or profitability.' });
}
