"use client";
import { useEffect, useState } from 'react';
import { db } from '@lib/db';
import { csvDownload, formatMoney } from '@lib/utils';

export default function AnalyticsPage() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    db.getOrders().then(setOrders);
  }, []);

  const totalSales = orders.reduce((s, o) => s + o.total, 0);
  const byDay = new Map<string, number>();
  for (const o of orders) {
    const day = o.createdAt.slice(0, 10);
    byDay.set(day, (byDay.get(day) ?? 0) + o.total);
  }

  return (
    <div style={{display:'grid',gap:12}}>
      <h1>Analytics & Reports</h1>
      <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
        <Stat label="Total Sales" value={formatMoney(totalSales)} />
        <Stat label="Orders" value={orders.length} />
      </div>
      <div>
        <h3>Sales by Day</h3>
        <div style={{display:'grid',gap:6}}>
          {[...byDay.entries()].map(([d, v])=> (
            <div key={d} style={{display:'flex',justifyContent:'space-between',border:'1px solid #eee',padding:'6px 10px',borderRadius:6}}>
              <span>{d}</span>
              <span>{formatMoney(v)}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <button onClick={()=> csvDownload('orders.csv', [
          ['id','createdAt','subtotal','discount','tax','total'],
          ...orders.map(o=> [o.id,o.createdAt,o.subtotal,o.discountTotal,o.tax,o.total])
        ])}>Export CSV</button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: any }) {
  return (
    <div style={{border:'1px solid #ddd',padding:12,borderRadius:8,minWidth:160}}>
      <div style={{fontSize:12,color:'#666'}}>{label}</div>
      <div style={{fontSize:20,fontWeight:700}}>{value}</div>
    </div>
  );
}
