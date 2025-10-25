import { NextResponse } from 'next/server';
import { db } from '@lib/db';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const orders = await db.getOrders();
  const order = orders.find((o) => o.id === params.id);
  if (!order) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(order);
}
