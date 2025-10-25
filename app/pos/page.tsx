import Cart from '@components/Cart';
import { db } from '@lib/db';
import { uuid } from '@lib/utils';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

async function getProducts() {
  // Fallback demo products if local DB empty
  if (typeof window === 'undefined') return [] as any[];
  const products = await db.getProducts();
  if (products.length === 0) {
    const seed = [
      { id: uuid(), name: 'Espresso', price: 15000, taxRate: 0.05, category: 'Beverages' },
      { id: uuid(), name: 'Cappuccino', price: 20000, taxRate: 0.05, category: 'Beverages' },
      { id: uuid(), name: 'Sandwich', price: 25000, taxRate: 0.12, category: 'Food' },
      { id: uuid(), name: 'Cake Slice', price: 18000, taxRate: 0.12, category: 'Dessert' }
    ];
    await db.setProducts(seed as any);
    return seed as any;
  }
  return products as any;
}

export default async function POSPage() {
  const products = await getProducts();
  return (
    <div>
      <h1>POS Billing</h1>
      <Suspense fallback={<div>Loading...</div>}>
        {/* Client component handles offline and UI */}
        <Cart products={products as any} />
      </Suspense>
    </div>
  );
}
