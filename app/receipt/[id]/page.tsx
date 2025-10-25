import QRCode from 'qrcode';
import { formatMoney } from '@lib/utils';
import { db } from '@lib/db';

async function getOrder(id: string) {
  // Try API first
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/orders/${id}`, { cache: 'no-store' });
    if (res.ok) return res.json();
  } catch {}
  // Fallback to in-memory (server) or client storage
  const orders = await db.getOrders();
  return orders.find((o: any) => o.id === id) ?? null;
}

export default async function ReceiptPage({ params }: { params: { id: string } }) {
  const order = await getOrder(params.id);
  const logoText = 'Agentic POS';
  const qrDataUrl = await QRCode.toDataURL(`https://agentic-88aff9e1.vercel.app/receipt/${params.id}`);

  return (
    <div style={{maxWidth:420,margin:'0 auto',padding:16}}>
      <div style={{textAlign:'center',marginBottom:12}}>
        <div style={{fontWeight:800,fontSize:20}}>{logoText}</div>
        <div>Receipt #{params.id.slice(0,8)}</div>
      </div>
      {order ? (
        <div>
          <div>
            {order.items.map((it: any, i: number)=> (
              <div key={i} style={{display:'flex',justifyContent:'space-between'}}>
                <span>{it.name} x{it.quantity}</span>
                <span>{formatMoney(it.unitPrice * it.quantity)}</span>
              </div>
            ))}
          </div>
          <hr/>
          <div style={{display:'flex',justifyContent:'space-between'}}><span>Subtotal</span><span>{formatMoney(order.subtotal)}</span></div>
          <div style={{display:'flex',justifyContent:'space-between'}}><span>Discount</span><span>-{formatMoney(order.discountTotal)}</span></div>
          <div style={{display:'flex',justifyContent:'space-between'}}><span>Tax</span><span>{formatMoney(order.tax)}</span></div>
          <div style={{display:'flex',justifyContent:'space-between',fontWeight:700}}><span>Total</span><span>{formatMoney(order.total)}</span></div>
          <div style={{marginTop:12,textAlign:'center'}}>
            <img src={qrDataUrl} alt="QR" style={{width:128,height:128}}/>
            <div style={{fontSize:12,color:'#666'}}>Scan to view receipt</div>
          </div>
          <div style={{marginTop:12,textAlign:'center',fontSize:12}}>
            Thank you for your purchase! Visit again.
          </div>
        </div>
      ) : (
        <div>Order not found.</div>
      )}
    </div>
  );
}
