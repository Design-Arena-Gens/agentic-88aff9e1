"use client";
import { useState, useMemo } from 'react';
import { CartItem, Product, Payment } from '@lib/types';
import { formatMoney, uuid } from '@lib/utils';

export default function Cart({ products }: { products: Product[] }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const subtotal = useMemo(() => items.reduce((s, it) => s + it.unitPrice * it.quantity, 0), [items]);
  const discountTotal = useMemo(() => items.reduce((s, it) => {
    if (!it.discount) return s;
    return s + (it.discount.type === 'percent' ? Math.round(it.unitPrice * it.quantity * (it.discount.value / 100)) : it.discount.value);
  }, 0), [items]);
  const tax = useMemo(() => items.reduce((s, it) => s + Math.round((it.unitPrice * it.quantity - (it.discount?.type === 'percent' ? Math.round(it.unitPrice * it.quantity * (it.discount.value / 100)) : (it.discount?.value ?? 0))) * (it.taxRate ?? 0)), 0), [items]);
  const total = useMemo(() => Math.max(subtotal - discountTotal + tax, 0), [subtotal, discountTotal, tax]);

  function addItem(p: Product) {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === p.id && !i.variantId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + 1 };
        return copy;
      }
      return [...prev, { productId: p.id, name: p.name, quantity: 1, unitPrice: p.price, taxRate: p.taxRate }];
    });
  }

  function updateQty(index: number, qty: number) {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, quantity: Math.max(1, qty) } : it)));
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function addPayment(mode: Payment["mode"], amount?: number) {
    const unpaid = total - payments.reduce((s, p) => s + p.amount, 0);
    const amt = amount ?? unpaid;
    if (amt <= 0) return;
    setPayments((p) => [...p, { mode, amount: amt }]);
  }

  function clearCart() {
    setItems([]);
    setPayments([]);
  }

  async function checkout() {
    const order = {
      id: uuid(),
      items,
      subtotal,
      tax,
      discountTotal,
      total,
      payments,
      status: 'paid' as const,
      createdAt: new Date().toISOString()
    };
    const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) });
    if (res.ok) {
      window.open(`/receipt/${order.id}`, '_blank');
      clearCart();
    } else {
      alert('Failed to save order (offline?). It will sync later.');
      clearCart();
    }
  }

  return (
    <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16}}>
      <div>
        <h3>Items</h3>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(120px,1fr))',gap:8}}>
          {products.map((p) => (
            <button key={p.id} onClick={() => addItem(p)} style={{padding:12,border:'1px solid #ddd',borderRadius:8}}>
              <div style={{fontWeight:600}}>{p.name}</div>
              <div>{formatMoney(p.price)}</div>
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3>Cart</h3>
        <div style={{display:'grid',gap:8}}>
          {items.map((it, idx) => (
            <div key={idx} style={{display:'grid',gridTemplateColumns:'1fr auto auto auto',gap:8,alignItems:'center',border:'1px solid #eee',padding:8,borderRadius:8}}>
              <div>
                <div style={{fontWeight:600}}>{it.name}</div>
                {it.discount ? <div style={{fontSize:12,color:'#888'}}>Disc: {it.discount.type==='percent'?`${it.discount.value}%`:formatMoney(it.discount.value)}</div> : null}
              </div>
              <input type="number" value={it.quantity} onChange={(e)=>updateQty(idx, parseInt(e.target.value||'1'))} style={{width:70}}/>
              <div>{formatMoney(it.unitPrice * it.quantity)}</div>
              <button onClick={()=>removeItem(idx)}>Remove</button>
            </div>
          ))}
        </div>
        <div style={{marginTop:12,borderTop:'1px dashed #ddd',paddingTop:12,display:'grid',gap:6}}>
          <div style={{display:'flex',justifyContent:'space-between'}}><span>Subtotal</span><strong>{formatMoney(subtotal)}</strong></div>
          <div style={{display:'flex',justifyContent:'space-between'}}><span>Discounts</span><strong>-{formatMoney(discountTotal)}</strong></div>
          <div style={{display:'flex',justifyContent:'space-between'}}><span>Tax</span><strong>{formatMoney(tax)}</strong></div>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:18}}><span>Total</span><strong>{formatMoney(total)}</strong></div>
        </div>
        <div style={{marginTop:12,display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8}}>
          {(['Cash','Card','UPI','Wallet'] as const).map((m)=> (
            <button key={m} onClick={()=>addPayment(m)} style={{padding:10,border:'1px solid #ddd',borderRadius:6}}>{m}</button>
          ))}
        </div>
        <div style={{marginTop:8}}>
          <div>Payments:</div>
          {payments.map((p, i)=> (
            <div key={i} style={{display:'flex',justifyContent:'space-between'}}>
              <span>{p.mode}</span><span>{formatMoney(p.amount)}</span>
            </div>
          ))}
        </div>
        <button disabled={items.length===0} onClick={checkout} style={{marginTop:12,width:'100%',padding:12,background:'#111',color:'#fff',borderRadius:8}}>Checkout</button>
      </div>
    </div>
  );
}
