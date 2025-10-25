import { NextRequest, NextResponse } from 'next/server';
import { db } from '@lib/db';
import { Order } from '@lib/types';

export async function GET() {
  const orders = await db.getOrders();
  return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
  const order = (await req.json()) as Order;
  const orders = await db.getOrders();
  orders.unshift(order);
  await db.setOrders(orders);
  return NextResponse.json({ ok: true, id: order.id });
}
