export default function RestaurantPage() {
  return (
    <div style={{display:'grid',gap:12}}>
      <h1>Restaurant Mode</h1>
      <p>Table layout, KOT printers, QR menu, order tracking (stub).</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',gap:12}}>
        {Array.from({length:12}).map((_,i)=> (
          <div key={i} style={{border:'1px solid #ddd',padding:12,borderRadius:8}}>Table {i+1}</div>
        ))}
      </div>
    </div>
  );
}
