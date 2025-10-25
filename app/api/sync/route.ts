import { NextRequest, NextResponse } from 'next/server';
import { db } from '@lib/db';

// Mock sync: echos client data, in real app would integrate Postgres/cloud
export async function POST(req: NextRequest) {
  const { products, orders, customers } = await req.json();
  if (products) await db.setProducts(products);
  if (orders) await db.setOrders(orders);
  if (customers) await db.setCustomers(customers);
  return NextResponse.json({ ok: true, syncedAt: new Date().toISOString() });
}
