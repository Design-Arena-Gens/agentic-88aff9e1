export default function RetailPage() {
  return (
    <div style={{display:'grid',gap:12}}>
      <h1>Retail Mode</h1>
      <p>Barcode scanning, purchase & supplier management, batch/expiry inventory (stub).</p>
      <div style={{display:'grid',gap:8}}>
        <div style={{border:'1px solid #eee',padding:12,borderRadius:8}}>Scan barcode input (stub)</div>
        <div style={{border:'1px solid #eee',padding:12,borderRadius:8}}>Suppliers list (stub)</div>
        <div style={{border:'1px solid #eee',padding:12,borderRadius:8}}>Low-stock alerts (stub)</div>
      </div>
    </div>
  );
}
