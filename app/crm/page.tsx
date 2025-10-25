export default function CRMPage() {
  return (
    <div style={{display:'grid',gap:12}}>
      <h1>CRM & Marketing</h1>
      <p>Customer DB, campaigns, loyalty & feedback tracking (stub).</p>
      <div style={{display:'grid',gap:8}}>
        <div style={{border:'1px solid #eee',padding:12,borderRadius:8}}>Customers list (stub)</div>
        <div style={{border:'1px solid #eee',padding:12,borderRadius:8}}>Campaign builder (stub)</div>
        <div style={{border:'1px solid #eee',padding:12,borderRadius:8}}>Segmentation: New, Loyal, VIP (stub)</div>
      </div>
    </div>
  );
}
