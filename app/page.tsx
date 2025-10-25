import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{display:'grid',gap:16}}>
      <h1>AI-Powered POS & Business Intelligence</h1>
      <p>Use the navigation to access POS, Restaurant, Retail, Analytics, CRM, AI Assistant, and Admin.</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16}}>
        {[
          {href:'/pos',label:'POS Billing'},
          {href:'/restaurant',label:'Restaurant Mode'},
          {href:'/retail',label:'Retail Mode'},
          {href:'/analytics',label:'Analytics & Reports'},
          {href:'/crm',label:'CRM & Marketing'},
          {href:'/assistant',label:'AI Business Assistant'},
          {href:'/admin',label:'Admin & Subscription'}
        ].map((item)=> (
          <Link key={item.href} href={item.href} style={{border:'1px solid #ddd',padding:16,borderRadius:8}}>
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
